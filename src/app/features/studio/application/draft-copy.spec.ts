import { Workspace, WorkspaceState } from '../domain/authoring';
import { DraftCopy, DraftCopyPort } from './draft-copy';

const rejected = Error('rejected');
const position = { x: 40, y: 80 };
function workspace(positions: Workspace['positions']): Workspace {
  return {
    dialect: 'bpms.workspace/1',
    graph: { steps: [{ key: 'review' }] },
    positions,
    viewport: { x: 5, y: 6, zoom: 2 },
    collapsed: [],
    routing: {},
  };
}

/** Follows the service rules for plans, commands and workspace references. */
class MemoryStudio implements DraftCopyPort {
  readonly drafts = new Map<string, string>();
  readonly saved = new Map<string, Workspace>([
    ['published', workspace({ review: position })],
  ]);
  plans = 0;
  beforeCopy: () => void = () => undefined;
  afterCopy: () => void = () => undefined;
  beforeSave: () => void = () => undefined;
  async planVersionCopy(
    version: string,
    reference: string | null,
  ): Promise<string> {
    expect(reference).toBe('workspace-' + version);
    return 'plan-' + ++this.plans;
  }
  async copyVersion(_: string, command: string, plan: string): Promise<string> {
    this.beforeCopy();
    const receipt = command + plan;
    if (!this.drafts.has(receipt)) {
      const draft = 'draft-' + (this.drafts.size + 1);
      this.drafts.set(receipt, draft);
      this.saved.set(draft, { ...workspace({}), viewport: emptyViewport });
    }
    this.afterCopy();
    return this.drafts.get(receipt)!;
  }
  async workspace(version: string): Promise<WorkspaceState> {
    return {
      reference: 'workspace-' + version,
      version,
      document: this.saved.get(version)!,
      promoted: null,
    };
  }
  async saveWorkspace(
    target: WorkspaceState,
    document: Workspace,
  ): Promise<WorkspaceState> {
    this.beforeSave();
    this.saved.set(target.version, document);
    return this.workspace(target.version);
  }
}
const emptyViewport = { x: 0, y: 0, zoom: 1 };
function copyOf(studio: MemoryStudio): DraftCopy {
  return new DraftCopy(studio, 'published', (error) => error !== rejected);
}

describe('Copying a published version into a draft', () => {
  it('keeps the layout that the service does not copy', async () => {
    const studio = new MemoryStudio();
    expect(await copyOf(studio).run()).toBe('draft-1');
    expect(studio.saved.get('draft-1')).toEqual(studio.saved.get('published'));
  });

  it('opens the same draft when the copy response was lost', async () => {
    const studio = new MemoryStudio();
    const copy = copyOf(studio);
    studio.afterCopy = (): void => {
      throw Error('response lost');
    };
    await expect(copy.run()).rejects.toThrow('response lost');
    studio.afterCopy = (): void => undefined;
    expect(await copy.run()).toBe('draft-1');
    expect(studio.drafts.size).toBe(1);
  });

  it('finishes the layout of the same draft when saving it failed', async () => {
    const studio = new MemoryStudio();
    const copy = copyOf(studio);
    studio.beforeSave = (): void => {
      throw Error('offline');
    };
    await expect(copy.run()).rejects.toThrow('offline');
    studio.beforeSave = (): void => undefined;
    expect(await copy.run()).toBe('draft-1');
    expect(studio.drafts.size).toBe(1);
    expect(studio.saved.get('draft-1')!.positions).toEqual({
      review: position,
    });
  });

  it('never replaces work that someone else saved in the draft', async () => {
    const studio = new MemoryStudio();
    const theirs = workspace({ review: { x: 900, y: 900 } });
    studio.afterCopy = (): void => {
      studio.saved.set('draft-1', theirs);
    };
    expect(await copyOf(studio).run()).toBe('draft-1');
    expect(studio.saved.get('draft-1')).toBe(theirs);
  });

  it('makes a new plan after the service rejected the old one', async () => {
    const studio = new MemoryStudio();
    const copy = copyOf(studio);
    studio.beforeCopy = (): void => {
      throw rejected;
    };
    await expect(copy.run()).rejects.toBe(rejected);
    studio.beforeCopy = (): void => undefined;
    expect(await copy.run()).toBe('draft-1');
    expect(studio.plans).toBe(2);
  });
});
