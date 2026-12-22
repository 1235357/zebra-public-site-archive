"use strict";
(function () {
  const query = document.querySelector("#case-search");
  const select = document.querySelector("#case-disposition");
  const pattern = document.querySelector("#case-pattern");
  const count = document.querySelector("#case-count");
  const filterBar = document.querySelector(".case-filter");
  const clearLink = document.querySelector(".case-clear");
  const cases = Array.from(document.querySelectorAll(".case-register > li"));
  const decisionLinks = Array.from(document.querySelectorAll('.decision-index a[href*="decision="]'));
  if (!query || !select || !pattern || !count || !filterBar || !cases.length) return;

  const stopWords = new Set([
    "a", "an", "the", "i", "my", "we", "you", "do", "does", "did", "how", "what", "why",
    "can", "could", "should", "would", "is", "are", "was", "were", "be", "been", "from",
    "in", "on", "of", "to", "for", "with", "when", "after", "before", "and", "or", "but",
    "not", "no", "it", "this", "that", "there", "here", "our", "their", "using", "use",
    "help", "won", "vs",
  ]);
  const aliases = {
    ehs: "enterprise home screen",
    eb: "enterprise browser",
    dw: "datawedge",
    delete: "remov",
    deleted: "remov",
    remove: "remov",
    removal: "remov",
    removing: "remov",
    removed: "remov",
    shortcut: "link",
    shortcuts: "link",
    links: "link",
    built: "default",
    builtin: "default",
    wifi: "wi-fi",
    wlan: "wi-fi",
    scan: "scanner",
    scanning: "scanner",
  };

  function normalizeText(value) {
    return String(value || "")
      .toLocaleLowerCase()
      .replace(/[_\u2010-\u2015\u2212]/g, "-")
      .replace(/built[- ]in/g, "builtin");
  }

  function words(value) {
    return normalizeText(value).match(/[a-z0-9][a-z0-9.-]*/g) || [];
  }

  function terms(value) {
    const raw = words(value);
    const meaningful = raw
      .filter((word) => word.length >= 2 && !stopWords.has(word))
      .map((word) => aliases[word] || word);
    return meaningful.length ? meaningful : raw.filter((w) => w.length >= 2);
  }

  const listEl = cases[0]?.parentElement || null;
  const indexed = cases.map((item, origIdx) => {
    const links = Array.from(item.querySelectorAll('a[href^="https://"]'), (a) => a.href).join(" ");
    const urlVersions = links.replace(/\/(\d+)-(\d+)\//g, " $1.$2 $1-$2 ").replace(/wifimac/gi, "wi-fi mac").replace(/sdcard/gi, "sd card");
    return {
      item,
      origIdx,
      id: item.id || "",
      details: item.querySelector("details"),
      content: normalizeText(item.id + " " + item.textContent + " " + links + " " + urlVersions),
    };
  });

  function countHits(entry, searchTerms) {
    if (!searchTerms.length) return 0;
    return searchTerms.filter((term) => entry.content.includes(term)).length;
  }

  // Pure-DOM real-time SVG generator for per-case comprehension (strict CSP safe)
  const SVG_NS = "http://www.w3.org/2000/svg";
  function svgEl(tag, attrs, text) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => {
        if (v !== undefined && v !== null) node.setAttribute(k, String(v));
      });
    }
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function wrapLines(str, maxChars, maxLines) {
    const ws = String(str || "").replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
    const lines = [];
    let cur = "";
    let truncated = false;
    for (let i = 0; i < ws.length; i++) {
      const w = ws[i];
      const next = cur ? cur + " " + w : w;
      if (next.length <= maxChars || !cur) {
        cur = next;
      } else {
        if (lines.length >= maxLines - 1) {
          truncated = true;
          break;
        }
        lines.push(cur);
        cur = w;
      }
    }
    if (cur && lines.length < maxLines) lines.push(cur);
    if (truncated && lines.length) {
      let last = lines[lines.length - 1];
      if (last.length > maxChars - 1) {
        const cut = last.slice(0, maxChars - 1);
        const sp = cut.lastIndexOf(" ");
        last = sp > 8 ? cut.slice(0, sp) : cut;
      }
      last = last.replace(/[\s,.;:\-]+$/, "").replace(/\s+\b(?:the|a|an|of|to|for|with|and|or|in|on|at|by|is|are|that|this)$/i, "");
      lines[lines.length - 1] = last + "\u2026";
    }
    return lines.length ? lines : ["\u2014"];
  }

  function buildCaseSvg(entryId, heading, state, disposition, question, verdict) {
    const palette =
      disposition === "edit"
        ? { badge: "#B42318", badgeBg: "#FEF3F2", border: "#B54708", bg: "#FFFAEB", actionBorder: "#155EEF", actionBg: "#EFF4FF", arrow: "#B42318", tag: "REVIEW EDIT" }
        : disposition === "keep"
        ? { badge: "#067647", badgeBg: "#ECFDF3", border: "#067647", bg: "#ECFDF3", actionBorder: "#067647", actionBg: "#F6FEF9", arrow: "#067647", tag: "EXISTING GUIDE" }
        : disposition === "hold"
        ? { badge: "#B54708", badgeBg: "#FFFAEB", border: "#B54708", bg: "#FFFAEB", actionBorder: "#475467", actionBg: "#F9FAFB", arrow: "#B54708", tag: "VERIFY FIRST" }
        : { badge: "#5925DC", badgeBg: "#F4F3FF", border: "#5925DC", bg: "#F4F3FF", actionBorder: "#5925DC", actionBg: "#F9F8FF", arrow: "#5925DC", tag: "DRAFT FIX" };

    const svg = svgEl("svg", {
      viewBox: "0 0 760 228",
      class: "case-live-svg",
      role: "img",
      "aria-label": "Visual summary diagram for " + entryId + ": " + heading,
    });
    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: 760, height: 228, rx: 8, fill: "#FFFFFF", stroke: "#D0D5DD" }));
    svg.appendChild(svgEl("rect", { x: 1, y: 1, width: 758, height: 34, rx: 7, fill: "#F8FAFC" }));
    svg.appendChild(svgEl("text", { x: 16, y: 22, fill: "#101828", "font-size": 12, "font-weight": 700, "font-family": "system-ui, sans-serif" }, entryId + " \u00b7 " + heading.slice(0, 58)));
    svg.appendChild(svgEl("text", { x: 744, y: 22, fill: palette.badge, "font-size": 11, "font-weight": 700, "text-anchor": "end", "font-family": "system-ui, sans-serif" }, state.slice(0, 34)));

    // Left box: Developer question
    svg.appendChild(svgEl("rect", { x: 18, y: 50, width: 300, height: 124, rx: 6, fill: palette.bg, stroke: palette.border, "stroke-width": 1.4 }));
    svg.appendChild(svgEl("text", { x: 30, y: 70, fill: palette.border, "font-size": 10.5, "font-weight": 700, "font-family": "system-ui, sans-serif" }, "1. DEVELOPER QUESTION"));
    wrapLines(question, 40, 5).forEach((line, idx) => {
      svg.appendChild(svgEl("text", { x: 30, y: 90 + idx * 16, fill: "#1D2939", "font-size": 11.5, "font-family": "system-ui, sans-serif" }, line));
    });

    // Center arrow + badge
    svg.appendChild(svgEl("line", { x1: 318, y1: 112, x2: 438, y2: 112, stroke: palette.arrow, "stroke-width": 1.8, "stroke-dasharray": "4 3" }));
    svg.appendChild(svgEl("polygon", { points: "438,112 430,107 430,117", fill: palette.arrow }));
    svg.appendChild(svgEl("rect", { x: 332, y: 99, width: 92, height: 26, rx: 4, fill: "#FFFFFF", stroke: palette.arrow, "stroke-width": 1.2 }));
    svg.appendChild(svgEl("text", { x: 378, y: 116, fill: palette.arrow, "font-size": 10, "font-weight": 700, "text-anchor": "middle", "font-family": "system-ui, sans-serif" }, palette.tag));

    // Right box: Recommended next step
    svg.appendChild(svgEl("rect", { x: 442, y: 50, width: 300, height: 124, rx: 6, fill: palette.actionBg, stroke: palette.actionBorder, "stroke-width": 1.4 }));
    svg.appendChild(svgEl("text", { x: 454, y: 70, fill: palette.actionBorder, "font-size": 10.5, "font-weight": 700, "font-family": "system-ui, sans-serif" }, "2. RECOMMENDED NEXT STEP"));
    wrapLines(verdict || state, 40, 5).forEach((line, idx) => {
      svg.appendChild(svgEl("text", { x: 454, y: 90 + idx * 16, fill: "#1D2939", "font-size": 11.5, "font-family": "system-ui, sans-serif" }, line));
    });

    // Footer bar
    svg.appendChild(svgEl("rect", { x: 18, y: 186, width: 724, height: 28, rx: 4, fill: "#F9FAFB", stroke: "#E4E7EC" }));
    svg.appendChild(svgEl("text", { x: 30, y: 204, fill: "#475467", "font-size": 10.5, "font-family": "system-ui, sans-serif" }, "Generated locally in browser from archived forum + TechDocs record (" + entryId + ") \u00b7 Editorial review only."));
    return svg;
  }

  function downloadSvg(svgNode, filename) {
    const clone = svgNode.cloneNode(true);
    clone.setAttribute("xmlns", SVG_NS);
    const vb = (clone.getAttribute("viewBox") || "").trim().split(/\s+/);
    if (vb.length === 4 && !clone.hasAttribute("width")) {
      clone.setAttribute("width", vb[2]);
      clone.setAttribute("height", vb[3]);
    }
    const data = '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(clone);
    const blob = new Blob([data], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // Opt-in local audio brief (Web Speech API, zero network)
  const speechOk =
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof window.SpeechSynthesisUtterance === "function";
  let activeAudioBtn = null;
  let activeAudioId = null;

  function stopAudio() {
    if (speechOk) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }
    if (activeAudioBtn) {
      activeAudioBtn.textContent = "\uD83D\uDD0A Listen";
      activeAudioBtn.classList.remove("is-speaking");
      activeAudioBtn.setAttribute("aria-pressed", "false");
    }
    activeAudioBtn = null;
    activeAudioId = null;
  }

  function toggleAudio(id, text, btn) {
    if (!speechOk) return;
    const same = activeAudioId === id;
    stopAudio();
    if (same) return;
    try {
      const utter = new window.SpeechSynthesisUtterance(text);
      utter.lang = "en-US";
      utter.rate = 1.03;
      activeAudioId = id;
      activeAudioBtn = btn;
      btn.textContent = "Stop audio";
      btn.classList.add("is-speaking");
      btn.setAttribute("aria-pressed", "true");
      utter.onend = () => { if (activeAudioId === id) stopAudio(); };
      utter.onerror = () => { if (activeAudioId === id) stopAudio(); };
      window.speechSynthesis.speak(utter);
    } catch {
      stopAudio();
    }
  }

  window.addEventListener("hashchange", stopAudio);
  window.addEventListener("beforeunload", stopAudio);

  // Expand / Collapse visible toggle + Copy view link
  const expandBtn = document.createElement("button");
  expandBtn.type = "button";
  expandBtn.className = "case-expand-toggle";
  expandBtn.textContent = "Expand visible";
  filterBar.appendChild(expandBtn);

  const shareBtn = document.createElement("button");
  shareBtn.type = "button";
  shareBtn.className = "case-expand-toggle case-copy-note";
  shareBtn.textContent = "Copy view link";
  filterBar.appendChild(shareBtn);

  const tryRow = document.createElement("div");
  tryRow.className = "case-try-row";
  const tryLbl = document.createElement("span");
  tryLbl.className = "case-try-label";
  tryLbl.textContent = "Try:";
  tryRow.appendChild(tryLbl);
  [
    { label: "Target URI upload", q: "Target URI upload" },
    { label: "EHS 2.8 remove link", q: "EHS 2.8 link removal" },
    { label: "TC21 Wi-Fi MAC", q: "TC21 Android 10 OEMinfo serial works wifi mac" },
  ].forEach((ex) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "case-try-link";
    btn.textContent = ex.label;
    btn.addEventListener("click", () => {
      select.value = "";
      pattern.value = "";
      query.value = ex.q;
      update();
      const firstVis = indexed
        .filter((e) => !e.item.hidden)
        .sort((a, b) => (listEl ? Array.prototype.indexOf.call(listEl.children, a.item) - Array.prototype.indexOf.call(listEl.children, b.item) : 0))[0];
      if (firstVis && firstVis.details) {
        firstVis.details.open = true;
        updateExpandButton(indexed.filter((e) => !e.item.hidden));
        firstVis.item.scrollIntoView({ block: "nearest" });
      }
      try { history.replaceState(null, "", buildViewUrl()); } catch {}
    });
    tryRow.appendChild(btn);
  });
  filterBar.appendChild(tryRow);

  function updateExpandButton(visibleEntries) {
    const openCount = visibleEntries.filter((e) => e.details && e.details.open).length;
    const allOpen = visibleEntries.length > 0 && openCount === visibleEntries.length;
    expandBtn.hidden = visibleEntries.length === 0;
    expandBtn.dataset.mode = allOpen ? "collapse" : "expand";
    expandBtn.textContent = allOpen
      ? "Collapse visible (" + visibleEntries.length + ")"
      : "Expand visible (" + visibleEntries.length + ")";
  }

  function update() {
    const searchTerms = terms(query.value);
    const isLongQuestion = searchTerms.length >= 4;
    const scored = indexed.map((entry) => {
      const dispOk = !select.value || select.value === entry.item.dataset.disposition;
      const patOk = !pattern.value || pattern.value === entry.item.dataset.pattern;
      const hits = countHits(entry, searchTerms);
      return { entry, dispOk, patOk, hits };
    });

    let maxHits = 0;
    scored.forEach((s) => {
      if (s.dispOk && s.patOk && s.hits > maxHits) maxHits = s.hits;
    });

    let minHits = searchTerms.length;
    if (isLongQuestion) {
      minHits = maxHits >= 3 ? Math.max(2, maxHits - 1) : 2;
    }

    const ordered = searchTerms.length
      ? scored.slice().sort((a, b) => (b.hits - a.hits) || (a.entry.origIdx - b.entry.origIdx))
      : scored.slice().sort((a, b) => a.entry.origIdx - b.entry.origIdx);

    const visibleEntries = [];
    for (const s of ordered) {
      if (listEl) listEl.appendChild(s.entry.item);
      const queryOk = !searchTerms.length || s.hits >= minHits;
      const hidden = !(s.dispOk && s.patOk && queryOk);
      s.entry.item.hidden = hidden;
      if (!hidden) visibleEntries.push(s.entry);
    }
    const n = visibleEntries.length;
    count.textContent =
      n +
      " of " +
      indexed.length +
      " cases shown" +
      (pattern.value ? " \u00b7 " + pattern.selectedOptions[0].textContent : "") +
      (select.value ? " \u00b7 " + select.selectedOptions[0].textContent : "") +
      (isLongQuestion && n > 0 ? " \u00b7 Matched to pasted question" : "") +
      (n === 0 ? " \u00b7 No match. Try a product name or a shorter phrase, or clear the filters." : "");

    decisionLinks.forEach((link) => {
      let targetDisp = "";
      try {
        targetDisp = new URL(link.href, window.location.href).searchParams.get("decision") || "";
      } catch {}
      const active = Boolean(select.value && targetDisp === select.value);
      link.setAttribute("aria-pressed", String(active));
      link.classList.toggle("is-filter-active", active);
    });
    updateExpandButton(visibleEntries);
  }

  function reveal() {
    const id = location.hash.slice(1);
    if (!/^ZF-[a-f0-9]{16}$/.test(id)) return;
    const item = document.getElementById(id);
    if (item) {
      if (item.hidden) {
        select.value = "";
        pattern.value = "";
        query.value = "";
        update();
      }
      const det = item.querySelector("details");
      if (det) det.open = true;
      updateExpandButton(indexed.filter((e) => !e.item.hidden));
      item.scrollIntoView();
    }
  }

  function copyText(text, btn, defaultLabel) {
    const done = () => {
      btn.textContent = "Copied \u2713";
      btn.classList.add("is-copied");
      window.setTimeout(() => {
        btn.textContent = defaultLabel;
        btn.classList.remove("is-copied");
      }, 1700);
    };
    const fallback = () => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.className = "case-offscreen";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        done();
      } catch {}
      ta.remove();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else {
      fallback();
    }
  }

  // Inject a clean quick-action bar right below .case-verdict (above tall screenshots!)
  indexed.forEach((entry) => {
    const verdictBox = entry.item.querySelector(".case-detail .case-verdict");
    const linksBar = entry.item.querySelector(".case-detail .links");
    const mountAnchor = verdictBox || linksBar;
    if (!mountAnchor) return;
    const heading = entry.item.querySelector(".case-heading")?.textContent?.trim() || entry.id;
    const state = entry.item.querySelector(".case-state")?.textContent?.trim() || "";
    const question = entry.item.querySelector(".case-question")?.textContent?.trim() || "";
    const verdictParas = Array.from(entry.item.querySelectorAll(".case-verdict p"))
      .slice(1)
      .map((p) => p.textContent.trim())
      .filter(Boolean);
    const verdict = verdictParas.join(" ");
    const rawNextStep = (verdictParas[1] || verdictParas[0] || state)
      .replace(/^(?:Proposed change \(not applied\)\.|What Zebra should do now\.|Next step:)\s*/i, "")
      .trim();
    const nextStepText = rawNextStep ? rawNextStep.charAt(0).toUpperCase() + rawNextStep.slice(1) : state;

    const quickBar = document.createElement("div");
    quickBar.className = "case-quick-bar";

    const diagBtn = document.createElement("button");
    diagBtn.type = "button";
    diagBtn.className = "case-diagram-btn";
    diagBtn.textContent = "Diagram";
    diagBtn.setAttribute("aria-expanded", "false");
    let diagDrawer = null;
    diagBtn.addEventListener("click", () => {
      if (!diagDrawer) {
        diagDrawer = document.createElement("div");
        diagDrawer.className = "case-diagram-drawer";
        const head = document.createElement("div");
        head.className = "case-diagram-head";
        const label = document.createElement("strong");
        label.textContent = "Live summary diagram";
        const svg = buildCaseSvg(entry.id, heading, state, entry.item.dataset.disposition || "", question, nextStepText);
        const dlBtn = document.createElement("button");
        dlBtn.type = "button";
        dlBtn.className = "case-diagram-btn";
        dlBtn.textContent = "Download SVG";
        dlBtn.addEventListener("click", () => downloadSvg(svg, entry.id.toLowerCase() + "-summary.svg"));
        head.append(label, dlBtn);
        diagDrawer.append(head, svg);
        quickBar.after(diagDrawer);
        diagBtn.textContent = "Hide diagram";
        diagBtn.setAttribute("aria-expanded", "true");
        diagBtn.classList.add("is-open");
      } else {
        const opening = diagDrawer.hidden;
        diagDrawer.hidden = !opening;
        diagBtn.textContent = opening ? "Hide diagram" : "Diagram";
        diagBtn.setAttribute("aria-expanded", String(opening));
        diagBtn.classList.toggle("is-open", opening);
      }
    });
    quickBar.appendChild(diagBtn);

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "case-copy-note";
    copyBtn.textContent = "Copy review note";
    copyBtn.addEventListener("click", () => {
      const note = [
        "Case: " + entry.id + " (" + heading + ")",
        "Decision: " + state,
        "Developer Question: " + question,
        verdict ? "Review Summary: " + verdict : "",
        "Case Link: " + window.location.origin + window.location.pathname + "#" + entry.id,
      ]
        .filter(Boolean)
        .join("\n");
      copyText(note, copyBtn, "Copy review note");
    });
    quickBar.appendChild(copyBtn);

    if (speechOk) {
      const listenBtn = document.createElement("button");
      listenBtn.type = "button";
      listenBtn.className = "case-audio-btn";
      listenBtn.textContent = "\uD83D\uDD0A Listen";
      listenBtn.setAttribute("aria-pressed", "false");
      listenBtn.addEventListener("click", () => {
        const spoken = heading + ". " + state + ". Question: " + question + (verdict ? " " + verdict : "");
        toggleAudio(entry.id, spoken, listenBtn);
      });
      quickBar.appendChild(listenBtn);
    }

    if (verdictBox) verdictBox.after(quickBar);
    else linksBar.before(quickBar);

    if (entry.details) {
      entry.details.addEventListener("toggle", () => {
        updateExpandButton(indexed.filter((e) => !e.item.hidden));
      });
    }
  });

  expandBtn.addEventListener("click", () => {
    const visible = indexed.filter((e) => !e.item.hidden);
    const shouldOpen = expandBtn.dataset.mode !== "collapse";
    visible.forEach((e) => {
      if (e.details) e.details.open = shouldOpen;
    });
    updateExpandButton(visible);
  });

  function buildViewUrl() {
    const url = new URL(location.href);
    const qVal = query.value.trim();
    if (qVal) url.searchParams.set("q", qVal);
    else url.searchParams.delete("q");
    for (const [k, field] of [
      ["pattern", pattern],
      ["decision", select],
    ]) {
      if (field.value) url.searchParams.set(k, field.value);
      else url.searchParams.delete(k);
    }
    if (!url.hash || url.hash.startsWith("#ZF-")) url.hash = "#case-list";
    return url;
  }

  shareBtn.addEventListener("click", () => {
    copyText(buildViewUrl().toString(), shareBtn, "Copy view link");
  });

  function updateFilter() {
    history.replaceState(null, "", buildViewUrl());
    update();
  }

  if (clearLink) {
    clearLink.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      query.value = "";
      select.value = "";
      pattern.value = "";
      updateFilter();
      query.focus();
    });
  }

  decisionLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      let targetDisp = "";
      try {
        targetDisp = new URL(link.href, window.location.href).searchParams.get("decision") || "";
      } catch {}
      if (!targetDisp) return;
      event.preventDefault();
      select.value = select.value === targetDisp ? "" : targetDisp;
      updateFilter();
      const target = document.getElementById("case-list");
      if (target) {
        target.scrollIntoView({ block: "start" });
        target.focus({ preventScroll: true });
      }
    });
  });

  filterBar.hidden = false;
  count.hidden = false;
  query.addEventListener("input", () => {
    history.replaceState(null, "", buildViewUrl());
    update();
  });
  select.addEventListener("change", updateFilter);
  pattern.addEventListener("change", updateFilter);
  window.addEventListener("hashchange", reveal);

  const params = new URLSearchParams(location.search);
  const initialQ = params.get("q");
  if (initialQ) query.value = initialQ;
  for (const [k, field] of [
    ["pattern", pattern],
    ["decision", select],
  ]) {
    const chosen = params.get(k);
    if (Array.from(field.options).some((x) => x.value === chosen)) field.value = chosen;
  }
  update();
  reveal();
})();
