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

  // Use the same source fields in both views. Long questions wrap in the
  // reading column, and the downloaded vector grows to fit every line.
  function caseFlow(state, question, nextStep) {
    const flow = document.createElement("dl");
    flow.className = "case-review-flow";
    for (const [label, text] of [["Developer question", question], [state, nextStep]]) {
      const group = document.createElement("div");
      const title = document.createElement("dt");
      const detail = document.createElement("dd");
      title.textContent = label;
      detail.textContent = text;
      group.append(title, detail);
      flow.appendChild(group);
    }
    return flow;
  }

  function wrapLines(text, limit) {
    const lines = [];
    let line = "";
    for (let word of text.trim().split(/\s+/)) {
      if (line && line.length + word.length + 1 > limit) {
        lines.push(line);
        line = "";
      }
      while (word.length > limit) {
        lines.push(word.slice(0, limit));
        word = word.slice(limit);
      }
      line = line ? line + " " + word : word;
    }
    if (line) lines.push(line);
    return lines;
  }

  function buildCaseSvg(entryId, heading, state, question, nextStep) {
    const svg = svgEl("svg", {
      role: "img",
      "aria-label": heading + ". " + question + " " + state + ". " + nextStep,
      "font-family": "system-ui, sans-serif",
    });
    svg.appendChild(svgEl("title", null, entryId + " · " + heading));
    const width = 760;
    const backdrop = svgEl("rect", { width, fill: "#fffefa" });
    svg.appendChild(backdrop);
    let y = 32;
    function write(text, size, weight, fill, limit) {
      for (const line of wrapLines(text, limit)) {
        svg.appendChild(svgEl("text", {
          x: 52, y, fill, "font-size": size, "font-weight": weight,
        }, line));
        y += size + 9;
      }
    }
    write(entryId + " · Editorial review", 15, 500, "#585653", 60);
    write(heading, 21, 700, "#181715", 43);
    y += 18;
    const questionY = y - 6;
    write("Developer question", 17, 700, "#585653", 50);
    write(question, 17, 400, "#2b2926", 59);
    y += 20;
    const decisionY = y - 6;
    write(state, 17, 700, "#002fa7", 50);
    write(nextStep, 17, 400, "#2b2926", 59);
    svg.appendChild(svgEl("line", {
      x1: 27, x2: 27, y1: questionY, y2: decisionY, stroke: "#aba9a4", "stroke-width": 2,
    }));
    svg.appendChild(svgEl("circle", { cx: 27, cy: questionY, r: 7, fill: "#585653" }));
    svg.appendChild(svgEl("circle", { cx: 27, cy: decisionY, r: 7, fill: "#002fa7" }));
    write("Archived forum and TechDocs sources · " + entryId, 14, 500, "#585653", 62);
    backdrop.setAttribute("height", y);
    svg.setAttribute("viewBox", "0 0 " + width + " " + y);
    return svg;
  }

  function downloadSvg(svgNode, filename) {
    const clone = svgNode.cloneNode(true);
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

  // The browser chooses the speech provider and voice.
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
  window.addEventListener("pagehide", stopAudio);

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
  shareBtn.setAttribute("aria-live", "polite");
  filterBar.appendChild(shareBtn);

  const tryRow = document.createElement("div");
  tryRow.className = "case-try-row";
  const tryLbl = document.createElement("span");
  tryLbl.className = "case-try-label";
  tryLbl.textContent = "Sample searches";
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
      const first = update()[0];
      history.replaceState(history.state, "", buildViewUrl(first?.id));
      reveal();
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
      if (hidden && s.entry.id === activeAudioId) stopAudio();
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
      (isLongQuestion && n > 0 ? " \u00b7 Ranked by shared terms" : "") +
      (n === 0 ? " \u00b7 No match. Try a product name or a shorter phrase, or clear the filters." : "");

    decisionLinks.forEach((link) => {
      let targetDisp = "";
      try {
        targetDisp = new URL(link.href, window.location.href).searchParams.get("decision") || "";
      } catch {}
      const active = Boolean(select.value && targetDisp === select.value);
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
      link.classList.toggle("is-filter-active", active);
    });
    updateExpandButton(visibleEntries);
    return visibleEntries;
  }

  function reveal() {
    const id = location.hash.slice(1);
    if (id === "case-list") {
      document.getElementById(id).focus({ preventScroll: true });
      return;
    }
    if (!/^ZF-[a-f0-9]{16}$/.test(id)) return;
    const item = document.getElementById(id);
    if (item) {
      if (item.hidden) {
        select.value = "";
        pattern.value = "";
        query.value = "";
        history.replaceState(history.state, "", buildViewUrl(id));
        update();
      }
      const det = item.querySelector("details");
      if (det) det.open = true;
      updateExpandButton(indexed.filter((e) => !e.item.hidden));
      det?.querySelector("summary").focus({ preventScroll: true });
      item.scrollIntoView({ block: "start" });
    }
  }

  function copyText(text, btn, defaultLabel) {
    const finish = (ok) => {
      btn.textContent = ok ? "Copied" : "Copy unavailable";
      btn.classList.toggle("is-copied", ok);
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
      let copied = false;
      try { copied = document.execCommand("copy"); } catch {}
      ta.remove();
      btn.focus({ preventScroll: true });
      finish(copied);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => finish(true)).catch(fallback);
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
    diagBtn.setAttribute("aria-description", heading);
    let diagDrawer = null;
    const closeDiagram = (event) => {
      if (event.key !== "Escape" || !diagDrawer || diagDrawer.hidden) return;
      event.preventDefault();
      diagBtn.click();
      diagBtn.focus();
    };
    diagBtn.addEventListener("keydown", closeDiagram);
    diagBtn.addEventListener("click", () => {
      if (!diagDrawer) {
        diagDrawer = document.createElement("div");
        diagDrawer.className = "case-diagram-drawer";
        diagDrawer.id = "diagram-" + entry.id;
        diagDrawer.addEventListener("keydown", closeDiagram);
        diagBtn.setAttribute("aria-controls", diagDrawer.id);
        const head = document.createElement("div");
        head.className = "case-diagram-head";
        const label = document.createElement("strong");
        label.textContent = "Editorial review";
        const dlBtn = document.createElement("button");
        dlBtn.type = "button";
        dlBtn.className = "case-diagram-btn";
        dlBtn.textContent = "Download SVG";
        dlBtn.addEventListener("click", () => {
          const svg = buildCaseSvg(entry.id, heading, state, question, nextStepText);
          downloadSvg(svg, entry.id.toLowerCase() + "-summary.svg");
        });
        head.append(label, dlBtn);
        const scroll = document.createElement("div");
        scroll.className = "case-diagram-scroll";
        scroll.tabIndex = 0;
        scroll.setAttribute("role", "region");
        scroll.setAttribute("aria-label", "Question and next step for " + heading);
        scroll.appendChild(caseFlow(state, question, nextStepText));
        diagDrawer.append(head, scroll);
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
    copyBtn.setAttribute("aria-live", "polite");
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

    const back = document.createElement("a");
    back.className = "case-return";
    back.href = "#case-list";
    back.textContent = "Back to results";
    quickBar.appendChild(back);

    if (verdictBox) verdictBox.after(quickBar);
    else linksBar.before(quickBar);

    if (entry.details) {
      // Native mouse and keyboard activation both fire click before details toggles.
      entry.details.querySelector("summary").addEventListener("click", () => {
        if (entry.details.open && location.hash !== "#" + entry.id) return;
        history.replaceState(history.state, "", buildViewUrl(entry.details.open ? null : entry.id));
      });
      entry.details.addEventListener("toggle", () => {
        if (!entry.details.open && activeAudioId === entry.id) stopAudio();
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
    if (!shouldOpen) history.replaceState(history.state, "", buildViewUrl());
    updateExpandButton(visible);
  });

  function buildViewUrl(target) {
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
    url.hash = target || "case-list";
    return url;
  }

  shareBtn.addEventListener("click", () => {
    copyText(location.href, shareBtn, "Copy view link");
  });

  function updateFilter() {
    history.replaceState(history.state, "", buildViewUrl());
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
  query.addEventListener("input", updateFilter);
  select.addEventListener("change", updateFilter);
  pattern.addEventListener("change", updateFilter);
  window.addEventListener("hashchange", reveal);

  function restoreView() {
    const params = new URLSearchParams(location.search);
    query.value = params.get("q") || "";
    for (const [key, field] of [["pattern", pattern], ["decision", select]]) {
      const chosen = params.get(key);
      field.value = Array.from(field.options).some((x) => x.value === chosen) ? chosen : "";
    }
    update();
  }
  window.addEventListener("popstate", restoreView);
  restoreView();
  reveal();
})();
