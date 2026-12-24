import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { ButtonDirective } from 'primeng/button';
import { LocalizePipe } from '../../../../shared/ui/localize-pipe';
import { copyAsDraft } from '../../application/copy-as-draft';
import { STUDIO_API } from '../../bindings';
import type { WorkflowInteractions } from './workflow-interactions';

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
  async editAsDraft(): Promise<void> {
    const view = this.view();
    const source = view.reference();
    if (this.copying() || view.busy() || view.status() === 'DRAFT') {
      return;
    }
    this.copying.set(true);
    try {
      const draft = await copyAsDraft(
        this.api,
        view.versionParent(),
        view.document(),
      );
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
