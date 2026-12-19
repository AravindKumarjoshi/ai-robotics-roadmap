# 06 — Industry Git, GitHub Issues, Pull Requests & Branch Protection Guide

> Personal reference for handling bugs, CI/CD failures, Pull Requests, and protected `main` branches the way real software, AI, and robotics teams do.

---

## 1. The 7-Step Professional Issue & Fix Lifecycle

Never commit experimental fixes straight to `main`. Follow this clean workflow every time:

### Step 1 — Triage & Track the Issue
Every bug, dead link, or CI/CD failure gets tracked as a **GitHub Issue** with:
- Clear title (e.g., `fix(ci): GitHub Pages workflow fails when Pages is not enabled`)
- Exact error logs & reproduction steps
- Labels (`bug`, `ci/cd`, `docs`) and an Assignee

```powershell
gh issue list                        # See all open issues
gh issue view 1                      # Read Issue #1 in full
gh issue create --title "..." --body "..."
```

### Step 2 — Investigate Logs (Find Root Cause First)
Before editing code, read the exact failing CI/CD logs:
```powershell
gh run list --limit 10               # List recent GitHub Actions runs
gh run view <RUN_ID> --log-failed    # Print only the failing step logs
```

### Step 3 — Sync `main` & Create a Descriptive Branch
Always pull the latest `main` first, then cut a short-lived branch named after your change:
```powershell
git checkout main
git pull
git checkout -b fix/short-description
```
**Standard Branch Prefixes:**
- `fix/...` — bug fixes or CI/CD fixes
- `feat/...` — new features or modules
- `docs/...` — documentation, notes, books, or resource links
- `chore/...` — maintenance, dependency or script updates

### Step 4 — Make a Minimal, Clean Fix & Test Locally
Change only what solves the issue and verify locally before committing (e.g., `node --check`, `python scripts/check_resources.py --dry-run`, or unit tests).

### Step 5 — Commit with Conventional Commits + Issue Linking
Use **Conventional Commits** and include **`Fixes #<number>`** (or `Closes #<number>`) so GitHub automatically links and closes the Issue when your PR is merged:
```powershell
git add .
git commit -m "fix(docs): update outdated robotics links (Fixes #1)"
git push -u origin fix/short-description
```

### Step 6 — Open a Pull Request (PR)
Push your branch and create a PR describing **Problem → Root Cause → Fix → Verification**:
```powershell
gh pr create --title "fix(docs): update broken links" --body "Fixes #1. Updated moved URLs and verified checker script."
gh pr status                         # View your open PRs & CI checks
```

### Step 7 — Review, Merge, Auto-Close & Clean Up
Once CI checks pass and the PR is reviewed:
```powershell
gh pr merge --squash --delete-branch # Merge cleanly into main & delete old branch
git checkout main
git pull                             # Sync merged commit back to local PC
gh run list --limit 5                # Confirm production deploy turned green
```

---

## 2. How Branch Protection Works on `main`

In professional repos, **`main` is always protected** so broken code never lands directly on production:
- **Require a Pull Request before merging** — direct `git push origin main` is blocked for normal commits.
- **Require Approvals (1 review)** — changes must be reviewed before merging, and stale approvals are dismissed if new commits are pushed.
- **Important Solo-Repo GitHub Rule:** GitHub does **not** allow the author of a PR to click "Approve" on their *own* PR. On a solo repository, keeping **admin bypass enabled (`enforce_admins: false`)** lets you enforce PRs for every change (including automated bot PRs like `resource-radar.yml`) while still letting you review and merge your own PRs cleanly without locking yourself out!
- **Automated Bot PRs:** Because `main` is protected, our weekly `resource-radar.yml` workflow pushes updates to `chore/weekly-resource-radar` and opens a **Pull Request** for you to review and approve/merge.

---

## 3. Daily `gh` & `git` Command Cheat Sheet

| Task | Command |
| :--- | :--- |
| Check repo status | `git status -sb` |
| Sync latest `main` | `git checkout main; git pull` |
| Create feature/fix branch | `git checkout -b docs/add-ros2-notes` |
| Push branch & open PR | `git push -u origin HEAD; gh pr create --fill` |
| List & view open PRs | `gh pr list` / `gh pr view <NUM>` |
| Merge PR & delete branch | `gh pr merge <NUM> --squash --delete-branch` |
| List & view Issues | `gh issue list` / `gh issue view <NUM>` |
| Close an Issue manually | `gh issue close <NUM> --comment "Resolved"` |
| Trigger a GitHub Action | `gh workflow run resource-radar.yml` |
| Inspect recent CI runs | `gh run list --limit 5` |
| Check Pages site URL | `gh api repos/AravindKumarjoshi/ai-robotics-roadmap/pages --jq .html_url` |
