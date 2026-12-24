# Zebra TechDocs Assistant (`v0.64.0`)

Styled in **`晴纸 2.0` (`Sunlit Paper 2.0`) / `午夜墨 2.0` (`Midnight Ink 2.0`) / `Match System`** with 3 self-hosted offline variable fonts, explore a **plain-English 1:1 Google Swarm workbench (`Overview | Board | Members | Graph`)** with live **`Knowledge Universe`**, replay the **recorded live `v0.63.0-r4` autonomous Swarm run** with zero AI key required, try the built-in **6-Case Verified Sample Study**, launch instant checks from the calm status-hero `popup.html` popup, run **8 deterministic zero-key writer checks**, resize/scale any pane (`A−/A/A+`, Density, Collapse/Maximize, Reset Layout), and export 12-column CSV/Excel or a 2-page executive PDF brief.

[Read the research report online](https://1235357.github.io/zebra-public-site-archive/) · [Project evidence and report source](https://github.com/1235357/zebra-public-site-archive)

[Extension guide on the project site](https://1235357.github.io/zebra-public-site-archive/extension.html)

## What is new in `v0.64.0`

- **Canonical `晴纸 2.0` & `午夜墨 2.0` Editorial Paper Theme:** Variant A archival cotton paper palette with mineral printmaking accents, WCAG 1.4.11 `--line-ui` contrast (`>= 3.0:1`), `Match System` color scheme, 3 self-hosted offline `.woff2` variable fonts (`Newsreader`, `Atkinson Hyperlegible Next`, `Atkinson Hyperlegible Mono` + OFL licenses) under `font-src 'self'`, MV3 `_locales/en/messages.json` i18n, calm status-hero `popup.html`, and regenerated mineral icons (`0` external CDN requests).
- **1:1 Native Google Swarm Mechanics & Honest Automated Checks:** Separates deterministic stages (`scout`, `docs`, `patterns`, `monitor`) as `Automated Check` tiles (`isAutomatedCheck: true`), adds `read_board{status:true}` / `read_board{channel:"*"}` / `swarm.channel{op:"list", topic}`, canonical 3-key `plan.json` + 4-key `swarm.json` + map-keyed `members.json` exports (with legacy array import compatibility), zero-token targeted stall watchdog, MV3-safe `Snapshot:` diff reel, and `linked_run_id` jump from `Swarm` into `Report & Replies`.
- **Plain-English Client UX & Universal Resize Controls:** Dual-layer `Simple View` vs `Developer Log`, clean left `Conversation` (zero raw brief prompts), chat-bubble Member Drawer, default `Knowledge Universe` constellation in Swarm `Graph` + Overview strip, global `A−/A/A+`, Density, Collapse/Maximize, Reset Layout, `<=110px` mobile header + `Swarm | Chat` switcher, neutral `No AI Key` / `Gemini` / `OpenAI` Settings defaults, 4 scannable Report cards, and 12 plain-English spreadsheet columns + 2-page PDF executive brief.
- **Exact-`61` Deterministic Store Packaging:** Bundles the 8 offline token/font/locale files (`53 -> 61` entries) byte-identically across Chrome Web Store Pure (`737,385` B) and Firefox `140+` MV3 (`737,468` B) packages with zero forbidden dev tokens.

<img src="../docs/figures/extension-review-flow.svg" width="840" alt="Provide a public question, inspect exact passages, then export or hold">

## Honest recorded Swarm benchmark summary (`v0.63.0-r4`)

From a redacted live autonomous run on a single local open-weights model (live campus-node run, no dev tokens or private transcripts):

| Metric | Recorded Result |
| --- | --- |
| Cases adjudicated | **`9`** (`ADHOC-real-eb-btnbar1` version `"1.7"` honestly skipped as `ARCHIVE_EMPTY_STUB`) |
| Members / blind verifier shards | `18` (`verifier-1`, `verifier-2`, `verifier-3`) |
| Tasks / semantic threads | **`18` of `22` done** (`4` stopped) across `4` threads (`Intake & Linting`, `Case Audits`, `Blind Verification`, `Synthesis & Drafts`) |
| Board posts / channels | **`116`** across `7` channels (`#main` 50, `#intake` 2, `#docs` 5, `#cases` 10, `#verify` 13, `#review` 35, `#patterns` 1) |
| `@docs` 8-rule cached-HTML lint | **`20/20`** (`7H/2M/0L`) |
| Decisions (`REVIEW` / `NO_CHANGE` / `UNRESOLVED`) | **`4` / `1` / `4`** |
| Writer drafts | **`3` clean verified drafts + `1` quarantined** (`ADHOC-real-sn-filemgr` `ORIGINAL_EXCERPT_NOT_VERBATIM`) |
| Coordinator / snapshots / wake stats | `coordinatorLlmCalls: 44` (cap `60`) · `liveSnapshotsCaptured: 638` · `wakeStats: 116/53/51/1/0/0/0` |
| Cross-model status | **`isCrossModel: false`** (single local open-weights model) |

**Limitations:** `isCrossModel: false` — this replay used a single local open-weights model (not yet a cross-model verification run). `ADHOC-real-eb-btnbar1` (version `"1.7"`) was skipped as `ARCHIVE_EMPTY_STUB`, `ADHOC-real-sn-filemgr` draft was quarantined by the verbatim-excerpt gate, and no proposed fix has been device-tested.

## What you can do

<table>
<tr><th scope="col">Ask, check &amp; explore</th><th scope="col">Inspect verbatim evidence</th></tr>
<tr><td><img src="screenshots/console.png" alt="Zebra TechDocs Assistant v0.64.0 Ask &amp; Audit workspace in Qingzhi 2.0 paper theme with consent above submit, Quick Guide Check, and mini 3D Knowledge Map"></td><td><img src="screenshots/citation.png" alt="Source quote inspector modal highlighting verbatim StageNow 5.4 official documentation text with split red/green word-level diff"></td></tr>
<tr><td>Explore the 6-case sample study, replay the recorded `v0.63.0-r4` Swarm run, run 8 instant no-key guide checks, orbit the 3D Knowledge Map, or connect your own Google Gemini or OpenAI API key.</td><td>Compare split red/green word-level diffs beside the exact cited passage and confirm product, edition, and wording before exporting.</td></tr>
</table>

`console.png` and `citation.png` show the built-in verified sample study in `晴纸 2.0`; the `Swarm` Overview capture (on the project site and in the extension repo) shows the `v0.63.0-r4` Swarm Overview preview with 4 semantic threads and `Live Progress Universe`.

## Try it locally

1. Download either package and verify against [`SHA256SUMS`](SHA256SUMS):
   - **Chrome Web Store Pure (`v0.64.0`):** [`techdocs-research-harness-v0.64.0-cws.zip`](techdocs-research-harness-v0.64.0-cws.zip) — `61` files, `737,385` bytes, SHA-256 `3628b5a170b445ff528017b7a16e3d500a81f64a99e3cea91f9e100013c12b34`
   - **Firefox `140+` MV3 (`v0.64.0`):** [`techdocs-research-harness-v0.64.0-firefox.zip`](techdocs-research-harness-v0.64.0-firefox.zip) — `61` files, `737,468` bytes, SHA-256 `fdc349a858c1b95b59d752d8df643a58c483666eac4aa9aaf342e7cca763ea1d`
2. Unzip the Chrome package, open `chrome://extensions` in a test profile permitted by your organization, enable **Developer mode**, choose **Load unpacked**, and select the folder containing `manifest.json`.
3. Click the **Zebra TechDocs Assistant** toolbar icon to open the calm status-hero `popup.html` launcher — run a quick check right inside the popup, open the Chrome side panel, or click **↗ Full Tab** (or press `Alt+Shift+H`).
4. Open **Swarm** (`Overview | Board | Members | Graph`) to replay the recorded `v0.63.0-r4` autonomous Swarm run immediately with zero API key required.
5. Run **Quick Guide Check (No Key)** on **Ask & Audit** (paste text, check an open Zebra TechDocs tab, or test either built-in sample: `StageNow 5.4` or `DataWedge 15.0`) to execute all **8 zero-key checks** and copy a plain-English writer checklist.
6. Explore **Knowledge Map** and **Report & Replies** (resizable split panes, Collapse/Maximize, density & `A−/A/A+` controls, Reset Layout, search/facets/sort with **Undo**, split red/green word-level diffs, ready replies, and 12-column CSV/Excel plus 2-page PDF/HTML/Markdown/JSON exports).
7. For a **new live analysis**, open **Settings** to connect your approved **Google Gemini** or **OpenAI** API key (stored in temporary browser memory only), click **Test Connection**, check the public-source confirmation box above the start button on **Ask & Audit**, and start your question, forum audit, or Swarm run.

[Chrome Web Store listing](https://chromewebstore.google.com/detail/techdocs-research-harness/fkjggallnfglobmgnmcjhhpbabpcdnbp): review is pending; store installation has not yet been independently confirmed. Independent student research — not official Zebra documentation. **`$0/mo` local browser storage** (no separate database or server required); live model usage, maintenance, and human review carry separate costs. Use public inputs only.
