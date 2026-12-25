import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  input,
} from '@angular/core';
import { ButtonDirective } from 'primeng/button';
import { Menu, MenuModule } from 'primeng/menu';
import { LocalizePipe } from '../localize-pipe';
export type CommandMenuItem = {
  label: string;
  command: () => void;
  disabled?: boolean;
};
/** Public presentation seam. The caller owns authorization and every command. */
@Component({
  selector: 'app-menu-button',
  imports: [ButtonDirective, MenuModule, LocalizePipe],
  templateUrl: './menu-button.html',
  styleUrl: './menu-button.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuButton {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);
  focus(): void {
    const trigger =
      this.host.nativeElement.querySelector<HTMLButtonElement>('button');
    if (trigger?.isConnected && !trigger.disabled) {
      trigger.focus();
    }
  }
  /**
   * PrimeNG drops a menu that is opened again just as its closing animation
   * ends: it stays marked visible with nothing on screen. Show it again.
   */
  reopen(menu: Menu): void {
    if (menu.visible) {
      afterNextRender(
        () => {
          const trigger = this.host.nativeElement.querySelector('button');
          if (menu.visible && trigger?.isConnected) {
            menu.show({ currentTarget: trigger });
          }
        },
        { injector: this.injector },
      );
    }
  }
  readonly label = input.required<string>();
  readonly disabled = input(false);
  readonly items = input.required<readonly CommandMenuItem[]>();
  readonly model = computed(() => [...this.items()]);
}
