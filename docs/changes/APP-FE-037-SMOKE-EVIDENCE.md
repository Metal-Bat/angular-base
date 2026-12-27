# APP-FE-037 — Named requester/reviewer smoke evidence

Date: 2026-11-09. Existing owner APP-FE-037; extend the current actual HTTP
journey and evidence auditor. The previous three repairs and their original
receipts remain intact. This closes the named-scenario reporting gap, not the
broader application/demo/reset/deployment acceptance scope.

## Problem and resulting behavior

The existing general smoke browser returned `status: passed` and native exit 0
without a named scenario ledger. The delivery evidence auditor correctly retained
NOT_VERIFIED. Its generic nonempty-array check could also accept a truncated
ledger when a requester/reviewer profile was declared. Preserve that failed
receipt; never add scenario names to an old report after execution.

The existing requester/reviewer browser script is extracted without changing its
business assertions or commands. It now records seven fixed checkpoints only
after the associated assertions finish: requester login/catalog; exact decimal
save; stable row duplication; submit/waiting timeline; reviewer claim/private
field policy; reviewer save/explicit approval; public-only browser storage.
Successful and failed result messages carry the completed prefix. The existing
browser timeout report receives the latest posted progress. A progress recording
failure fails the journey rather than inventing later completion.

The disposable harness declares `browser_profile: requester-reviewer/1` and the
browser report declares the matching `scenario_profile`. The runner rejects an
incomplete successful result before writing a failed report. The existing auditor
requires matching profile markers and the exact ordered seven-checkpoint ledger;
it rejects missing, partial, duplicate, reordered, unknown and diagnostic results.
The status report exposes the declared browser profile alongside its scope.
Unprofiled historical/foundation and observed live-notification formats retain
their existing validation. No existing evidence threshold is weakened.

## Ownership and files

- `server/requester-reviewer-browser-journey.mjs`: extracted existing real-service
  journey and post-assertion progress checkpoints.
- `server/requester-reviewer-scenarios.mjs`: the single bounded profile/checkpoint
  vocabulary shared by the journey, report writer and auditor. This is a tooling
  seam, not a product runtime or application-domain dependency.
- `server/browser-backend.spec.mjs`: reuse the existing progress/result/timeout
  lifecycle, report profile and require complete requester/reviewer evidence.
- `scripts/paired-smoke.py`: add the declared profile only for this journey;
  existing receipt, notification and foundation profiles remain separate.
- `scripts/delivery-evidence.mjs` and its tests: strict profile validation and
  profile projection; private source/contract/diagnostic checks remain intact.
- `server/requester-reviewer-browser-journey.spec.mjs` and `package.json`: add
  partial-failure/privacy regressions to the existing full diagnostics stage.

No application UI, public API, generated transport, dependency, lockfile, backend
source, schema, shared records, execution policy, approval or replay payload changes.
DB-002/D07 were reconciled before verification changes; they authorize no shared
reset/stamp or expanded warning exception. The existing guarded harness owns and
removes its disposable service state and temporary credentials.

## Verification and retained evidence

Evidence root: `artifacts/APP-FE-037-SMOKE-EVIDENCE/`. `intake.json` records the
starting commit and all previous working changes. `previous-check/` and
`previous-paired-smoke/` preserve the earlier successful gate and its incomplete
scenario report as historical evidence.

`red-auditor-native.log` reproduces the original auditor accepting a six-of-seven
ledger (one failed test, four passed). The preserved original auditor and new test
are in `red-fixture/`; this is a deterministic unit reproduction, not service
acceptance. `red-auditor-sandbox.log` is the initial blocked Node-worker attempt.
`green-focused-final.log` and the final diagnostics stage contain the actual final
results; missing-catalog, missing-draft and failed-progress cases retain only
completed names and exclude actor/credential values. Native nonzero failures and
zero skips remain visible.

`paired-first/` records the actual disposable PostgreSQL/cache/storage and Firefox
rehearsal: seven checkpoints, matching actual HTTP contract, unchanged sources,
no diagnostics, native exit 0. Its precise source is historical after subsequent
tooling/documentation edits. The final paired run must qualify the final source.

Final command:
`NX_NO_CLOUD=true DELIVERY_BACKEND_ROOT=/home/erfan/Project/python/fast-api-sample mise run check`.
It preserves every required check, browser case, warning ceiling and deadline.
`final-check/manifest.json` and its complete native logs govern local verification;
`paired-final/` governs the actual source pair. `completion.json` requires exit 0,
zero diagnostics, unchanged current source identity, all required stages and a
VERIFIED_SCOPED_PAIR audit with the exact seven named checkpoints. Missing,
partial, stale or failed evidence is incomplete. AST-only `graphify update .`
refreshes the knowledge graph; no semantic API extraction is requested.

## Remaining boundaries and rollback

APP-FE-037 parent status remains BLOCKED for its broader whole-application,
reset-twice, immutable hosted/deployed, manual and product-owner acceptance.
This report proves only the existing requester/reviewer smoke profile and its
honest evidence handling. It makes no worker/provider/live-vendor acceptance claim;
backend D07 exceptions remain separate from frontend zero-diagnostic checks.
Rollback the tooling/reporting change if needed; no data migration or environment
reset is needed. Historical receipts are never retroactively relabeled.
