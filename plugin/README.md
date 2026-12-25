# Zebra TechDocs Assistant (`v1.0.0`)

Styled in **unboxed `Sunlit Paper 2.0` / `Forest Ink` / `Midnight Ink`** with 3 self-hosted offline variable fonts, explore a **true 1:1 Swarm workbench (`Overview | Board | Members | Graph`)** featuring a **Parallel Gantt Execution Timeline**, **Channel Manager**, **Worker & Team Controls**, **Checkpoint Fork (`Fork from #N`)**, **Narrator Brief (`view.json`)**, and live **`Knowledge Universe`**. Replay the **recorded 20-case `v1.0.0` 5-wave autonomous audit** (`20` admitted, `0` skipped, `3` independent cross-case patterns + `2` shared-template groups) with zero AI key required, try the built-in **6-Case Verified Sample Study**, launch instant checks from `popup.html`, run **8 deterministic zero-key writer checks**, and export a consolidated Markdown patch bundle, **14-column CSV/Excel**, **5-file Swarm bundle**, or a **real 2-page Letter PDF executive brief**.

[Read the research report online](https://1235357.github.io/zebra-public-site-archive/) · [Project evidence and report source](https://github.com/1235357/zebra-public-site-archive)

[Extension guide on the project site](https://1235357.github.io/zebra-public-site-archive/extension.html)

## What is new in `v1.0.0`

- **True 1:1 Swarm Parity & Team Controls:** Added a pure CSP-safe SVG **Parallel Gantt Execution Timeline** (`696` spans, `24` lanes, `4,815.0s` wall time, slowest bottleneck highlighted), collapsible **`Channels`** drawer (`#main`, `#intake`, `#docs`, blind-protected `#cases`/`#verify`, `#synthesize`, `#patterns`, `#review`), inline **Rename Swarm**, **Add Worker / Pool** (blocking bulk verifier spawns), **Switch Team Model**, `added_by` Helper Tree indentation, always-accessible **Show Watchdog (`@monitor`)** toggle, **Checkpoint Fork (`Fork from #N`)** with `MAX_FORK_TURNS = 24`, optional `Screenshot:` provenance hook, and generic `dispatchRing` mode.
- **Canonical 5-File Export Bundle + `view.json` Narrator Brief:** Emits `view.json` (`schema: "zebra-swarm-view-v1"`) alongside `swarm.json`, `board.jsonl`, `members.json`, and `plan.json` (backward-compatible with legacy 4-file imports) and renders the compact **Narrator Brief** card on `Swarm -> Overview`.
- **Ledger Hardening & Safe Local Batching:** Scrubbed residual protocol tokens in **Simple View** (leaving **Developer Log** raw), verified runtime availability and `res?.ok` before showing Pause/Resume/Cancel success feedback, enforced a `2 MB` byte cap on local `.csv`/`.txt` public Zebra URL uploads (up to `100` cases in waves), fixed **Save Edit** / **Revert to AI Draft** across Markdown/CSV/XLSX/PDF exports, and used `"alarms"` permission only (`0` `"notifications"`).
- **103s Narrated Walkthrough Video & Live Dec 25 Flagship Portal:** Watch [`zebra-extension-v1.0.0-demo.mp4`](https://1235357.github.io/zebra-public-site-archive/extension/zebra-extension-v1.0.0-demo.mp4) (`2,983,800` bytes, `103.04s`, 1280x720 H.264/AAC, synthesized English voiceover + captions) and explore the paired [Flagship 225-URL Sunlit Paper 2.0 Report Portal](https://zebra-techdocs-practicum.vercel.app/) (`79` unique `techdocs.zebra.com` pages re-checked live on Dec 25, 2026; `9/9` findings confirmed still broken live).
- **Exact-`61` Deterministic Store Packaging & Verified Tests:** Chrome Web Store Pure (`898,903` B) and Firefox `140+` MV3 (`898,986` B) packages ship byte-identical offline assets with zero forbidden dev tokens. Verified by **`185/185` Node harness unit tests**, **`check_version_parity.py --expected 1.0.0`**, and independent Goldfish acceptance (`visual_verdict: no_blockers`, `code_verdict: PASS`).

<img src="../docs/figures/extension-review-flow.svg" width="840" alt="Provide a public question, inspect exact passages, then export or hold">

## Honest recorded Swarm benchmark summary (`v1.0.0` 5-wave trace, run `507a69d5`)

From a redacted live autonomous audit across 5 waves on a single-model local open-weights endpoint (`nvidia/Qwen3.8-Flash-Next-FP4-Local`, no dev tokens or private transcripts):

| Metric | Recorded Result |
| --- | --- |
| Public cases queued / admitted | **`20` queued: `20` admitted, `0` skipped** (`12` offline forum archive threads + `8` Direct TechDocs Audits) |
| Members / blind verifier shards | **`28` total** in `members.json` (`1` coordinator + `20` workers + `2` blind verifier shards `verifier-1..2` + `1` writer + `4` automated checks `scout`/`docs`/`patterns`/`monitor`; UI defaults to `27` with watchdog hidden) |
| Tasks / semantic threads | **`52` of `56` done** (`4` unresolved from 2 timed-out cases) across `4` threads (`Intake & Linting` 8/8, `Case Audits` 18/20, `Blind Verification` 18/20, `Synthesis & Drafts` 8/8) |
| Board posts / channels | **`320`** across `7` channels (`#main` 150, `#intake` 5, `#docs` 13, `#cases` 24, `#verify` 40, `#review` 83, `#patterns` 5) |
| Outcomes (`20` evaluated) | **`10` suggested doc fixes / `5` already clear (`NO_CHANGE` controls) / `3` needing device details / `2` timed out (`TIMED_OUT_RETRY`)** |
| Recurring patterns | **`3` independent cross-case patterns** (`Copy-Pasted Return Description Mismatch`: 2/2 drafted; `Parameter / Extra Type Declaration Mismatch`: 2/2 drafted; `Version / Edition Applicability Mismatch`: 1/2 drafted) + **`2` shared-template groups** (`Action / Symbol Name Mismatch`: 2/2 drafted; `Upload / Download Field Directionality Conflict`: 2/2 drafted) |
| Writer drafts | **`9` clean verified drafts, `0` held** |
| Timeline / tokens / calls | `executionSpans: 696` · `24` lanes · `4,815.0s` wall time · `7,493,652` tokens · `coordinatorLlmCalls: 194` · `liveSnapshotsCaptured: 20` · `0` HTTP errors |
| Cross-model status | **`isCrossModel: false`** (single-model local open-weights endpoint) |

**Limitations:** `isCrossModel: false` — this replay used a single-model local open-weights endpoint (not yet a cross-model verification run). Two worker checks ended honestly as `TIMED_OUT_RETRY` (`F-cc5fb3b6b44f`, `F-ebbdfb4fe37e`); `ADHOC-DW15-SOFTSCAN` was honestly reclassified to `NO_CHANGE` after quarantining sibling bleed from `getprofileslist/#returnvalues`; and **`0/20` proposed edits have been device-tested**.

## What you can do

<table>
<tr><th scope="col">Ask, check &amp; explore</th><th scope="col">Inspect channels &amp; blind guardrails</th></tr>
<tr><td><img src="screenshots/console.png" alt="Zebra TechDocs Assistant v1.0.0 Ask and Audit workspace in unboxed Sunlit Paper 2.0 theme with Display popover, Quick Guide Check, and local CSV or TXT upload"></td><td><img src="screenshots/citation.png" alt="Zebra TechDocs Assistant v1.0.0 Swarm Board Channels drawer showing blind-protected #cases and #verify channels alongside #main, #intake, #docs, #synthesize, #patterns, and #review"></td></tr>
<tr><td>Explore the 6-case sample study, replay the recorded <code>v1.0.0</code> 20-case Swarm audit, run 8 instant no-key guide checks, orbit the 3D Knowledge Map, or connect your own Google Gemini or OpenAI API key.</td><td>Manage channels, topics, and subscriptions directly inside <code>Swarm -&gt; Board</code> while keeping <code>#cases</code> and <code>#verify</code> blind-protected.</td></tr>
</table>

## Try it locally

1. Download either package and verify against [`SHA256SUMS`](SHA256SUMS):
   - **Chrome Web Store Pure (`v1.0.0`):** [`techdocs-research-harness-v1.0.0-cws.zip`](techdocs-research-harness-v1.0.0-cws.zip) — `61` files, `898,903` bytes, SHA-256 `a7fd59045f59bc2697327458ecce87b2fd4c53a64a17e219daaa7f8594080e90`
   - **Firefox `140+` MV3 (`v1.0.0`):** [`techdocs-research-harness-v1.0.0-firefox.zip`](techdocs-research-harness-v1.0.0-firefox.zip) — `61` files, `898,986` bytes, SHA-256 `378543156a42117707eb574ea3a284bb4809856fd4dbeb0cc8609ec8cc4bb4e7`
2. Unzip the Chrome package, open `chrome://extensions` in a test profile permitted by your organization, enable **Developer mode**, choose **Load unpacked**, and select the folder containing `manifest.json`.
3. Click the **Zebra TechDocs Assistant** toolbar icon to open the calm status-hero `popup.html` launcher — run a quick check right inside the popup, open the Chrome side panel, or click **Full Tab** (or press `Alt+Shift+H`).
4. Open **Swarm** (`Overview | Board | Members | Graph`) to replay the recorded `v1.0.0` 20-case autonomous audit immediately with zero API key required — inspect the Gantt execution timeline, Narrator Brief, Channels drawer, or **Fork from #N**.
5. Run **Quick Guide Check (No Key)** on **Ask & Audit** (paste text, check an open Zebra TechDocs tab, or test either built-in sample: `StageNow 5.4` or `DataWedge 15.0`) to execute all **8 zero-key checks** and copy a plain-English writer checklist.
6. Explore **Knowledge Map** and **Report & Replies** (unboxed `Display` popover, `Filters` drawer, density & `A-/A/A+` controls, Collapse/Maximize, Reset Layout, search/sort with **Undo**, split red/green word-level diffs, ready replies, consolidated Markdown patch bundle, **14-column CSV/Excel**, and **real 2-page PDF executive brief**).
7. For a **new live analysis**, open **Settings** to connect your approved **Google Gemini** or **OpenAI** API key (stored in temporary browser memory only), click **Run Connection Check**, check the public-source confirmation box above the start button on **Ask & Audit**, and start your question, forum audit, or Swarm run.

[Chrome Web Store listing](https://chromewebstore.google.com/detail/techdocs-research-harness/fkjggallnfglobmgnmcjhhpbabpcdnbp): review is pending; store installation has not yet been independently confirmed. Independent student research — not official Zebra documentation. **`$0/mo` local browser storage** (no separate database or server required); live model usage, maintenance, and human review carry separate costs. Use public inputs only.
