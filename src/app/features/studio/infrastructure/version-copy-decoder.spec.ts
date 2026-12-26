import { copiedVersion, copyPlan } from './version-copy-decoder';

describe('Version copy responses', () => {
  it('reads the plan token and the new draft reference', () => {
    expect(copyPlan({ plan_token: 'signed', blockers: [] })).toBe('signed');
    expect(copiedVersion({ workflow_version_ref_id: 'draft' })).toBe('draft');
  });

  it('refuses a blocked plan and a result without a draft', () => {
    expect(() =>
      copyPlan({ plan_token: null, blockers: [{ code: 'missing' }] }),
    ).toThrow('This version cannot be copied.');
    expect(() => copiedVersion({ workspace_ref_id: 'only' })).toThrow();
  });
});
