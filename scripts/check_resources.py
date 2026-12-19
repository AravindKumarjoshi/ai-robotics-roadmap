#!/usr/bin/env python3
"""
Weekly Resource Radar & Link Auditor for ai-robotics-roadmap.

Uses only the Python 3 standard library (zero external pip packages):
1. Scans README.md, roadmap-data.js, docs/, books/, notes/ for all http(s) links.
2. Checks link health (distinguishing real 404/broken links from bot-blocked 403/429).
3. Queries the GitHub API for all tracked open-source repositories (stars, latest release, archived status).
4. Fetches the latest free Robotics (cs.RO) & Machine Learning (cs.LG) papers from arXiv.
5. Writes an updated docs/05-weekly-radar.md report and sets GitHub Actions outputs.
"""

from __future__ import annotations

import argparse
import concurrent.futures
import datetime as dt
import json
import os
import re
import ssl
import sys
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path
from typing import Dict, List, Set, Tuple

ROOT = Path(__file__).resolve().parent.parent
RADAR_DOC = ROOT / "docs" / "05-weekly-radar.md"

SCAN_FILES = [
    ROOT / "README.md",
    ROOT / "roadmap-data.js",
]
SCAN_DIRS = [
    ROOT / "docs",
    ROOT / "books",
    ROOT / "notes",
]

URL_RE = re.compile(r"https?://[^\s<>\"'`\)\]]+")
GH_REPO_RE = re.compile(r"^https?://github\.com/([A-Za-z0-9_.-]+)/([A-Za-z0-9_.-]+?)(?:\.git)?(?:/.*)?$")
IGNORED_GH_OWNERS = {"new", "settings", "features", "topics", "explore", "marketplace", "orgs", "users"}

USER_AGENT = (
    "Mozilla/5.0 (compatible; AI-Robotics-Roadmap-Checker/1.0; "
    "+https://github.com/AravindKumarJoshi/ai-robotics-roadmap)"
)


def collect_urls() -> Tuple[Dict[str, Set[str]], Set[Tuple[str, str]]]:
    """Return (url -> set of source relative paths, set of (owner, repo) tuples)."""
    files: List[Path] = [p for p in SCAN_FILES if p.exists()]
    for d in SCAN_DIRS:
        if d.exists():
            for p in sorted(d.rglob("*.md")):
                if p.resolve() == RADAR_DOC.resolve():
                    continue
                files.append(p)

    url_sources: Dict[str, Set[str]] = {}
    gh_repos: Set[Tuple[str, str]] = set()

    for path in files:
        rel = path.relative_to(ROOT).as_posix()
        text = path.read_text(encoding="utf-8", errors="ignore")
        for raw in URL_RE.findall(text):
            url = raw.rstrip(".,;:!?\"')")
            if not url:
                continue
            url_sources.setdefault(url, set()).add(rel)

            m = GH_REPO_RE.match(url)
            if m:
                owner, repo = m.group(1), m.group(2)
                if owner.lower() not in IGNORED_GH_OWNERS and repo.lower() not in {"new", "issues", "pulls"}:
                    gh_repos.add((owner, repo))

    return url_sources, gh_repos


def check_single_url(url: str, timeout: int = 12) -> Dict[str, object]:
    """Check one URL via HEAD then fallback to GET. Classify as OK / WARN / BROKEN."""
    ctx = ssl.create_default_context()
    headers = {"User-Agent": USER_AGENT, "Accept": "text/html,application/xhtml+xml,*/*;q=0.8"}

    for method in ("HEAD", "GET"):
        req = urllib.request.Request(url, headers=headers, method=method)
        try:
            with urllib.request.urlopen(req, timeout=timeout, context=ctx) as resp:
                code = resp.getcode() or 200
                return {"url": url, "status": "OK", "code": code, "detail": f"HTTP {code}"}
        except urllib.error.HTTPError as e:
            code = e.code
            # Many modern web apps/SPAs (e.g. Kaggle) reject HEAD with 400/403/404/405; retry with GET.
            if method == "HEAD" and code >= 400:
                continue
            if code in (403, 429, 999):
                return {"url": url, "status": "WARN", "code": code, "detail": f"HTTP {code} (bot-protected / rate-limited)"}
            if 200 <= code < 400:
                return {"url": url, "status": "OK", "code": code, "detail": f"HTTP {code}"}
            return {"url": url, "status": "BROKEN", "code": code, "detail": f"HTTP {code}"}
        except Exception as e:
            if method == "HEAD":
                continue
            return {"url": url, "status": "BROKEN", "code": 0, "detail": str(e)[:120]}

    return {"url": url, "status": "BROKEN", "code": 0, "detail": "Unknown error"}


def github_api_get(path: str, token: str | None) -> Dict[str, object] | None:
    url = f"https://api.github.com{path}"
    headers = {
        "User-Agent": USER_AGENT,
        "Accept": "application/vnd.github+json",
    }
    if token:
        headers["Authorization"] = f"Bearer {token}"
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except Exception:
        return None


def fetch_repo_info(owner: str, repo: str, token: str | None) -> Dict[str, object]:
    data = github_api_get(f"/repos/{owner}/{repo}", token)
    if not data or "full_name" not in data:
        return {
            "full_name": f"{owner}/{repo}",
            "url": f"https://github.com/{owner}/{repo}",
            "stars": "—",
            "pushed_at": "—",
            "release": "—",
            "archived": False,
            "error": True,
        }

    rel_data = github_api_get(f"/repos/{owner}/{repo}/releases/latest", token)
    release = rel_data.get("tag_name", "—") if isinstance(rel_data, dict) else "—"
    pushed = str(data.get("pushed_at", ""))[:10] or "—"

    return {
        "full_name": data["full_name"],
        "url": data["html_url"],
        "stars": data.get("stargazers_count", 0),
        "pushed_at": pushed,
        "release": release,
        "archived": bool(data.get("archived", False)),
        "error": False,
    }


def fetch_arxiv_papers(category: str, max_results: int = 5) -> List[Dict[str, str]]:
    query = urllib.parse.urlencode({
        "search_query": f"cat:{category}",
        "sortBy": "submittedDate",
        "sortOrder": "descending",
        "max_results": max_results,
    })
    url = f"https://export.arxiv.org/api/query?{query}"
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    papers: List[Dict[str, str]] = []
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            xml_bytes = resp.read()
        root = ET.fromstring(xml_bytes)
        ns = {"atom": "http://www.w3.org/2005/Atom"}
        for entry in root.findall("atom:entry", ns):
            title = " ".join((entry.findtext("atom:title", "", ns) or "").split())
            link = (entry.findtext("atom:id", "", ns) or "").strip()
            published = (entry.findtext("atom:published", "", ns) or "")[:10]
            authors = [a.findtext("atom:name", "", ns) or "" for a in entry.findall("atom:author", ns)[:3]]
            author_str = ", ".join(a for a in authors if a)
            if len(entry.findall("atom:author", ns)) > 3:
                author_str += " et al."
            if title and link:
                papers.append({"title": title, "link": link, "published": published, "authors": author_str})
    except Exception:
        pass
    return papers


def render_markdown(
    timestamp: str,
    link_results: List[Dict[str, object]],
    url_sources: Dict[str, Set[str]],
    repo_infos: List[Dict[str, object]],
    robotics_papers: List[Dict[str, str]],
    ml_papers: List[Dict[str, str]],
) -> str:
    ok_links = [r for r in link_results if r["status"] == "OK"]
    warn_links = [r for r in link_results if r["status"] == "WARN"]
    broken_links = [r for r in link_results if r["status"] == "BROKEN"]
    archived_repos = [r for r in repo_infos if r.get("archived")]

    lines: List[str] = [
        "# 05 — Weekly Resource Radar (Auto-Updated by GitHub Actions)",
        "",
        f"> **Last updated:** `{timestamp}` · Automatically refreshed every **Monday at 06:00 UTC** via [`.github/workflows/resource-radar.yml`](../.github/workflows/resource-radar.yml).",
        "",
        "---",
        "",
        "## 1. Link Health Summary",
        "",
        f"- **Total unique URLs scanned:** {len(link_results)}",
        f"- **Healthy (`OK`):** {len(ok_links)}",
        f"- **Bot-protected / Rate-limited (`WARN`, verify in browser):** {len(warn_links)}",
        f"- **Broken (`BROKEN`):** {len(broken_links)}",
        f"- **Archived GitHub Repos:** {len(archived_repos)}",
        "",
    ]

    if broken_links:
        lines += [
            "### Broken Links Requiring Attention",
            "",
            "| URL | Status | Found In |",
            "| :--- | :--- | :--- |",
        ]
        for r in broken_links:
            src = ", ".join(sorted(url_sources.get(str(r["url"]), set())))
            lines.append(f"| {r['url']} | `{r['detail']}` | `{src}` |")
        lines.append("")
    else:
        lines += ["All checked links are reachable (zero hard `404`/broken errors detected).", ""]

    if warn_links:
        lines += [
            "<details>",
            f"<summary>Bot-protected / rate-limited URLs ({len(warn_links)} — normally work fine in a browser)</summary>",
            "",
            "| URL | Response |",
            "| :--- | :--- |",
        ]
        for r in warn_links:
            lines.append(f"| {r['url']} | `{r['detail']}` |")
        lines += ["", "</details>", ""]

    lines += [
        "---",
        "",
        "## 2. Tracked Open-Source GitHub Repositories",
        "",
        "| Repository | Stars | Latest Release | Last Push | Status |",
        "| :--- | :---: | :---: | :---: | :---: |",
    ]

    def sort_stars(item: Dict[str, object]) -> int:
        s = item.get("stars", 0)
        return int(s) if isinstance(s, int) else -1

    for r in sorted(repo_infos, key=sort_stars, reverse=True):
        stars = f"{r['stars']:,}" if isinstance(r["stars"], int) else "—"
        status = "ARCHIVED" if r["archived"] else ("API Err" if r["error"] else "Active")
        lines.append(
            f"| [{r['full_name']}]({r['url']}) | {stars} | `{r['release']}` | {r['pushed_at']} | {status} |"
        )

    lines += [
        "",
        "---",
        "",
        "## 3. Latest Free Robotics Papers (arXiv `cs.RO`)",
        "",
    ]
    if robotics_papers:
        for p in robotics_papers:
            lines.append(f"- **[{p['title']}]({p['link']})** — *{p['authors']}* (`{p['published']}`)")
    else:
        lines.append("- *(Could not fetch arXiv `cs.RO` papers on this run.)*")

    lines += [
        "",
        "## 4. Latest Free Machine Learning Papers (arXiv `cs.LG`)",
        "",
    ]
    if ml_papers:
        for p in ml_papers:
            lines.append(f"- **[{p['title']}]({p['link']})** — *{p['authors']}* (`{p['published']}`)")
    else:
        lines.append("- *(Could not fetch arXiv `cs.LG` papers on this run.)*")

    lines.append("")
    return "\n".join(lines)


def write_github_outputs(broken_count: int, archived_count: int) -> None:
    gh_out = os.environ.get("GITHUB_OUTPUT")
    if not gh_out:
        return
    has_alerts = "true" if (broken_count > 0 or archived_count > 0) else "false"
    with open(gh_out, "a", encoding="utf-8") as f:
        f.write(f"has_alerts={has_alerts}\n")
        f.write(f"broken_count={broken_count}\n")
        f.write(f"archived_count={archived_count}\n")


def main() -> int:
    parser = argparse.ArgumentParser(description="Audit roadmap links, GitHub repos, and arXiv papers.")
    parser.add_argument("--dry-run", action="store_true", help="Offline mode: only parse and print discovered URLs/repos.")
    args = parser.parse_args()

    url_sources, gh_repos = collect_urls()
    # Skip self GitHub Pages placeholder URL if present
    urls = sorted(u for u in url_sources if "AravindKumarJoshi.github.io" not in u)

    print(f"Discovered {len(urls)} unique URLs and {len(gh_repos)} tracked GitHub repositories.")

    if args.dry_run:
        print("Dry-run complete (no network requests made).")
        for owner, repo in sorted(gh_repos):
            print(f"  - repo: {owner}/{repo}")
        return 0

    token = os.environ.get("GITHUB_TOKEN")

    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        link_results = list(pool.map(check_single_url, urls))

    repo_infos = [fetch_repo_info(o, r, token) for o, r in sorted(gh_repos)]
    robotics_papers = fetch_arxiv_papers("cs.RO", max_results=5)
    ml_papers = fetch_arxiv_papers("cs.LG", max_results=5)

    timestamp = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
    md = render_markdown(timestamp, link_results, url_sources, repo_infos, robotics_papers, ml_papers)
    RADAR_DOC.write_text(md, encoding="utf-8")

    broken_count = sum(1 for r in link_results if r["status"] == "BROKEN")
    archived_count = sum(1 for r in repo_infos if r.get("archived"))
    write_github_outputs(broken_count, archived_count)

    print(f"Updated {RADAR_DOC.relative_to(ROOT)} (broken={broken_count}, archived={archived_count}).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
