# Zebra TechDocs Assistant (`v0.61.0`)

Explore six verified Zebra TechDocs examples immediately, launch instant checks from the lightweight toolbar popup, run eight zero-key writer checks with no AI key required, customize resizable split panes and Theater view, search/filter/sort/undo review decisions, inspect split red/green word-level wording diffs, and explore an interactive 3D Knowledge Map from version-specific public documentation.

[Read the research report online](https://1235357.github.io/zebra-public-site-archive/) · [Project evidence and report source](https://github.com/1235357/zebra-public-site-archive)

[Extension guide on the project site](https://1235357.github.io/zebra-public-site-archive/extension.html)

## One review, end to end

<img src="../docs/figures/extension-review-flow.svg" width="840" alt="Provide a public question, inspect exact passages, then export or hold the draft">

- **Instant popup launcher & zero-key checks:** Click the toolbar icon to open `popup.html` and run **8 deterministic writer checks** locally on the active Zebra TechDocs guide (no AI key needed), or launch straight into the side panel or a full tab.
- **Interactive workbench:** Explore the built-in **6-Case Verified Sample Study** with resizable split panes, Theater maximize view, display density and `A−/A/A+` reading size controls, fast search/facets/sort, keyboard navigation, and instant **Undo** for reviewer decisions.
- **Evidence & split wording diffs:** Compare **What TechDocs Says Today** (red strikethrough removals) against **Suggested Clearer Wording** (green additions) side by side, and open any verbatim quote in context to confirm product, edition, and wording match before replying or suggesting an edit.
- **Output:** Copy ready replies when docs are already clear, export selected review items as Markdown or CSV (plus standalone HTML, 3-sheet Excel `.xlsx`, and JSON backups), and hold uncertain cases until missing version or device facts are confirmed.

## What you can do

<table>
<tr><th scope="col">Ask, check &amp; explore</th><th scope="col">Inspect verbatim evidence</th></tr>
<tr><td><img src="screenshots/console.png" alt="Zebra TechDocs Assistant v0.61.0 Ask &amp; Audit workspace with consent above submit, Quick Guide Check, and mini 3D Knowledge Map"></td><td><img src="screenshots/citation.png" alt="Source quote inspector modal highlighting verbatim StageNow 5.4 official documentation text with split red/green word-level diff"></td></tr>
<tr><td>Explore the 6-case sample study, run 8 instant no-key guide checks, orbit the 3D Knowledge Map, or connect your own Google Gemini or OpenAI API key.</td><td>Compare split red/green word-level diffs beside the exact cited passage and confirm product, edition, and wording before exporting.</td></tr>
</table>

These captures show the `v0.61.0` interface using the built-in verified sample study, not a live model run or device test.

## Try it locally

1. [Download the `v0.61.0` package](techdocs-research-harness-v0.61.0-cws.zip). Unzip it, open `chrome://extensions` in a test profile permitted by your organization, enable **Developer mode**, choose **Load unpacked**, and select the folder containing `manifest.json`.
2. Click the **Zebra TechDocs Assistant** toolbar icon to open the instant `popup.html` launcher — run a quick check right inside the popup, open the Chrome side panel, or click **↗ Full Tab** (or press `Alt+Shift+H`). The **6-Case Verified Sample Study** loads immediately in memory with no AI key required.
3. Run **Quick Guide Check (No Key)** on **Ask & Audit** (paste text, check an open Zebra TechDocs tab, or test either built-in sample: `StageNow 5.4` or `DataWedge 15.0`) to execute all **8 zero-key checks** and copy a plain-English writer checklist.
4. Explore the interactive 3D **Knowledge Map** (with Quick-Jump navigation, hover previews, double-click zoom, Theater maximize, and split red/green word-level diffs) and **Report & Replies** (with 60-second summary, clickable KPI cards and chart bars, search/facets/sort, Undo, density & `A−/A/A+` controls, ready replies, and HTML/Markdown/CSV/Excel/JSON exports).
5. For a **new live analysis**, open **Settings** to connect your approved **Google Gemini** or **OpenAI** API key (stored in temporary browser memory only), click **Test Connection**, check the public-source confirmation box above the start button on **Ask & Audit**, and start your question or forum audit.

[Chrome Web Store listing](https://chromewebstore.google.com/detail/techdocs-research-harness/fkjggallnfglobmgnmcjhhpbabpcdnbp): review is pending; store installation has not yet been independently confirmed. Independent student research — not official Zebra documentation. **$0/mo local browser storage** (no separate database or server required); live model usage, maintenance, and human review carry separate costs. Use public inputs only.
