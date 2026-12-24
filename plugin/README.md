# Zebra TechDocs Assistant (`v0.62.0`)

Run a **native 1:1 Google Swarm 4-tab studio (`Overview | Board | Members | Graph`)**, replay a **recorded real 10-case Zebra Swarm benchmark** with zero AI key required, explore a built-in **6-Case Verified Sample Study**, launch instant checks from the lightweight `popup.html` toolbar popup, run **8 deterministic zero-key writer checks**, customize resizable split panes / Theater view / density & `A−/A/A+` sizing, and compare side-by-side red/green word-level diffs from version-specific public documentation.

[Read the research report online](https://1235357.github.io/zebra-public-site-archive/) · [Project evidence and report source](https://github.com/1235357/zebra-public-site-archive)

[Extension guide on the project site](https://1235357.github.io/zebra-public-site-archive/extension.html)

## What is new in `v0.62.0`

- **Native 1:1 Google Swarm 4-Tab Studio (`Overview | Board | Members | Graph`):** Adds a 5th primary **Swarm** tab backed by an append-only `#seq` shared board (7 IndexedDB stores, role-based channel visibility, steering composer, and sanitized 4-file bundle export/import), 4 native Swarm tools (`swarm`, `post_message`, `read_board`, `swarm_wait`) with JSON-action fallback, and a deterministic `@monitor` watchdog.
- **Recorded Real 10-Case Swarm Replay (no API key needed):** Inspect every post, member state transition, and `@mention` edge from a redacted real 10-case benchmark run using the built-in replay scrubber (`Prev / Play / Next / Slider / Live`), alongside the built-in **6-Case Verified Sample Study**.
- **Instant `popup.html` launcher & 8 zero-key checks:** Click the toolbar icon to run **8 deterministic writer checks** locally on the active Zebra TechDocs guide (no AI key needed), or jump straight into the side panel or a full browser tab.
- **Interactive workbench & split word-level diffs:** Resizable split panes, Theater maximize view, display density and `A−/A/A+` reading size controls, search/facets/sort with reviewer **Undo**, and equal-height **What TechDocs Says Today** (red strikethrough) vs **Suggested Clearer Wording** (green highlight) split word-level diffs.

<img src="../docs/figures/extension-review-flow.svg" width="840" alt="Provide a public question, inspect exact passages, then export or hold the draft">

## Honest recorded 10-case benchmark summary (`v0.62.0-r3`)

From a redacted live run over **10 real Zebra developer questions** (`14/14` official TechDocs pages fetched live; single local open-weights model with fresh-context isolated `@verifier`):

| Metric | Recorded Result |
| --- | --- |
| Wall time / runtime | `250.71s` (`250,251 ms`) |
| Tokens (`prompt / completion`) | `281,068` (`270,388 / 10,680`) |
| LLM calls / native tool calls | `63` / `41` (`0` JSON-fallback) |
| Decisions (`DOC_REVIEW_CANDIDATE` w/ draft / `NO_CHANGE` / `UNRESOLVED`) | **`6` (`6` verified drafts) / `0` / `4`** *(all `INSUFFICIENT` vs `INSUFFICIENT`)* |
| Analyst & verifier `schemaValid` | **`10/10`** & **`10/10`** |
| Errors / rejected citations / raw JSON leaks / `@monitor` stalls | **`0` / `0` / `0` / `0`** |
| Cross-case patterns (`established >= 2`) | `4` (`1`: `TASK_PATH_FINDABILITY`, 3 cases across DataWedge & StageNow) |

**Limitations:** This replay used a single local open-weights model (same-model fresh-context `@verifier`, not a cross-model check). `NO_CHANGE_CANDIDATE` dropped to `0` (`negativeControlCount: 0`), `humanFindApply` differed between roles on 3 cases, and no fix has been device-tested.

## What you can do

<table>
<tr><th scope="col">Ask, check &amp; explore</th><th scope="col">Inspect verbatim evidence</th></tr>
<tr><td><img src="screenshots/console.png" alt="Zebra TechDocs Assistant v0.62.0 Ask &amp; Audit workspace with consent above submit, Quick Guide Check, split-pane guide line, and mini 3D Knowledge Map"></td><td><img src="screenshots/citation.png" alt="Source quote inspector modal highlighting verbatim StageNow 5.4 official documentation text with split red/green word-level diff"></td></tr>
<tr><td>Explore the 6-case sample study, replay the recorded 10-case Swarm run, run 8 instant no-key guide checks, orbit the 3D Knowledge Map, or connect your own Google Gemini or OpenAI API key.</td><td>Compare split red/green word-level diffs beside the exact cited passage and confirm product, edition, and wording before exporting.</td></tr>
</table>

`console.png` and `citation.png` show the built-in verified sample study; the `Swarm` Overview capture (on the project site and in the extension repo) shows the redacted recorded 10-case benchmark replay.

## Try it locally

1. [Download the `v0.62.0` package](techdocs-research-harness-v0.62.0-cws.zip) (`53` files, SHA-256 `9498d5015b503a1f2ab6344d1ba0ac4b0b9efd96b1ad2b0aee78bb5a3548c154`). Unzip it, open `chrome://extensions` in a test profile permitted by your organization, enable **Developer mode**, choose **Load unpacked**, and select the folder containing `manifest.json`.
2. Click the **Zebra TechDocs Assistant** toolbar icon to open the instant `popup.html` launcher — run a quick check right inside the popup, open the Chrome side panel, or click **↗ Full Tab** (or press `Alt+Shift+H`).
3. Open **Swarm** (`Overview | Board | Members | Graph`) to replay the recorded real 10-case Swarm run immediately with zero API key required.
4. Run **Quick Guide Check (No Key)** on **Ask & Audit** (paste text, check an open Zebra TechDocs tab, or test either built-in sample: `StageNow 5.4` or `DataWedge 15.0`) to execute all **8 zero-key checks** and copy a plain-English writer checklist.
5. Explore **Knowledge Map** and **Report & Replies** (resizable split panes, Theater maximize, density & `A−/A/A+` controls, search/facets/sort with **Undo**, split red/green word-level diffs, ready replies, and HTML/Markdown/CSV/Excel/JSON exports).
6. For a **new live analysis**, open **Settings** to connect your approved **Google Gemini** or **OpenAI** API key (stored in temporary browser memory only), click **Test Connection**, check the public-source confirmation box above the start button on **Ask & Audit**, and start your question, forum audit, or Swarm run.

[Chrome Web Store listing](https://chromewebstore.google.com/detail/techdocs-research-harness/fkjggallnfglobmgnmcjhhpbabpcdnbp): review is pending; store installation has not yet been independently confirmed. Independent student research — not official Zebra documentation. **`$0/mo` local browser storage** (no separate database or server required); live model usage, maintenance, and human review carry separate costs. Use public inputs only.
