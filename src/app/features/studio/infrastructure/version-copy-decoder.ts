import { record } from '../../../core/transport/api-failure';

/** A plan without a token lists the dependencies that block the copy. */
export function copyPlan(raw: unknown): string {
  const plan = record(raw);
  if (typeof plan['plan_token'] !== 'string' || !plan['plan_token']) {
    throw Error('This version cannot be copied.');
  }
  return plan['plan_token'];
}

export function copiedVersion(raw: unknown): string {
  const result = record(raw);
  if (
    typeof result['workflow_version_ref_id'] !== 'string' ||
    !result['workflow_version_ref_id']
  ) {
    throw Error('Invalid version copy response');
  }
  return result['workflow_version_ref_id'];
}
