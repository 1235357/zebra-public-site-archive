# Zebra TechDocs Assistant (`v0.63.0`)

Run a **true autonomous Google Swarm** inside a docked **`Conversation | Swarm` split workbench (`Overview | Board | Members | Graph`)**, replay a **recorded live `v0.63.0-r4` autonomous Swarm run** with zero AI key required, explore a built-in **6-Case Verified Sample Study**, launch instant checks from the lightweight `popup.html` toolbar popup, run **8 deterministic zero-key writer checks**, customize resizable split panes / Theater view / density & `A−/A/A+` sizing, and compare side-by-side red/green word-level diffs from version-specific public documentation.

[Read the research report online](https://1235357.github.io/zebra-public-site-archive/) · [Project evidence and report source](https://github.com/1235357/zebra-public-site-archive)

[Extension guide on the project site](https://1235357.github.io/zebra-public-site-archive/extension.html)

## What is new in `v0.63.0`

- **True Autonomous Google Swarm Engine:** Adds 7-channel semantic routing (`#main`, `#intake`, `#docs`, `#cases`, `#verify`, `#review`, `#patterns`), an autonomous coordinator planning loop, blind sharded verifiers (`verifier-1..3`, isolated `::blind` / `::review` transcript partitions, zero Pass-1 `#main` leakage), optional independent Verifier Model Settings (sanitized in CWS/Firefox builds), `@docs` 8-rule cached-HTML linting, `@writer` draft-gate quarantine (`ORIGINAL_EXCERPT_NOT_VERBATIM`), `@patterns` cross-case synthesis, live mid-run steering, and off-board private DM isolation.
- **Docked `Conversation | Swarm` 1:1 Split Workbench (`Overview | Board | Members | Graph`):** Adds resizable split layout with 4 semantic threads (`Intake & Linting`, `Case Audits`, `Blind Verification`, `Synthesis & Drafts`), deterministic pixel-bee sprites, semantic blue Running/Done indicators, `⋯` overflow menu, composer `@`/`/` autocomplete, `Members` live search + partition/scratchpad drawer, Graph pan/zoom/drag/readout bar, and inline safe `<del>/<ins>` word diffs.
- **Recorded Live `v0.63.0-r4` Autonomous Swarm Replay (no API key needed):** Step through all `116` board posts across `18` members and `22` tasks (`18` done / `4` stopped) with the built-in replay scrubber (`Prev / Play / Next / Slider / End`), alongside the built-in **6-Case Verified Sample Study**.
- **Instant `popup.html` launcher & 8 zero-key checks:** Click the toolbar icon to run **8 deterministic writer checks** locally on the active Zebra TechDocs guide (no AI key needed), or jump straight into the side panel or a full browser tab.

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
<tr><td><img src="screenshots/console.png" alt="Zebra TechDocs Assistant v0.63.0 Ask &amp; Audit workspace with consent above submit, Quick Guide Check, split-pane guide line, and mini 3D Knowledge Map"></td><td><img src="screenshots/citation.png" alt="Source quote inspector modal highlighting verbatim StageNow 5.4 official documentation text with split red/green word-level diff"></td></tr>
<tr><td>Explore the 6-case sample study, replay the recorded `v0.63.0-r4` Swarm run, run 8 instant no-key guide checks, orbit the 3D Knowledge Map, or connect your own Google Gemini or OpenAI API key.</td><td>Compare split red/green word-level diffs beside the exact cited passage and confirm product, edition, and wording before exporting.</td></tr>
</table>

`console.png` and `citation.png` show the built-in verified sample study; the `Swarm` Overview capture (on the project site and in the extension repo) shows the `v0.63.0-r4` Swarm Overview preview with 4 semantic threads.

## Try it locally

1. Download either package and verify against [`SHA256SUMS`](SHA256SUMS):
   - **Chrome Web Store Pure (`v0.63.0`):** [`techdocs-research-harness-v0.63.0-cws.zip`](techdocs-research-harness-v0.63.0-cws.zip) — `53` files, `468,478` bytes, SHA-256 `b7ceb948be3b8bea1bce062b82eb7ac80f5ba08b29cfb081d8f5bd43989f3fb4`
   - **Firefox `140+` MV3 (`v0.63.0`):** [`techdocs-research-harness-v0.63.0-firefox.zip`](techdocs-research-harness-v0.63.0-firefox.zip) — `53` files, `468,558` bytes, SHA-256 `0407bd0f907848387e14ef5971a6945f952940b2857f02be9de610b5481e9763`
2. Unzip the Chrome package, open `chrome://extensions` in a test profile permitted by your organization, enable **Developer mode**, choose **Load unpacked**, and select the folder containing `manifest.json`.
3. Click the **Zebra TechDocs Assistant** toolbar icon to open the instant `popup.html` launcher — run a quick check right inside the popup, open the Chrome side panel, or click **↗ Full Tab** (or press `Alt+Shift+H`).
4. Open **Swarm** (`Overview | Board | Members | Graph`) to replay the recorded `v0.63.0-r4` autonomous Swarm run immediately with zero API key required.
5. Run **Quick Guide Check (No Key)** on **Ask & Audit** (paste text, check an open Zebra TechDocs tab, or test either built-in sample: `StageNow 5.4` or `DataWedge 15.0`) to execute all **8 zero-key checks** and copy a plain-English writer checklist.
6. Explore **Knowledge Map** and **Report & Replies** (resizable split panes, Theater maximize, density & `A−/A/A+` controls, search/facets/sort with **Undo**, split red/green word-level diffs, ready replies, and HTML/Markdown/CSV/Excel/JSON exports).
7. For a **new live analysis**, open **Settings** to connect your approved **Google Gemini** or **OpenAI** API key (plus optional independent Verifier Model key; stored in temporary browser memory only), click **Test Connection**, check the public-source confirmation box above the start button on **Ask & Audit**, and start your question, forum audit, or Swarm run.

[Chrome Web Store listing](https://chromewebstore.google.com/detail/techdocs-research-harness/fkjggallnfglobmgnmcjhhpbabpcdnbp): review is pending; store installation has not yet been independently confirmed. Independent student research — not official Zebra documentation. **`$0/mo` local browser storage** (no separate database or server required); live model usage, maintenance, and human review carry separate costs. Use public inputs only.
