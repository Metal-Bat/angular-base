import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LocalizePipe } from '../../../../shared/ui/localize-pipe';
import { SelectControl } from '../../../../shared/ui/select-control/select-control';
import type { WorkflowCanvas } from './workflow-canvas';

/** Confirms the control outcome of a connection that was just drawn. */
@Component({
  selector: 'app-connection-choice',
  imports: [FormsModule, LocalizePipe, SelectControl],
  templateUrl: './connection-choice.html',
  styleUrl: './connection-choice.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConnectionChoice {
  readonly view = input.required<WorkflowCanvas>();
}
