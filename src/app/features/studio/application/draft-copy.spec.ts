import { JsonObject } from '../../forms/domain/runtime-document';
import { Workspace, WorkspaceState } from '../domain/authoring';
import { DraftCopy, DraftCopyPort } from './draft-copy';

const numberTaken = Error('number taken');
type Version = {
  number: number;
  priority: number;
  deleted: boolean;
  saved: Workspace | null;
};
const document = {
  graph: { steps: [{ key: 'review' }] },
} as unknown as Workspace;
const empty = { graph: { steps: [] } } as unknown as Workspace;

/** Keeps the version rules the copy relies on, without any service. */
class MemoryStudio implements DraftCopyPort {
  readonly versions = new Map<string, Version>([
    ['v4', { number: 4, priority: 7, deleted: false, saved: document }],
  ]);
  creates = 0;
  beforeSave: () => void = () => undefined;
  afterSave: () => void = () => undefined;
  beforeCreate: () => void = () => undefined;
  private state(reference: string): WorkspaceState {
    const { saved } = this.versions.get(reference)!;
    return {
      reference: saved ? 'workspace-' + reference : null,
      version: reference,
      document: saved ?? empty,
      promoted: null,
    };
  }
  async get(_: string, reference: string): Promise<JsonObject> {
    return {
      workflow_ref_id: 'workflow',
      default_priority: this.versions.get(reference)!.priority,
    };
  }
  async search(): ReturnType<DraftCopyPort['search']> {
    const items = [...this.versions.values()]
      .filter((row) => !row.deleted)
      .sort((a, b) => b.number - a.number)
      .slice(0, 1)
      .map(({ number }) => ({ number }));
    return { items, page: 1, totalPages: 1 };
  }
  async write(
    _: string,
    __: string | null,
    body: JsonObject,
  ): Promise<JsonObject> {
    this.creates++;
    this.beforeCreate();
    const number = Number(body['number']);
    if ([...this.versions.values()].some((row) => row.number === number)) {
      throw numberTaken;
    }
    this.versions.set('v' + number, {
      number,
      priority: Number(body['default_priority'] ?? 0),
      deleted: false,
      saved: null,
    });
    return { ref_id: 'v' + number };
  }
  async workspace(reference: string): Promise<WorkspaceState> {
    return this.state(reference);
  }
  async saveWorkspace(
    target: WorkspaceState,
    value: Workspace,
  ): Promise<WorkspaceState> {
    this.beforeSave();
    this.versions.get(target.version)!.saved = value;
    this.afterSave();
    return this.state(target.version);
  }
}
function copyOf(studio: MemoryStudio): DraftCopy {
  return new DraftCopy(studio, 'v4', (error) => error === numberTaken);
}

describe('Copying a published version into a draft', () => {
  it('copies the workspace and default priority into the next number', async () => {
    const studio = new MemoryStudio();
    expect(await copyOf(studio).run(document)).toBe('v5');
    expect(studio.versions.get('v5')).toEqual({
      number: 5,
      priority: 7,
      deleted: false,
      saved: document,
    });
  });

  it('copies again after the previous copy was deleted', async () => {
    const studio = new MemoryStudio();
    await copyOf(studio).run(document);
    studio.versions.get('v5')!.deleted = true;
    expect(await copyOf(studio).run(document)).toBe('v6');
  });

  it('finishes the same draft when saving failed the first time', async () => {
    const studio = new MemoryStudio();
    const copy = copyOf(studio);
    studio.beforeSave = (): void => {
      throw Error('offline');
    };
    await expect(copy.run(document)).rejects.toThrow('offline');
    studio.beforeSave = (): void => undefined;
    expect(await copy.run(document)).toBe('v5');
    expect(studio.creates).toBe(1);
    expect(studio.versions.get('v5')!.saved).toBe(document);
  });

  it('does not save twice when only the save response was lost', async () => {
    const studio = new MemoryStudio();
    const copy = copyOf(studio);
    studio.afterSave = (): void => {
      throw Error('response lost');
    };
    await expect(copy.run(document)).rejects.toThrow('response lost');
    const save = vi.spyOn(studio, 'saveWorkspace');
    expect(await copy.run(document)).toBe('v5');
    expect(save).not.toHaveBeenCalled();
  });

  it('does not try other numbers after an unrelated failure', async () => {
    const studio = new MemoryStudio();
    studio.beforeCreate = (): void => {
      throw Error('unavailable');
    };
    await expect(copyOf(studio).run(document)).rejects.toThrow('unavailable');
    expect(studio.creates).toBe(1);
  });

  it('stops after a bounded number of taken numbers', async () => {
    const studio = new MemoryStudio();
    studio.beforeCreate = (): void => {
      throw numberTaken;
    };
    await expect(copyOf(studio).run(document)).rejects.toBe(numberTaken);
    expect(studio.creates).toBe(20);
  });
});
