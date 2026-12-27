// One evidence vocabulary shared by the actual browser journey and receipt audit.
export const requesterReviewerProfile = "requester-reviewer/1";
export const requesterReviewerScenarios = Object.freeze([
  "Requester authentication and eligible catalog",
  "Requester exact decimal save",
  "Requester stable row duplication",
  "Requester submission and waiting process timeline",
  "Reviewer claim and private field policy",
  "Reviewer save and explicit human approval",
  "Public browser storage only",
]);
export function requesterReviewerScenariosComplete(scenarios) {
  return (
    Array.isArray(scenarios) &&
    scenarios.length === requesterReviewerScenarios.length &&
    requesterReviewerScenarios.every((name, index) => scenarios[index] === name)
  );
}
