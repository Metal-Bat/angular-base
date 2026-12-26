import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { ApiFailure } from '../../../../core/transport/api-failure';
import { STUDIO_API } from '../../bindings';
import { emptyWorkspace } from '../../domain/authoring';
import { WorkflowNotices } from './workflow-notices';

async function prepare(): Promise<{
  notices: WorkflowNotices;
  copyVersion: ReturnType<typeof vi.fn>;
  navigate: ReturnType<typeof vi.fn>;
  reference: ReturnType<typeof signal<string>>;
  dockTab: () => string;
  dockOpen: () => boolean;
  error: () => string;
}> {
  let plans = 0;
  const copyVersion = vi.fn().mockResolvedValue('draft');
  const navigate = vi.fn().mockResolvedValue(true);
  const error = signal('');
  const reference = signal('published');
  const dockTab = signal('steps');
  const dockOpen = signal(false);
  TestBed.configureTestingModule({
    providers: [
      { provide: Router, useValue: { navigate } },
      {
        provide: STUDIO_API,
        useValue: {
          workspace: vi.fn().mockResolvedValue({
            reference: 'workspace',
            document: emptyWorkspace(),
          }),
          planVersionCopy: vi.fn(async () => 'plan-' + ++plans),
          copyVersion,
        },
      },
    ],
  });
  TestBed.overrideComponent(WorkflowNotices, { set: { template: '' } });
  const fixture = TestBed.createComponent(WorkflowNotices);
  fixture.componentRef.setInput('view', {
    busy: signal(false),
    dockOpen,
    dockTab,
    error,
    reference,
    status: signal('PUBLISHED'),
  });
  await fixture.whenStable();
  return {
    notices: fixture.componentInstance,
    copyVersion,
    navigate,
    reference,
    dockTab,
    dockOpen,
    error,
  };
}
const failure = (status: number, uncertain = false): ApiFailure =>
  new ApiFailure(status, null, null, [], uncertain);

describe('Editing a published workflow as a draft', () => {
  it('repeats the same command only when the draft may exist', async () => {
    const { notices, copyVersion, navigate, error } = await prepare();
    copyVersion.mockRejectedValueOnce(failure(0, true));
    copyVersion.mockRejectedValueOnce(failure(409));
    await notices.editAsDraft();
    expect(error()).not.toBe('');
    expect(notices.copying()).toBe(false);
    await notices.editAsDraft();
    await notices.editAsDraft();
    const [lost, rejected, fresh] = copyVersion.mock.calls;
    expect(rejected).toEqual(lost);
    expect(fresh[1]).not.toBe(lost[1]);
    expect(fresh[2]).toBe('plan-2');
    expect(navigate).toHaveBeenCalledExactlyOnceWith([
      '/studio/workflow-versions',
      'draft',
      'edit',
    ]);
  });

  it('reopens the same copy after navigation was cancelled', async () => {
    const { notices, copyVersion, navigate } = await prepare();
    navigate.mockResolvedValueOnce(false);
    await notices.editAsDraft();
    await notices.editAsDraft();
    const [first, second] = copyVersion.mock.calls;
    expect(second).toEqual(first);
  });

  it('leaves another workflow alone when a copy ends late', async () => {
    const { notices, copyVersion, navigate, reference, error } =
      await prepare();
    copyVersion.mockImplementationOnce(async () => {
      reference.set('other');
      throw failure(503);
    });
    await notices.editAsDraft();
    expect(error()).toBe('');
    expect(navigate).not.toHaveBeenCalled();
  });

  it('opens the dock together with the pending properties', async () => {
    const { notices, dockTab, dockOpen } = await prepare();
    notices.openProperties();
    expect([dockTab(), dockOpen()]).toEqual(['properties', true]);
  });
});
