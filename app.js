(function () {
  const DATA = window.ROADMAP_DATA;
  const STORAGE_KEY = "ai_robotics_roadmap_completed_v1";
  const THEME_KEY = "ai_robotics_roadmap_theme_v1";

  // State
  const completed = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
  const collapsed = new Set();
  let selectedId = "root";
  let searchQuery = "";
  let allNodesById = new Map();

  // Pan & zoom state
  let scale = 0.85;
  let panX = 40;
  let panY = 40;
  let isPanning = false;
  let panStartX = 0;
  let panStartY = 0;

  // DOM refs
  const svg = document.getElementById("mindmap-svg");
  const stage = document.getElementById("mindmap-stage");
  const viewport = document.getElementById("mindmap-viewport");
  const searchInput = document.getElementById("search-input");
  const progressText = document.getElementById("progress-text");
  const progressFill = document.getElementById("progress-fill");

  function indexTree(node) {
    allNodesById.set(node.id, node);
    if (node.children) node.children.forEach(indexTree);
  }
  indexTree(DATA.mindMap);

  function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...completed]));
    updateProgressBar();
  }

  function getTrackableIds() {
    const ids = [];
    allNodesById.forEach((node) => {
      if (node.id !== "root" && (!node.children || node.children.length === 0)) {
        ids.push(node.id);
      }
    });
    return ids;
  }

  function updateProgressBar() {
    const trackable = getTrackableIds();
    const doneCount = trackable.filter((id) => completed.has(id)).length;
    const pct = trackable.length ? Math.round((doneCount / trackable.length) * 100) : 0;
    progressText.textContent = `${doneCount} / ${trackable.length} (${pct}%)`;
    progressFill.style.width = `${pct}%`;
  }

  function getLevelColor(level) {
    return (DATA.levels[level] && DATA.levels[level].color) || "#38bdf8";
  }

  // Compute tidy horizontal tree layout
  const NODE_W = 246;
  const NODE_H = 54;
  const H_GAP = 72;
  const V_GAP = 20;

  function computeLayout(root) {
    let nextY = 0;
    const nodes = [];
    const links = [];

    function walk(node, depth) {
      const x = depth * (NODE_W + H_GAP);
      const visibleChildren =
        node.children && !collapsed.has(node.id) ? node.children : [];

      let y;
      const childLayouts = [];

      if (visibleChildren.length === 0) {
        y = nextY;
        nextY += NODE_H + V_GAP;
      } else {
        visibleChildren.forEach((child) => {
          childLayouts.push(walk(child, depth + 1));
        });
        const firstY = childLayouts[0].y;
        const lastY = childLayouts[childLayouts.length - 1].y;
        y = (firstY + lastY) / 2;
      }

      const layoutNode = { node, x, y, depth, hasChildren: !!(node.children && node.children.length) };
      nodes.push(layoutNode);

      childLayouts.forEach((cl) => {
        links.push({ source: layoutNode, target: cl });
      });

      return layoutNode;
    }

    walk(root, 0);
    return { nodes, links, totalHeight: nextY };
  }

  function matchesSearch(node) {
    if (!searchQuery) return false;
    const q = searchQuery.toLowerCase();
    const hay = [
      node.title,
      node.summary,
      ...(node.topics || []),
      node.handsOnProject || ""
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  }

  function truncate(str, max) {
    return str.length > max ? str.slice(0, max - 1) + "…" : str;
  }

  function createSvgEl(tag, attrs = {}) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  }

  let lastLayoutBounds = { minX: 0, maxX: 900, minY: 0, maxY: 600 };

  function renderMindMap() {
    stage.innerHTML = "";
    const { nodes, links } = computeLayout(DATA.mindMap);

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    nodes.forEach((n) => {
      minX = Math.min(minX, n.x);
      maxX = Math.max(maxX, n.x + NODE_W + 24);
      minY = Math.min(minY, n.y);
      maxY = Math.max(maxY, n.y + NODE_H);
    });
    lastLayoutBounds = { minX, maxX, minY, maxY };

    // Draw smooth Bezier links
    links.forEach(({ source, target }) => {
      const sx = source.x + NODE_W;
      const sy = source.y + NODE_H / 2;
      const tx = target.x;
      const ty = target.y + NODE_H / 2;
      const midX = (sx + tx) / 2;
      const d = `M ${sx} ${sy} C ${midX} ${sy}, ${midX} ${ty}, ${tx} ${ty}`;
      const path = createSvgEl("path", {
        d,
        class: "mm-link",
        stroke: getLevelColor(target.node.level)
      });
      stage.appendChild(path);
    });

    // Draw nodes
    nodes.forEach(({ node, x, y, hasChildren }) => {
      const color = getLevelColor(node.level);
      const isDone = completed.has(node.id);
      const g = createSvgEl("g", {
        class: [
          "mm-node",
          node.id === selectedId ? "selected" : "",
          isDone ? "completed" : "",
          matchesSearch(node) ? "search-hit" : ""
        ]
          .filter(Boolean)
          .join(" "),
        transform: `translate(${x}, ${y})`
      });

      const rect = createSvgEl("rect", {
        class: "node-box",
        width: NODE_W,
        height: NODE_H,
        stroke: color
      });
      g.appendChild(rect);

      // Left color stripe
      const stripe = createSvgEl("rect", {
        x: 0,
        y: 0,
        width: 7,
        height: NODE_H,
        rx: 4,
        fill: color
      });
      g.appendChild(stripe);

      const prefix = isDone ? "✓ " : "";
      const titleText = createSvgEl("text", {
        class: "node-label",
        x: 16,
        y: 23
      });
      titleText.textContent = truncate(prefix + node.title, 30);
      g.appendChild(titleText);

      const levelMeta = DATA.levels[node.level] || { label: "" };
      const subText = createSvgEl("text", {
        class: "node-sub",
        x: 16,
        y: 41
      });
      const subInfo =
        node.id === "root"
          ? "Click any branch to explore"
          : hasChildren
          ? `${levelMeta.label} · ${node.children.length} modules`
          : `${levelMeta.label}${isDone ? " · Completed" : " · Click to inspect"}`;
      subText.textContent = subInfo;
      g.appendChild(subText);

      g.addEventListener("click", (e) => {
        e.stopPropagation();
        selectNode(node.id);
      });

      // Collapse / expand toggle pill
      if (hasChildren) {
        const toggleG = createSvgEl("g", {
          class: "mm-toggle",
          transform: `translate(${NODE_W + 1}, ${NODE_H / 2})`
        });
        const circle = createSvgEl("circle", {
          r: 10,
          stroke: color
        });
        const sign = createSvgEl("text", { x: 0, y: 0 });
        sign.textContent = collapsed.has(node.id) ? "+" : "−";
        toggleG.appendChild(circle);
        toggleG.appendChild(sign);

        toggleG.addEventListener("click", (e) => {
          e.stopPropagation();
          if (collapsed.has(node.id)) {
            collapsed.delete(node.id);
          } else {
            collapsed.add(node.id);
          }
          renderMindMap();
        });
        g.appendChild(toggleG);
      }

      stage.appendChild(g);
    });

    applyTransform();
  }

  function applyTransform() {
    stage.setAttribute("transform", `translate(${panX}, ${panY}) scale(${scale})`);
  }

  function fitView() {
    const rect = viewport.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const contentW = Math.max(1, lastLayoutBounds.maxX - lastLayoutBounds.minX);
    const contentH = Math.max(1, lastLayoutBounds.maxY - lastLayoutBounds.minY);
    const pad = 40;
    const scaleX = (rect.width - pad * 2) / contentW;
    const scaleY = (rect.height - pad * 2) / contentH;
    scale = Math.max(0.35, Math.min(1.05, Math.min(scaleX, scaleY)));
    panX = (rect.width - contentW * scale) / 2 - lastLayoutBounds.minX * scale;
    panY = (rect.height - contentH * scale) / 2 - lastLayoutBounds.minY * scale;
    applyTransform();
  }

  // Inspector panel
  function selectNode(id) {
    const node = allNodesById.get(id);
    if (!node) return;
    selectedId = id;

    const levelMeta = DATA.levels[node.level] || { label: node.level };
    const badge = document.getElementById("insp-badge");
    badge.className = `level-badge ${node.level}`;
    badge.textContent = levelMeta.timeframe
      ? `${levelMeta.label} · ${levelMeta.timeframe}`
      : levelMeta.label;

    const doneWrap = document.getElementById("insp-done-wrap");
    const doneInput = document.getElementById("insp-done");
    const isLeaf = !node.children || node.children.length === 0;
    doneWrap.style.display = isLeaf ? "inline-flex" : "none";
    doneInput.checked = completed.has(node.id);
    doneInput.onchange = () => {
      if (doneInput.checked) completed.add(node.id);
      else completed.delete(node.id);
      saveProgress();
      renderMindMap();
      renderStages();
    };

    document.getElementById("insp-title").textContent = node.title;
    document.getElementById("insp-summary").textContent = node.summary || "";
    document.getElementById("insp-why").textContent = node.whyItMatters || "";
    document.getElementById("insp-project").textContent = node.handsOnProject || "";

    const topicsEl = document.getElementById("insp-topics");
    topicsEl.innerHTML = "";
    (node.topics || []).forEach((t) => {
      const li = document.createElement("li");
      li.textContent = t;
      topicsEl.appendChild(li);
    });

    const resEl = document.getElementById("insp-resources");
    resEl.innerHTML = "";
    (node.resources || []).forEach((r) => {
      const a = document.createElement("a");
      a.className = "chip";
      a.href = r.url;
      if (r.url.startsWith("http")) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      a.textContent = `${r.type}: ${r.title}`;
      resEl.appendChild(a);
    });

    renderMindMap();
  }

  // Stages view
  function renderStages() {
    const container = document.getElementById("stages-container");
    container.innerHTML = "";
    const q = searchQuery.toLowerCase();

    DATA.mindMap.children.forEach((stageNode) => {
      const items = (stageNode.children || []).filter((child) => {
        if (!q) return true;
        return (
          child.title.toLowerCase().includes(q) ||
          (child.summary || "").toLowerCase().includes(q) ||
          (child.topics || []).join(" ").toLowerCase().includes(q)
        );
      });
      if (q && items.length === 0) return;

      const card = document.createElement("article");
      card.className = "stage-card";

      const lvl = DATA.levels[stageNode.level] || {};
      const doneInStage = (stageNode.children || []).filter((c) => completed.has(c.id)).length;
      const totalInStage = (stageNode.children || []).length;

      card.innerHTML = `
        <div class="stage-card-head">
          <span class="level-badge ${stageNode.level}">${lvl.label || ""} · ${lvl.timeframe || ""}</span>
          <span class="subtitle">${doneInStage}/${totalInStage} done</span>
        </div>
        <h3>${stageNode.title}</h3>
        <p>${stageNode.summary}</p>
      `;

      items.forEach((child) => {
        const isDone = completed.has(child.id);
        const div = document.createElement("div");
        div.className = `stage-item ${isDone ? "done" : ""}`;

        const top = document.createElement("div");
        top.className = "stage-item-top";

        const label = document.createElement("label");
        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = isDone;
        cb.addEventListener("change", () => {
          if (cb.checked) completed.add(child.id);
          else completed.delete(child.id);
          saveProgress();
          renderStages();
          renderMindMap();
          if (selectedId === child.id) selectNode(child.id);
        });
        label.appendChild(cb);
        label.appendChild(document.createTextNode(child.title));

        const inspectBtn = document.createElement("button");
        inspectBtn.className = "btn-sm";
        inspectBtn.textContent = "Map →";
        inspectBtn.addEventListener("click", () => {
          switchTab("mindmap");
          collapsed.delete(stageNode.id);
          selectNode(child.id);
          fitView();
        });

        top.appendChild(label);
        top.appendChild(inspectBtn);
        div.appendChild(top);

        const desc = document.createElement("p");
        desc.innerHTML = `${child.summary}<br/><strong>Project:</strong> ${child.handsOnProject}`;
        div.appendChild(desc);

        card.appendChild(div);
      });

      container.appendChild(card);
    });
  }

  // Library view
  function renderLibrary() {
    const grid = document.getElementById("library-grid");
    const cat = document.getElementById("filter-category").value;
    const lvl = document.getElementById("filter-level").value;
    const q = searchQuery.toLowerCase();

    const items = DATA.library.filter((item) => {
      if (cat !== "all" && item.category !== cat) return false;
      if (lvl !== "all" && item.level !== lvl) return false;
      if (q) {
        const hay = `${item.title} ${item.author} ${item.note} ${item.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    grid.innerHTML = "";
    if (!items.length) {
      grid.innerHTML = `<p class="subtitle">No resources match your current filter.</p>`;
      return;
    }

    items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "lib-card";
      card.innerHTML = `
        <div class="lib-meta">
          <span class="level-badge ${item.level}">${item.category} · ${item.level}</span>
          <span class="${item.free ? "tag-free" : "tag-paid"}">${item.free ? "Free" : "Paid"}</span>
        </div>
        <h3>${item.title}</h3>
        <div class="lib-author">${item.author}</div>
        <div class="lib-note">${item.note}</div>
        <div>
          <a class="chip" href="${item.url}" target="_blank" rel="noopener noreferrer">Open Resource ↗</a>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  // Tabs
  function switchTab(name) {
    document.querySelectorAll(".tab").forEach((t) => {
      const active = t.dataset.tab === name;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.classList.toggle("active", p.id === `tab-${name}`);
    });
    if (name === "mindmap") {
      setTimeout(fitView, 30);
    }
  }

  document.querySelectorAll(".tab").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // Pan & Zoom interactions
  viewport.addEventListener("mousedown", (e) => {
    if (e.target.closest(".mm-node") || e.target.closest(".mm-toggle")) return;
    isPanning = true;
    panStartX = e.clientX - panX;
    panStartY = e.clientY - panY;
  });

  window.addEventListener("mousemove", (e) => {
    if (!isPanning) return;
    panX = e.clientX - panStartX;
    panY = e.clientY - panStartY;
    applyTransform();
  });

  window.addEventListener("mouseup", () => {
    isPanning = false;
  });

  viewport.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const rect = viewport.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const factor = e.deltaY < 0 ? 1.1 : 0.9;
      const newScale = Math.max(0.3, Math.min(2.0, scale * factor));
      panX = mx - ((mx - panX) * newScale) / scale;
      panY = my - ((my - panY) * newScale) / scale;
      scale = newScale;
      applyTransform();
    },
    { passive: false }
  );

  // Touch pan for mobile
  let touchStart = null;
  viewport.addEventListener("touchstart", (e) => {
    if (e.touches.length === 1) {
      touchStart = { x: e.touches[0].clientX - panX, y: e.touches[0].clientY - panY };
    }
  });
  viewport.addEventListener("touchmove", (e) => {
    if (e.touches.length === 1 && touchStart) {
      panX = e.touches[0].clientX - touchStart.x;
      panY = e.touches[0].clientY - touchStart.y;
      applyTransform();
    }
  });
  viewport.addEventListener("touchend", () => {
    touchStart = null;
  });

  // Toolbar buttons
  document.getElementById("btn-zoom-in").addEventListener("click", () => {
    scale = Math.min(2.0, scale * 1.18);
    applyTransform();
  });
  document.getElementById("btn-zoom-out").addEventListener("click", () => {
    scale = Math.max(0.3, scale * 0.85);
    applyTransform();
  });
  document.getElementById("btn-fit").addEventListener("click", fitView);

  document.getElementById("btn-expand-all").addEventListener("click", () => {
    collapsed.clear();
    renderMindMap();
    fitView();
  });

  document.getElementById("btn-collapse-all").addEventListener("click", () => {
    DATA.mindMap.children.forEach((c) => collapsed.add(c.id));
    renderMindMap();
    fitView();
  });

  document.getElementById("btn-reset-progress").addEventListener("click", () => {
    if (confirm("Reset all completed progress checkboxes?")) {
      completed.clear();
      saveProgress();
      renderStages();
      selectNode(selectedId);
    }
  });

  // Filters & Search
  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value.trim();
    if (searchQuery) collapsed.clear();
    renderMindMap();
    renderStages();
    renderLibrary();
  });

  document.getElementById("filter-category").addEventListener("change", renderLibrary);
  document.getElementById("filter-level").addEventListener("change", renderLibrary);

  // Theme toggle
  const themeBtn = document.getElementById("theme-toggle");
  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
    localStorage.setItem(THEME_KEY, theme);
  }
  setTheme(localStorage.getItem(THEME_KEY) || "dark");
  themeBtn.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    setTheme(cur === "dark" ? "light" : "dark");
  });

  // Initial render
  updateProgressBar();
  selectNode("root");
  renderStages();
  renderLibrary();
  setTimeout(fitView, 60);
  window.addEventListener("resize", () => {
    if (document.getElementById("tab-mindmap").classList.contains("active")) {
      fitView();
    }
  });
})();
