# Better TechDocs: what Zebra can do next
Client decision brief | Enterprise Mobile Computing software | 8 December 2026

## Decision in 60 seconds
Start with documentation consistency, not a new platform. Fix the demonstrable contradictions in the current guides; add a small quality check before releasing new documentation; and pilot a read-only, cited answer draft for support staff. The customer does not need to install the prototype to use these findings.

**What we reviewed:** The current case register contains 54 Zebra developer-forum questions and 3 historical external references. The 54 public forum cases have 31 candidate editorial actions (3 priority and 28 other candidates), 14 provisional retain decisions, 8 cases requiring more facts and 1 draft-note correction. These are review decisions, not a measured defect rate, model accuracy, or evidence of prevented requests.

## 1. Improve the documents before developers ask
**Make the description, parameter table and example agree.** Three live pages rechecked on December 8 give concrete reasons.
- StageNow 5.14 File Manager: a developer wanted to upload a file from the device. The Target URI section describes the remote destination but the input rule calls it a source file. Correct the role of the field, and ask engineering to confirm accepted upload URI syntax and the file-name interaction. [Forum](https://developer.zebra.com/content/using-stagenow-filemgr-copytransfer-device-computer) · [Current guide](https://techdocs.zebra.com/stagenow/5-14/csp/file/#target-uri).
- DataWedge 15.0 Get Scanner Status: the return-value sentence describes the active Profile, while the rest of the section gives scanner states. Correct the copied sentence; do not change the valid scanner-state list. [Current guide](https://techdocs.zebra.com/datawedge/15-0/guide/api/getscannerstatus/#returnvalues).
- DataWedge 15.0 Get Config: the return-value key and sample receiver spell the result key differently. Ask engineering to verify the actual key, then align the prose and samples. [Current guide](https://techdocs.zebra.com/datawedge/15-0/guide/api/getconfig/).

**A practical writer check:** for every API or configuration page, compare the purpose, parameter meaning, names and types with the example. When they disagree, resolve the product behavior with engineering before publication. Then extend the check to related templates. This is a candidate preventive process supported by multiple document observations; its effect has not been measured. Three further checklist candidates from the team's register are: link required setup beside examples; state applicable versions and hardware; and show how developers verify successful operation. Validate these across independent case families before claiming recurring causes.

## 2. Answer questions from the documents already available
Do not change a page merely because somebody asked a question. The original EHS forum post asks how to remove a built-in web link; its installed EHS edition is not stated. The EHS 2.8 Link Removal section contains an explicit procedure. A draft reply can point to that section and ask the user to confirm the version before applying it. A concise example draft: “If you are using EHS 2.8, see Link Removal in Advanced Settings. It describes removing the selected link tag from the applications node of the configuration XML and redeploying the file. Which EHS edition is installed on your device?” [Forum](https://developer.zebra.com/thread/32937) · [Official guide](https://techdocs.zebra.com/ehs/2-8/guide/settings/#linkremoval).

If the documents are incomplete, disagree, or the reported version is missing, show the relevant passage and ask only for the fact needed to continue; do not guess or post automatically.

## 3. A small pilot and the decision requested
Writers: start with the StageNow wording and DataWedge copied return sentence. Engineering: decide the actual Get Config result key and validate any examples that depend on runtime behavior. Support: trial cited drafts with an existing authorized model or service; one reviewer checks each answer before use. Record the correct-answer, needs-clarification and incorrect-answer rates independently of documentation decisions.

Keep the tool optional. The current browser candidate is team-reported as submitted for store review; installation and usable customer workflows have not been established by this review. A local browser store may avoid a separate database for a pilot, but inference, updates, support and review still incur cost. Actual latency, cost and workload must be measured with Zebra's environment.

**Decision requested:** approve a limited writer review and a support pilot, not all 31 draft edits or a production roll-out.

## How we reached the decision
We reconciled the 54/3 case counts from the current project CSV, read the relevant opening posts and versioned official pages directly, and checked the specific text cited above. Related document issues are candidates for a template-level check; the reviewed forum inventory does not establish how frequently the same root cause occurs or why each person posted. No device test, customer acceptance, or support-volume reduction is claimed. Forum replies were visible on the live pages; they were not used as evidence for the answer drafts. A truly blind evaluation must isolate the first post and score against independently curated evidence.

[Existing case register and research portal](https://zebra-techdocs-practicum.vercel.app/#cases) · [Public archive](https://github.com/1235357/zebra-public-site-archive)
