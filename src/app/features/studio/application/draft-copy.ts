import { StudioPort } from './studio-port';

export type DraftCopyPort = Pick<
  StudioPort,
  'copyVersion' | 'planVersionCopy' | 'saveWorkspace' | 'workspace'
>;

/**
 * Copies one immutable version into its workflow's next draft.
 *
 * The service creates the complete draft in one transaction and replays a
 * repeated command, so running again after a lost response opens the same draft.
 */
export class DraftCopy {
  private plan: { command: string; token: string } | null = null;
  constructor(
    private readonly api: DraftCopyPort,
    private readonly source: string,
    /** False only when the service definitely did not create the draft. */
    private readonly mayHaveCopied: (error: unknown) => boolean,
  ) {}

  /** Returns the reference of the draft that holds the copy. */
  async run(): Promise<string> {
    const source = await this.api.workspace(this.source);
    this.plan ??= {
      command: crypto.randomUUID(),
      token: await this.api.planVersionCopy(this.source, source.reference),
    };
    let draft: string;
    try {
      draft = await this.api.copyVersion(
        this.source,
        this.plan.command,
        this.plan.token,
      );
    } catch (error) {
      if (!this.mayHaveCopied(error)) {
        this.plan = null;
      }
      throw error;
    }
    // The service copies the graph only. A draft with positions already has its
    // layout, or belongs to someone who has started editing it.
    const target = await this.api.workspace(draft);
    if (
      Object.keys(source.document.positions).length &&
      !Object.keys(target.document.positions).length
    ) {
      const { positions, viewport, collapsed, routing } = source.document;
      await this.api.saveWorkspace(target, {
        ...target.document,
        positions,
        viewport,
        collapsed,
        routing,
      });
    }
    return draft;
  }
}
