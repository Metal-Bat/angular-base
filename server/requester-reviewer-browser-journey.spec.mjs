import test from "node:test";
import assert from "node:assert/strict";
import { runInNewContext } from "node:vm";
import { requesterReviewerBrowserJourney } from "./requester-reviewer-browser-journey.mjs";
import { requesterReviewerScenarios } from "./requester-reviewer-scenarios.mjs";

for (const [name, catalogAvailable, progressAccepted] of [
  ["missing catalog", false, true],
  ["missing draft action", true, true],
  ["failed progress recording", true, false],
]) {
  test(`${name} retains only completed browser checkpoints`, async () => {
    const requests = [];
    const input = { value: "", dispatchEvent() {} };
    const document = {
      getElementById: () => input,
      querySelector: (selector) =>
        selector === "#username"
          ? input
          : selector === "form"
            ? input
            : selector === "app-request-catalog" && catalogAvailable
              ? {}
              : null,
      querySelectorAll: () => [],
    };
    await runInNewContext(
      requesterReviewerBrowserJourney({
        users: ["PRIVATE_ACTOR"],
        password: "PRIVATE_CREDENTIAL",
      }),
      {
        document,
        Event,
        window: { fixtureDiagnostics: [] },
        setTimeout: (resolve) => resolve(),
        fetch: async (path, options) => {
          requests.push({ path, body: JSON.parse(options.body) });
          return { ok: progressAccepted };
        },
      },
    );
    const result = requests.at(-1);
    assert.equal(result.path, "/__result");
    assert.equal(result.body.ok, false);
    assert.deepEqual(
      result.body.scenarios,
      catalogAvailable ? requesterReviewerScenarios.slice(0, 1) : [],
    );
    assert.equal(
      requests.filter((entry) => entry.path === "/__paired-progress").length,
      catalogAvailable ? 1 : 0,
    );
    assert.equal(JSON.stringify(requests).includes("PRIVATE_ACTOR"), false);
    assert.equal(
      JSON.stringify(requests).includes("PRIVATE_CREDENTIAL"),
      false,
    );
  });
}
