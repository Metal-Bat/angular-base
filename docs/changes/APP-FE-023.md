# APP-FE-023 — Typed scalar data mappings

Date: 2026-10-08. Status: BLOCKED. Verification: IMPLEMENTED (available frontend slice).

## Reuse and resulting behavior

023.1 adds typed scalar target selection, canonical constants and authorized completion sources. Sources are intersected with draft dominators; executable paths use JSON pointers and projected source schemas. 023.2 provides explicit mapping removal including constants, with unchanged control edges. 023.3 verifies round-trip locally with meaningful codec/source/preservation tests and the disposable browser fixture.

Changed/reused: studio/domain/node-inspector, node-inspectors.json, node-models, graph-controls and subprocess-pin with specs; node-inspector/node-details/studio-choice/graph-connections/subprocess-pin presentation components; workflow-editor-pane/workflow-board/state/interactions; authoring translations and shared field labels; scripts/generate-node-inspectors.mjs and delivery UI gate; server/workflow-canvas-fixture.mjs. See the coverage matrix for the per-handler and task boundaries.

## Verification and compatibility

Focused checks: `npm run test:ci` (438 tests in 80 files before the final gate), `npm run lint`, `npm run api:check`, `npm run delivery:check`, production `npm run build` and `npm run test:browser-canvas`. These check frontend code and isolated fixtures, not real backend acceptance. Final local evidence is exclusively the subsequent complete `mise run check`, its twelve command logs, `artifacts/check/manifest.json` and serialized browser reports: exit zero, zero diagnostics and identical start/end source hashes are required. Incomplete axe items remain manual-review evidence, not manual accessibility acceptance.

Intermediate failures under `/tmp/steps25-*.log` include component/template size limits, formatter warnings, readonly JSON typing, schema-label typing, extracted-model shadowing and missing translation keys. They were corrected through normal extraction, typing, localization and formatting, without suppression, weakened thresholds or skipped assertions. The existing initial bundle warning budget remains 500 kB.

C03/C11 use existing StudioPort/catalog/selectors/completion/current-reference workspace persistence. HumanTaskContract/GraphFlow use the exact frozen APP-BE-001 OpenAPI; new handler schemas use the producer-hashed public C11 artifact. The generated transport remains 314 operations / 425 schemas with source hash 24609294ec8e087f84f2ab0b302b6abf8e0bd9e57d85366721400bba3f90ca7f. The new deterministic generator checks those small owned projections. No proposed endpoint is invented and no unverified peer API is regenerated.

No dependencies, migrations, seeds, shared/backend data, credentials, paid calls, commits or deployment changed. The peer was read only. Graph refresh is AST-only `graphify update .`. Scope and producer statuses are recorded in docs/delivery/NODE-INSPECTOR-COVERAGE.md. IMPLEMENTED describes the available slice; parent completion still requires all actual acceptance, including remaining frontend work and paired services.

## Remaining acceptance and blockers

List/cardinality/ordinal handling, nested destination/collection editing, conversion composition, drag mapping, targeted actual server validation and authorized/redacted sample preview remain incomplete. Expression-only context values are excluded. No full private execution payload is fetched; real graph validate/save/reopen is still required.

The parent remains BLOCKED; the available implementation does not constitute complete normal authoring or integrated execution.

## Independent continuation — 2026-10-10

023.1 adds authorized whole-object SCALAR sources, preserving exact pinned source schemas; object constants remain unsupported. Existing subtask IDs are reused; parent status remains BLOCKED / IMPLEMENTED. Current backend capabilities and producer/client were reconciled before use; historical results above are preserved.

Delivered files, actual satisfied acceptance, all commands/results (including intermediate failures), exact source/contract identities, remaining criteria and owners are recorded in [APP-FE-021–025 continuation acceptance](../delivery/APP-FE-021-025-ACCEPTANCE.md). This slice does not establish full parent publication/execution or strict paired readiness.

## Canvas binding ordinal repair — 2026-10-18

[Ordered follow-up](APP-FE-038-ORDERED-FOLLOW-UP.md) records the backend-reconciled
scalar ordinal defect in pointer wiring and cloned bindings. New scalar inputs
use ordinal zero and refuse a second mapping. LIST ordinals are scoped to one
step/input; source removal, partial clones and reconnection retain dense order
and authored routes. Existing published graphs are not rewritten. This repair
is distinct from unimplemented nested mapping/conversion/sample authoring scope.

## Data mapper continuation — 2026-10-18

[Data mapper implementation and evidence](APP-FE-023-DATA-MAPPING.md) supersedes the
remaining frontend slice descriptions above for LIST controls, nested request
and indexed-item selection, structured constants, editing/reordering, configured
Transform v2 schemas and field-based object projections. Parent status remains
BLOCKED for the precise producer/runtime and acceptance limits in that record.
Historical scalar and ordinal evidence remains intact.

## Integration continuation — 2026-10-28

The selected current consumer/producer gap is implemented in the [integration record](APP-FE-INTEGRATION-2026-10-28.md). That record and its final current-source receipt govern this scoped acceptance; historical results and broader parent/external acceptance remain unchanged.

## Recovery repair — 2026-11-09

The existing owner repairs missing projected mapping destinations. [The three-repair record](APP-FE-THREE-REPAIRS-2026-11-09.md) records the reproduced regression, implementation, actual verification commands and final receipt requirements. Broader parent acceptance and historical evidence remain unchanged.
