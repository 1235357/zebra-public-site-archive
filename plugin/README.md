# Zebra TechDocs Assistant (`v1.1.0`)

Optional local browser extension for reviewing public Zebra TechDocs pages in Chrome or Firefox. No server, no database, and no API key are required for the **10 local documentation checks**.

- **Flagship Engineering Report (canonical):** [Open interactive report](https://zebra-techdocs-practicum.vercel.app/)
- **Setup page & live-test notes:** [Open assistant guide](https://1235357.github.io/zebra-public-site-archive/extension.html)
- **2-Page Executive Brief (PDF):** [`../docs/Zebra_Executive_Brief_2p.pdf`](../docs/Zebra_Executive_Brief_2p.pdf)
- **Extension source repository:** [github.com/1235357/zebra-techdocs-research-harness](https://github.com/1235357/zebra-techdocs-research-harness)

## What the 10 local checks catch (zero AI key)

1. Raw and escaped `<<<<<<< HEAD` merge-conflict markers (rendered body and inline scripts).
2. Broken internal `#anchor` links (such as `#example` missing `#examplecode`).
3. Missing `sendOrderedBroadcast()` guidance on Android 14+ DataWedge `sendBroadcast()` samples.
4. Return-type and return-key drift (`string array` vs. `ArrayList<Bundle>`, mismatched result keys).
5. Version and edition mismatches across release-specific instructions.
6. Rolling `/latest/` link exposure.
7. Unclear transfer direction for file-upload vs. download parameters.
8. Copy-pasted return descriptions borrowed from neighboring API pages.
9. Retired or redirected archive links.
10. Missing completion verification step after issuing a command.

## Live-tested results and honest limits (Dec 27, 2026)

- **Zero-key Quick Guide Check:** Tested on 10 live `techdocs.zebra.com` pages (< 431 ms each on pages up to 300 KB). Flagged real defects on StageNow, DataWedge, Xamarin, and EHS pages with zero false positives on clean DataWedge reference pages (`getactiveprofile`, `setconfig`, `switchtoprofile`, `softscantrigger`).
- **Live portal audit:** 14 public portals (180+ pages, 5,361+ merge-conflict markers), 103 pages with broken inline scripts, 0/39 DataWedge 15.0 `sendBroadcast` samples mentioning `sendOrderedBroadcast`, and 16/41 API pages carrying a broken `#example` link.
- **Forum access limit:** Automated requests to `developer.zebra.com` returned HTTP `403` access denied (no bypass attempted). Live forum threads require interactive browsing or captured public snapshots.
- **Optional multi-agent AI runs:** Verified end-to-end on real public snapshots and live TechDocs (89 live calls, 859k tokens over 6+ minutes for a partial 6-case run). Multi-agent runs remain slower and token-heavy, so use **Quick Guide Check (No Key)** for everyday review.

## Release packages (`v1.1.0`)

Finalized `v1.1.0` Chrome and Firefox packages (`61` files each, `200/200` Node harness unit tests passing) and LF `SHA256SUMS`:

- **Chrome package (`v1.1.0`):** [`techdocs-research-harness-v1.1.0-cws.zip`](techdocs-research-harness-v1.1.0-cws.zip) (`918,718` B, SHA-256 `46a0c984e25525ede9fe933bf33a63536d917153eaff4dbef8db76138af734f2`)
- **Firefox 140+ package (`v1.1.0`):** [`techdocs-research-harness-v1.1.0-firefox.zip`](techdocs-research-harness-v1.1.0-firefox.zip) (`918,803` B, SHA-256 `d1df0d526ed3213245ca8835f452f8e720280cdd1fff05180bf005b3ab603caa`)
- **Checksums (`SHA256SUMS`):** [`SHA256SUMS`](SHA256SUMS) (LF manifest; mirrored on [GitHub Release `v1.1.0`](https://github.com/1235357/zebra-techdocs-research-harness/releases/tag/v1.1.0))

## Offline install steps

### Chrome

1. Download and unzip [`techdocs-research-harness-v1.1.0-cws.zip`](techdocs-research-harness-v1.1.0-cws.zip) (`918,718` B).
2. Open `chrome://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select the folder containing `manifest.json`.
4. Click the **Zebra TechDocs Assistant** toolbar icon and open **Ask & Audit -> Quick Guide Check**.

### Firefox 140+

1. Download [`techdocs-research-harness-v1.1.0-firefox.zip`](techdocs-research-harness-v1.1.0-firefox.zip) (`918,803` B).
2. Open `about:debugging` and select **This Firefox**.
3. Click **Load Temporary Add-on** and choose the downloaded package archive.
4. Firefox removes temporary add-ons on restart.

## Privacy boundary

The extension requests no host permissions at install time and keeps workspace data in your local browser profile. Optional live model calls run only after you provide an approved provider key and confirm public-source input. Independent technical documentation review — not official Zebra documentation.
