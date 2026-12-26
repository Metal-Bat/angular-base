import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { ButtonDirective } from 'primeng/button';
import { ApiFailure } from '../../../../core/transport/api-failure';
import { LocalizePipe } from '../../../../shared/ui/localize-pipe';
import { DraftCopy } from '../../application/draft-copy';
import { STUDIO_API } from '../../bindings';
import type { WorkflowInteractions } from './workflow-interactions';

/** Stale or inactive workflows also answer 409, but always name their conflict. */
function isNumberTaken(error: unknown): boolean {
  return (
    error instanceof ApiFailure &&
    error.httpStatus === 409 &&
    error.conflictKind === null &&
    !error.uncertain
  );
}

/** Says why editing is locked and offers the action that unlocks it. */
@Component({
  selector: 'app-workflow-notices',
  imports: [ButtonDirective, LocalizePipe],
  templateUrl: './workflow-notices.html',
  styleUrl: './workflow-notices.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkflowNotices {
  private readonly api = inject(STUDIO_API);
  private readonly router = inject(Router);
  readonly view = input.required<WorkflowInteractions>();
  readonly copying = signal(false);
  private copy: { source: string; draft: DraftCopy } | null = null;
  async editAsDraft(): Promise<void> {
    const view = this.view();
    const source = view.reference();
    if (this.copying() || view.busy() || view.status() === 'DRAFT') {
      return;
    }
    if (this.copy?.source !== source) {
      this.copy = {
        source,
        draft: new DraftCopy(this.api, source, isNumberTaken),
      };
    }
    this.copying.set(true);
    try {
      const draft = await this.copy.draft.run(view.document());
      this.copy = null;
      if (view.reference() === source) {
        await this.router.navigate([
          '/studio/workflow-versions',
          draft,
          'edit',
        ]);
      }
    } catch {
      view.error.set(
        'The operation failed or conflicted. Local WIP is retained; reload and reconcile before retrying.',
      );
    } finally {
      this.copying.set(false);
    }
  }
}
