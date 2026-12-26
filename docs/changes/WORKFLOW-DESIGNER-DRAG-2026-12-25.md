# Workflow designer drag and drop — 2026-12-25

Dragging steps looked broken because the editor was locked or hidden in ordinary use. The drag code itself worked.

## Changes

- A published version can be copied into the workflow's next draft version. Published versions stay immutable; the copy uses the existing version search, create and workspace save operations.
- The step palette stays beside the canvas down to a 40rem container, and stays open after a drop.
- A drawn control connection suggests its outcome and still needs confirmation. The box floats over the canvas.
- Control ports only join control ports, and data ports only join data ports.
- Connected graphs with no saved positions are drawn in flow order. Saved positions are untouched.
- The pending-edit notice explains that the canvas is locked and links to the edits. The lock itself is unchanged.

The connection box uses native controls because the canvas adapter may not import PrimeNG.

## Verification

Results are recorded in pull request 3. The delivery inventory was regenerated with `pnpm run delivery:inventory`. Graphify output is not tracked in this repository and was not refreshed.
