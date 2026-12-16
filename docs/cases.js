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
    "a", "an", "the", "i", "my", "we", "do", "does", "did", "how", "what", "why",
    "can", "could", "is", "are", "from", "in", "on", "of", "to", "for", "with",
    "when", "after", "and", "or",
  ]);
  const aliases = {
    ehs: "enterprise home screen",
    delete: "remove",
    deleted: "remove",
    removing: "remove",
    removed: "remove",
    shortcut: "link",
    shortcuts: "link",
    links: "link",
    built: "default",
    builtin: "default",
  };

  function words(value) {
    return String(value || "")
      .toLocaleLowerCase()
      .replace(/built[- ]in/g, "builtin")
      .match(/[a-z0-9]+/g) || [];
  }

  function terms(value) {
    return words(value)
      .filter((word) => !stopWords.has(word))
      .map((word) => aliases[word] || word);
  }

  const indexed = cases.map((item) => ({
    item,
    id: item.id || "",
    details: item.querySelector("details"),
    content: words(item.id + " " + item.textContent).join(" "),
  }));

  function matches(entry, searchTerms) {
    if (!searchTerms.length) return true;
    return searchTerms.every((term) => entry.content.includes(term));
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

  // Expand / Collapse visible toggle
  const expandBtn = document.createElement("button");
  expandBtn.type = "button";
  expandBtn.className = "case-expand-toggle";
  expandBtn.textContent = "Expand visible";
  filterBar.appendChild(expandBtn);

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
    const visibleEntries = [];
    for (const entry of indexed) {
      const hidden =
        Boolean(select.value && select.value !== entry.item.dataset.disposition) ||
        Boolean(pattern.value && pattern.value !== entry.item.dataset.pattern) ||
        !matches(entry, searchTerms);
      entry.item.hidden = hidden;
      if (!hidden) visibleEntries.push(entry);
    }
    const n = visibleEntries.length;
    count.textContent =
      n +
      " of " +
      indexed.length +
      " cases shown" +
      (pattern.value ? " \u00b7 " + pattern.selectedOptions[0].textContent : "") +
      (select.value ? " \u00b7 " + select.selectedOptions[0].textContent : "") +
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

  // Inject Copy review note + optional Audio brief per case
  indexed.forEach((entry) => {
    const linksBar = entry.item.querySelector(".case-detail .links");
    if (!linksBar) return;
    const heading = entry.item.querySelector(".case-heading")?.textContent?.trim() || entry.id;
    const state = entry.item.querySelector(".case-state")?.textContent?.trim() || "";
    const question = entry.item.querySelector(".case-question")?.textContent?.trim() || "";
    const verdict = Array.from(entry.item.querySelectorAll(".case-verdict p"))
      .slice(1)
      .map((p) => p.textContent.trim())
      .join(" ");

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
    linksBar.appendChild(copyBtn);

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
      linksBar.appendChild(listenBtn);
    }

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

  function updateFilter() {
    const url = new URL(location.href);
    for (const [k, field] of [
      ["pattern", pattern],
      ["decision", select],
    ]) {
      if (field.value) url.searchParams.set(k, field.value);
      else url.searchParams.delete(k);
    }
    if (url.hash.startsWith("#ZF-")) url.hash = "#case-list";
    history.replaceState(null, "", url);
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
  query.addEventListener("input", update);
  select.addEventListener("change", updateFilter);
  pattern.addEventListener("change", updateFilter);
  window.addEventListener("hashchange", reveal);

  const params = new URLSearchParams(location.search);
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
