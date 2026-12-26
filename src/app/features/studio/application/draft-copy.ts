import { Workspace } from '../domain/authoring';
import { StudioPort } from './studio-port';

export type DraftCopyPort = Pick<
  StudioPort,
  'get' | 'saveWorkspace' | 'search' | 'workspace' | 'write'
>;

/** Deleted drafts keep their number but are missing from search results. */
const numberAttempts = 20;

/**
 * Copies one immutable version into its workflow's next draft.
 *
 * Creating the draft and saving its workspace are separate requests. The created
 * draft is remembered, so running again finishes it instead of adding another.
 */
export class DraftCopy {
  private draft = '';
  constructor(
    private readonly api: DraftCopyPort,
    private readonly source: string,
    private readonly isNumberTaken: (error: unknown) => boolean,
  ) {}

  /** Returns the reference of the draft that holds the copied workspace. */
  async run(document: Workspace): Promise<string> {
    const resumed = !!this.draft;
    if (!resumed) {
      this.draft = await this.createDraft();
    }
    const target = await this.api.workspace(this.draft);
    // An earlier save may have landed although its response was lost.
    if (resumed && target.reference) {
      return target.version;
    }
    return (await this.api.saveWorkspace(target, document)).version;
  }

  private async createDraft(): Promise<string> {
    const source = await this.api.get('workflow-versions', this.source);
    const workflow = source['workflow_ref_id'];
    const latest = await this.api.search('workflow-versions', 1, {
      workflow_ref_id: workflow,
      size: 1,
      sort_orders: [{ field_name: 'number', operation: 'desc' }],
    });
    const first = Number(latest.items[0]?.['number'] ?? 0) + 1;
    for (let number = first; ; number++) {
      try {
        const created = await this.api.write('workflow-versions', null, {
          workflow_ref_id: workflow,
          number,
          default_priority: source['default_priority'] ?? 0,
        });
        return String(created['ref_id']);
      } catch (error) {
        if (
          !this.isNumberTaken(error) ||
          number - first + 1 >= numberAttempts
        ) {
          throw error;
        }
      }
    }
  }
}
