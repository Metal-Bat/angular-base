import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { ApiFailure } from '../../../../core/transport/api-failure';
import { STUDIO_API } from '../../bindings';
import { WorkflowNotices } from './workflow-notices';

const conflict = (kind: ApiFailure['conflictKind']): ApiFailure =>
  new ApiFailure(409, null, null, [], false, kind);

async function prepare(): Promise<{
  notices: WorkflowNotices;
  write: ReturnType<typeof vi.fn>;
  saveWorkspace: ReturnType<typeof vi.fn>;
  navigate: ReturnType<typeof vi.fn>;
  error: () => string;
}> {
  const write = vi.fn().mockResolvedValue({ ref_id: 'draft' });
  const saveWorkspace = vi.fn().mockResolvedValue({ version: 'draft' });
  const navigate = vi.fn().mockResolvedValue(true);
  const error = signal('');
  TestBed.configureTestingModule({
    providers: [
      { provide: Router, useValue: { navigate } },
      {
        provide: STUDIO_API,
        useValue: {
          get: vi.fn().mockResolvedValue({ workflow_ref_id: 'workflow' }),
          search: vi.fn().mockResolvedValue({ items: [{ number: 4 }] }),
          workspace: vi
            .fn()
            .mockResolvedValue({ reference: null, version: 'draft' }),
          write,
          saveWorkspace,
        },
      },
    ],
  });
  TestBed.overrideComponent(WorkflowNotices, { set: { template: '' } });
  const fixture = TestBed.createComponent(WorkflowNotices);
  fixture.componentRef.setInput('view', {
    busy: signal(false),
    document: signal({ graph: {} }),
    error,
    reference: signal('published'),
    status: signal('PUBLISHED'),
  });
  await fixture.whenStable();
  return {
    notices: fixture.componentInstance,
    write,
    saveWorkspace,
    navigate,
    error,
  };
}

describe('Editing a published workflow as a draft', () => {
  it('continues the same draft when the user tries again', async () => {
    const { notices, write, saveWorkspace, navigate, error } = await prepare();
    saveWorkspace.mockRejectedValueOnce(Error('offline'));
    await notices.editAsDraft();
    expect(error()).not.toBe('');
    expect(navigate).not.toHaveBeenCalled();
    expect(notices.copying()).toBe(false);
    await notices.editAsDraft();
    expect(write).toHaveBeenCalledTimes(1);
    expect(navigate).toHaveBeenCalledWith([
      '/studio/workflow-versions',
      'draft',
      'edit',
    ]);
  });

  it('moves past a taken number but not past a stale workflow', async () => {
    const { notices, write, navigate } = await prepare();
    write.mockRejectedValueOnce(conflict('revision'));
    await notices.editAsDraft();
    expect(write).toHaveBeenCalledTimes(1);
    write.mockClear();
    write.mockRejectedValueOnce(conflict(null));
    await notices.editAsDraft();
    expect(write.mock.calls.map(([, , body]) => body.number)).toEqual([5, 6]);
    expect(navigate).toHaveBeenCalledTimes(1);
  });
});
