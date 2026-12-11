# Better documentation. Faster answers.
Zebra Mobile Computing software | Decision brief | December 11, 2026

**Recommended first step:** Improve two recurring documentation patterns, then test whether existing documentation can answer new developer questions without rewriting it. The case register covers 54 public forum entries; 31 were editorial candidates, not confirmed defects.

## 01 · Make a common task easier to complete
**Finding:** A developer could send files to the device but could not work out how to send logs or configuration files back. The forum reply suggested download syntax but explicitly said upload had not been tested.

**Evidence:** In both StageNow 5.4 and 5.14, Target URI describes an upload destination but its input rule calls it the source. The written Examples section contains download examples; we did not identify a complete upload example there. The embedded video was not assessed. [Forum question and reply](https://developer.zebra.com/content/using-stagenow-filemgr-copytransfer-device-computer) · [5.4](https://techdocs.zebra.com/stagenow/5-4/csp/file/#target-uri) · [5.14](https://techdocs.zebra.com/stagenow/5-14/csp/file/#target-uri)

**Writer action:** Make the direction, prerequisites and full input format explicit for both directions. Ask engineering to validate one complete upload example. This task pattern is broader than the individual post.

## 02 · Make reference pages and examples agree
**Finding:** The Get Config result key differs between its return description (GET_CONFIG_RESULT) and receiving example (RESULT_GET_CONFIG) in five checked DataWedge editions. Get Active Profile 8.1 is a counterexample: its return-key name agrees with the receiving example.

**Writer action:** Compare return definitions with samples across related API pages and releases before publication; do not rename fields when they already agree. Confirm the correct key with engineering. [7.1](https://techdocs.zebra.com/datawedge/7-1/guide/api/getconfig/#returnvalues) · [7.2](https://techdocs.zebra.com/datawedge/7-2/guide/api/getconfig/#returnvalues) · [8.0](https://techdocs.zebra.com/datawedge/8-0/guide/api/getconfig/#returnvalues) · [11.3](https://techdocs.zebra.com/datawedge/11-3/guide/api/getconfig/#returnvalues) · [15.0](https://techdocs.zebra.com/datawedge/15-0/guide/api/getconfig/#returnvalues) · [Counterexample](https://techdocs.zebra.com/datawedge/8-1/guide/api/getactiveprofile/#returnvalues)

## 03 · Use existing documentation when it is sufficient
**Support action:** For each new public forum question, find the official guide for the installed version. Draft a cited answer when supported; request missing device or version facts when not. Do not propose an edit merely because a question was posted. For example, the [EHS 2.8 Link Removal guide](https://techdocs.zebra.com/ehs/2-8/guide/settings/#linkremoval) already describes removing a web link; confirm the installed version before recommending the procedure.

## Decision requested
Pilot these two writer checks and a 10–20-question support review. Measure correct cited answers, reviewer time, and unresolved questions separately. A browser workspace can store review evidence locally; model use, updates and human review still carry costs. No dedicated database is designed for the pilot; installation and live customer operation remain unverified.

**Method and limits:** We compared forum questions, versioned official guides and a counterexample. These are document observations, not device-tested fixes or measured ticket reductions. The forum does not establish the installed StageNow edition or that a documentation change would have prevented the post. Five versions of one API are not five independent defects. [Project report](https://zebra-techdocs-practicum.vercel.app/)
