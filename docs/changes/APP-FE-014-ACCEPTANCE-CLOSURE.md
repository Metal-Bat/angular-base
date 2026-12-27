# APP-FE-014 — Calendar functional acceptance closure

Date: 2026-11-09. Status: DONE. Verification: VERIFIED_INTEGRATED for the existing
functional Calendar task. This reconciles the original task with its current
implementation and observed evidence; no Calendar feature or parallel engine was
rebuilt. All earlier changes, IDs, receipts and failed attempts remain intact.

## Outcome and stale-blocker reconciliation

Users can manage permitted personal/team events and reminders in the existing
agenda/month/week views, navigate authorized workflow deadlines, preserve exact
civil dates/instants and recover deliberately from stale or uncertain commands.
The current-member-only group selector and actual workflow deadline lifecycle are
implemented and pass current real-service browser acceptance. Their earlier
absence statements in the task/change history are historical for those sources.

Before this closure the active task still said:

> Remaining blocker: membership-aware team selection has no suitable producer contract; the full workflow-derived deadline/source matrix is still unverified.

The current producer and consumer contradict that old availability statement.
No endpoint or lifecycle outcome was invented to close it. The old task body is
retained in `artifacts/APP-FE-014-CLOSURE/task-before.md`; earlier dated change
records remain unchanged. The completed implementation plan is removed from the
active backlog according to its existing completed-task convention.

## Frozen original scope and acceptance

Original goal: users see their events and workflow deadlines, manage permitted
events and open related work through an accessible Calendar. Original scope:
bounded agenda/month/week projections; typed timed/all-day/team/reminder editing;
linked read-only workflow due items; preferences/locales/keyboard/RTL; tests for
edits/cancellation, paging, overlaps, inaccessible targets and work navigation.
Gregorian canonical wire dates/instants and current supported display preferences
remain authoritative. This closure adds no recurrence, external sync, holidays,
new date dialect or calendar library.

| Original criterion                                              | Current implementation and actual evidence                                                                                                                                                                                                                                                                                                                                                                              | Evidence boundary                                                                                                                                                                        |
| --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Agenda/month/week agree on authorized data and range boundaries | Fresh Calendar profile verifies each view against the same actual timed event, dense/overlap reachability, foreign-source denial and actor cleanup. Date adapter and existing Calendar paging/unit/browser tests cover half-open windows, bounded paging, duplicate rows, partial results, cancellation and read revocation.                                                                                            | Actual service/browser view agreement and privacy; paging/truncation edge cases remain explicitly unit and fixture-browser proof, not a claimed live 2,100-event dataset.                |
| All-day and timed values round-trip without date shifts         | Fresh full foundations verifies UTC+04 create/edit/delete, civil dates and exclusive-end display, New York fold offset choice and gap rejection with retained input. Existing date/editor unit tests cover midnight/leap/microsecond/DST boundaries; dedicated Calendar verifies exact fractional timestamps after edits.                                                                                               | Real-service temporal journeys plus adapter/editor edge cases; no new Jalali conversion claim.                                                                                           |
| Obsolete reminders are absent                                   | Actual replacement cancels old reminders; source deletion atomically removes pending work; workflow task completion cancels its reminder; unchanged committed-response replay creates one event/reminder. Full foundations executes the actual clocked scheduler, outbox, Celery worker and persisted reminder notice.                                                                                                  | Real service/worker evidence, no fixture substituted for delivery.                                                                                                                       |
| Derived deadlines stay read-only and open authorized work       | Actual published workflow creates a pinned human task with a due instant. Calendar projects it under current authority, offers the real task link and reminder controls, offers no personal edit/delete, and removes it after completion.                                                                                                                                                                               | Actual published workflow/task/Calendar lifecycle.                                                                                                                                       |
| Accessibility, locale, RTL and recovery                         | Existing complete 448-case Chromium/Firefox suite includes Calendar keyboard/date/detail/group/paging/phone/RTL interactions; quality scopes record zero automated accessibility violations with existing incomplete/manual items retained. Actual Calendar switches Persian/English without losing authorized data and fences actor changes. Confirmation/reload/uncertain-command cases preserve drafts/current refs. | Automated functional accessibility and responsive evidence; physical device/screen-reader, human visual approval and broader product acceptance remain separate APP-FE-034/035/038 work. |

Implementation owners reused: `features/calendar` domain/date/index helpers,
CalendarPort/CalendarApi, bounded window loader, page/editor/group choice,
agenda/month/time grids, event details and work-reminder components; shared
preferences, current-reference commands and session boundary. Existing published
pins and operation-specific payload/key replay remain unchanged.

## Actual current verification

Evidence root: `artifacts/APP-FE-014-CLOSURE/`. `intake.json` records the exact
starting commit, preserved working changes and current full gate. Before any
maintained source was changed, the previous complete 16-stage `mise run check`
was verified against the exact current source identity, with zero diagnostics,
1,105 Angular tests and 448 browser cases without skips/flakes/unexpected results.
It is retained under `preclosure-check/`, not silently substituted for the final
post-documentation gate.

Two fresh guarded runs use the unchanged implemented source and real disposable
PostgreSQL/cache/storage/API/Firefox; full foundations also owns the real worker:

- `python3 scripts/paired-smoke.py --backend-root /home/erfan/Project/python/fast-api-sample --foundations`: 40 scenarios, including five Calendar/reminder temporal/worker scenarios.
- `python3 scripts/paired-smoke.py --backend-root /home/erfan/Project/python/fast-api-sample --foundations --foundation-task 014`: all eight Calendar membership, conflict, cancellation, replay, overlap, locale/privacy and workflow-deadline scenarios.

Both native exits are 0. Browser/service diagnostic arrays are empty, full actual
HTTP contract comparison matches, frontend/backend source identities are unchanged,
and the existing evidence auditor returns VERIFIED_SCOPED_PAIR for both current
profiles. `preclosure-acceptance.json` preserves these assertions and their exact
identities. No missing peer, mocked signal, forced success or required skip is
promoted to service acceptance. A failed sandbox metadata query was repeated with
local process access; it is recorded as setup failure, not acceptance.

The existing unit/browser checks remain required; no new implementation-mirroring
or redundant test was added for this evidence reconciliation. Current focused
Calendar tests are already included in the complete unit and Playwright suites.
No application/server/backend code, dependency, schema, seed definition, private
record or operation payload changed. Only the existing harness wrote its own
uniquely owned disposable service state; its resources and credentials were removed.

Final preflight retained a canceled check after `git diff --check` flagged two
new Markdown hard-break lines as trailing whitespace. The run was stopped before
editing; blank paragraphs preserve the same status fields without trailing spaces.
The canceled manifest/log and reason remain under `cancelled-formatting-check/`
and `formatting-cancellation.json`. No test, warning ceiling or deadline changed.

## Final gate and status authority

The canonical APP backlog now records DONE / VERIFIED_INTEGRATED based on the
source-matched complete preclosure gate and both current service profiles.
Final post-documentation qualification additionally requires the unchanged-source
command below; a missing/failed final receipt is not strict final verification:

`NX_NO_CLOUD=true DELIVERY_BACKEND_ROOT=/home/erfan/Project/python/fast-api-sample mise run check`.

The complete manifest/logs are archived under `final-check/`, with native exits,
zero diagnostic counts, all required stages, browser totals and current source
identity compared in `completion.json`. `delivery-status.json` must show 14/38
main tasks DONE, 24 remaining, and a current VERIFIED_LOCAL full gate. The two
Calendar profiles retain their real-service evidence independently of that gate.
Graph refresh is AST-only; no semantic/LLM API extraction is requested.

## Separate remaining ownership and handoff

No APP-FE-012/016–038, assistant or consistency parent is closed by this task.
Calendar's original functional acceptance is distinct from the full visual master,
manual assistive technology/physical devices, agreed hardware/performance budgets,
hosted immutable-pair jobs, deployment and product-owner acceptance. Those remain
with APP-FE-034/035/037/038 and their existing owners; no substitute human signoff
is inferred. Backend D07 stays VERIFIED_WITH_EXCEPTION for its two exact approved
SDK filters; it is never relabeled strict exception-free or full demo readiness.
Frontend checks and actual service/browser diagnostics have no new exception.

The existing peer contract is unchanged. This is the consumer acceptance handoff:
current membership selection and workflow deadline/reminder lifecycle are verified;
no new producer endpoint/schema/migration or shared data operation is requested.
The older peer handoff's missing-selector statement is explicitly superseded by
this dated source-qualified result, with its historical text retained.
