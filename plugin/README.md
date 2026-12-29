# Zebra TechDocs Assistant · v1.2.2 offline packages

**These packages match the released [`docs/extension/`](../docs/extension/) ZIPs and [release checksums](../docs/extension/SHA256SUMS) byte-for-byte.**

Optional local browser extension for reviewing public Zebra TechDocs pages in Chrome or Firefox. No server, no database, and no API key are required for the **zero-key-first 10-rule local linter**. Optional multi-agent reviews run in a **1:1 Google Native `/swarm` UI** with an interactive **Mention Replay Graph** and explicit human sign-off.

- **Flagship Engineering Report (canonical):** [Open interactive report](https://zebra-techdocs-practicum.vercel.app/)
- **Setup page & live-test notes:** [Open assistant guide](https://1235357.github.io/zebra-public-site-archive/extension.html)
- [Chrome Web Store · v1.2.0 Published · v1.2.1 in review](https://chromewebstore.google.com/detail/techdocs-research-harness/fkjggallnfglobmgnmcjhhpbabpcdnbp)
- [Updated two-page brief (PDF)](../docs/Zebra_Executive_Brief_2p.pdf)
- **Extension source repository:** [github.com/1235357/zebra-techdocs-research-harness](https://github.com/1235357/zebra-techdocs-research-harness)

## What is new in `v1.2.2`

- **Zero-key-first 10-rule local linter:** Runs locally in under half a second on live `techdocs.zebra.com` pages or pasted excerpts — no server, no API key.
- **1:1 Google Native `/swarm` UI:** Sunlit Paper 2.0 + Midnight Ink multi-agent board separating scout, retrieval, blind citation verifier, and draft writer lanes.
- **Interactive Mention Replay Graph:** Trace every `@mention` handoff, verification receipt, and cited TechDocs URL step by step before approving any suggested documentation edit.

## Earlier review examples

1. Raw and escaped `<<<<<<< HEAD` merge-conflict markers (rendered body, `<head>`, tables, and inline `var mxJSON` scripts).
2. Broken internal `#anchor` links (such as `#example` missing `#examplecode` across 16/41 DataWedge 15.0 APIs, plus Enterprise Browser and EMDK anchors).
3. Missing `sendOrderedBroadcast()` guidance on Android 14+ DataWedge `sendBroadcast()` samples (separate advisory).
4. Return-type, key-name, and JS object casing drift (`string array` vs. `ArrayList<Bundle>`, mismatched result keys).
5. Version and edition mismatches across release-specific instructions.
6. Rolling `/latest/` link exposure.
7. Unclear transfer direction for file-upload vs. download parameters.
8. Copy-pasted return descriptions borrowed from neighboring API pages.
9. Retired, 404, or redirected archive links (e.g., stale `/datawedge/5-6/` and EMDK `/7-3/` links).
10. Missing completion verification step after issuing a command.

## Completed live audit & honest limits (Dec 27, 2026)

- **Zero-key Quick Guide Check & test suite:** **`226/226`** Browser Harness unit tests + **`120/120`** Portal JS tests PASS. Tested live on `10` `techdocs.zebra.com` pages (< 431 ms each on pages up to 300 KB), flagging real defects on StageNow, DataWedge, Xamarin, and Enterprise Home Screen (EHS) pages with zero false positives on clean DataWedge reference pages (`getactiveprofile`, `setconfig`, `switchtoprofile`, `softscantrigger`).
- **Completed live portal audit:** **`14` complete infected portals** (**`180` unique `/latest/` + root pages**, **`5,361` raw merge-conflict markers**, **`103` `var mxJSON` JS crashes**, **`13` `<head>` conflicts**, **`dcs/rfid` complete `3` pages / `13` markers**), **`70` Enterprise Browser `re2x` JS casing mismatches**, **`41` DataWedge 15.0 APIs (`0/39` `sendOrderedBroadcast`, `16/41` `#example`)**, **`104` unique live 404s**, and **`599` Mobile Computing Software threads reconciled / `682` screened**.
- **Forum access limit:** Automated requests to `developer.zebra.com` returned HTTP `403` access denied (no bypass attempted). Live forum threads require interactive browsing or captured public snapshots.
- **Optional multi-agent AI runs:** The `v1.2.2` deterministic-hybrid Swarm runtime executes `@scout`, `@docs` (10 rules), and `@patterns` locally in JS (`0` LLM calls), completing verified live Single-Q audits in **`47 s / 6 calls`** (`20.2k` tokens, `1` verified diff) and 3-case batches in **`112 s / 11 calls`** (`46.8k` tokens, `3/3` adjudicated). For instant everyday review, start with **Quick Guide Check (No Key)**.

## Release packages (`v1.2.2`)

- **Verified deterministic `v1.2.2` offline packages (`61` files each · `226/226` unit tests PASS):**
  - Chrome package (`v1.2.2`): [`techdocs-research-harness-v1.2.2-cws.zip`](techdocs-research-harness-v1.2.2-cws.zip) (`964,355` B, SHA-256 `be1f703ea6b24c140fc8d23a9c59a58b6691a7fef86a6876970b1e80e0cd6cc6`)
  - Firefox 140+ package (`v1.2.2`): [`techdocs-research-harness-v1.2.2-firefox.zip`](techdocs-research-harness-v1.2.2-firefox.zip) (`964,438` B, SHA-256 `4a462b97c3d502a5a53c1ac12839d14ca6aa9450194dbd1490217426b8c19529`)
- [Package checksums](SHA256SUMS) · [Current GitHub Release `v1.2.2`](https://github.com/1235357/zebra-techdocs-research-harness/releases/tag/v1.2.2)

## Offline installation

### Chrome & Chromium

1. Download and unzip the `v1.2.2` Chrome package ([`techdocs-research-harness-v1.2.2-cws.zip`](techdocs-research-harness-v1.2.2-cws.zip), `964,355` B).
2. Open `chrome://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select the folder containing `manifest.json`.
4. Click the **Zebra TechDocs Assistant** toolbar icon and open **Ask & Audit -> Quick Guide Check (No Key)**.

### Firefox 140+

1. Download the `v1.2.2` Firefox package ([`techdocs-research-harness-v1.2.2-firefox.zip`](techdocs-research-harness-v1.2.2-firefox.zip), `964,438` B).
2. Open `about:debugging` and select **This Firefox**.
3. Click **Load Temporary Add-on** and choose the downloaded package archive.
4. Firefox removes temporary add-ons on restart.

## Privacy boundary

The extension requests no host permissions at install time and keeps workspace data in your local browser profile. The `alarms` permission acts solely as a local Manifest V3 service-worker watchdog during active multi-agent runs (zero notifications, zero background network calls). Optional live model calls run only after you provide an approved provider key and confirm public-source input. Independent technical documentation review — not official Zebra documentation.
