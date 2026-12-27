# Three frontend recovery repairs — 2026-11-09

Existing owners: APP-FE-012, APP-FE-014 and APP-FE-023. This continuation repairs
three reproduced defects through existing services; it does not replace or close
the broader parent acceptance scopes.

## Resulting behavior

1. **APP-FE-012 — notification navigation:** a page response superseded by a later
   page selection cannot publish its rows, counts, revision or error state. The
   existing coalesced loader continues with the requested page, retaining actor
   fencing, live-event candidates and historical-alert suppression.
2. **APP-FE-014 — Calendar confirmation:** the existing busy guard covers input
   validation and reminder confirmation as well as dispatch. Repeated Save cannot
   open a second confirmation or dispatch a second intent. Cancellation releases
   the guard and retains input. An old account's approval cannot dispatch; existing
   uncertain-result retries retain their exact original payload/key/reference.
3. **APP-FE-023 — object mapping correction:** replacement rejects a projected
   destination absent from its pinned declaration, preserving the original graph
   instead of treating the value as a whole-object mapping. Existing valid typed
   replacements, canonical constants, ordinals and control edges remain covered.

## Files and compatibility

NotificationPreview and its spec, CalendarEditor and its spec, data-mappings and
object-field-mappings.spec implement the three repairs. The existing Calendar
Playwright detail journey additionally verifies disabled Save/fields during
confirmation and restored editing after cancellation. No public API, producer
manifest, dependency, schema, shared data, approval policy or operation replay
contract changes. No peer source edits or new task IDs.

## Reproduction and evidence

Evidence root: `artifacts/three-tasks-2026-11-09/`. Intake records the initial clean
frontend worktree and both commits. `red-native.log` records all three new
regressions failing on the original implementations (17 existing tests pass).
`green-final.log` records all 21 focused tests passing, including canceled and
old-account confirmation. `build.log` records the successful production build
under unchanged budgets. Initial sandbox Nx socket failures remain in the red
logs; they are setup failures, not executed regressions.

Commands use the installed pnpm/Nx toolchain. The focused test command is
`NX_NO_CLOUD=true pnpm nx test ng-architect --watch=false` with three explicit
`--include` arguments naming the notification-preview, calendar-editor and
object-field-mappings specs. The production build is
`NX_NO_CLOUD=true pnpm nx build ng-architect --output-style=static`.

Focused production-browser acceptance runs calendar-details and
object-field-mapping in Chromium and Firefox, using the repository's normal
`env -u NO_COLOR PLAYWRIGHT_BROWSERS_PATH=./node_modules/.cache/playwright` setup.
The first run passed six cases but emitted conflicting color-environment warnings;
its log is retained and is not zero-warning evidence. The clean rerun and report
must pass independently.

Actual HTTP acceptance uses the existing `scripts/paired-smoke.py` with the sibling
backend root: `--notifications`, `--foundations --foundation-task 014` and
`--foundations --foundation-task 021`. The harness snapshots the peer source and
creates/migrates/seeds/removes only its own disposable services. Its manifest and
browser report must show native exit 0, exact actual contract agreement, unchanged
functional source and no diagnostics; fixture browser results cannot replace it.

The complete final command is
`NX_NO_CLOUD=true DELIVERY_BACKEND_ROOT=/home/erfan/Project/python/fast-api-sample mise run check`.
Its complete native logs and unchanged source identities are archived under
`artifacts/three-tasks-2026-11-09/final-check/`. Graph refresh is AST-only
`graphify update .`. The final `completion.json` in the evidence root records
observed results, counts and remaining limits. A missing/partial/failing receipt
means verification remains incomplete. Historical check output is retained under
`previous-check/`; it is not evidence for this source.

## Scope boundaries and recovery

The broader parent statuses remain unchanged. These three repair scopes do not
establish full MAP recipient coverage, full master closure, hosted verification,
manual device/screen-reader acceptance, deployment, live providers or product-owner
signoff. Backend D07 exceptions remain separate; this frontend gate permits no new
warnings, skipped required checks or suppressed diagnostics. Revert the three
small owning changes together with their regressions if rollback is required;
there is no data migration or operational reset.
