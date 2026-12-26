# Browser checks in Firefox and Chrome — 2026-12-25

CI ran the browser quality suite with Chrome only, and Chrome never loaded a page there.

- CI now runs the full check with Firefox and the browser quality suite with Chrome, in separate jobs.
- Chrome comes from the pinned Playwright headless build, which honors the 390x844 window the checks request.
- The Chrome sandbox stays on, through an AppArmor profile for that one binary.
- The browser harness reports a browser that crashes at once. Before, it waited for an exit that had already happened until the three-minute deadline.
- Seven tables without focusable rows can be scrolled with the keyboard on narrow screens. Chrome's accessibility audit found the readiness and process position tables; the others had the same gap.
- The notification check waits for the row to be enabled before it clicks.
- A menu button that is pressed again just as its menu finishes closing opens the menu. Before, PrimeNG dropped it and the button did nothing.
- Checks wait for closing overlays and for a changed calendar month before the next click.
- `parse5` under `@angular/cdk` is pinned to 8.1.1. Version 8.0.1 has a high-severity denial-of-service advisory (GHSA-wp8c-jm64-5g84), which failed the production dependency gate.

Hosted results are recorded in the pull request.
