import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Menu } from 'primeng/menu';
import { MenuButton } from './menu-button';

describe('MenuButton', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('shows the menu again when a late closing animation drops it', async () => {
    const fixture = TestBed.createComponent(MenuButton);
    fixture.componentRef.setInput('label', 'Arrange');
    fixture.componentRef.setInput('items', [
      { label: 'Left to right', command: (): void => undefined },
    ]);
    await fixture.whenStable();
    const trigger = (
      fixture.nativeElement as HTMLElement
    ).querySelector<HTMLButtonElement>('button')!;
    const menu = fixture.debugElement.query(By.directive(Menu))
      .componentInstance as Menu;
    trigger.click();
    await fixture.whenStable();
    // The previous close finishes after the menu was opened again.
    menu.onOverlayAfterLeave();
    expect(menu.overlayVisible).toBe(false);
    await fixture.whenStable();
    expect(menu.visible).toBe(true);
    expect(menu.overlayVisible).toBe(true);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
  });

  it('stays closed after an ordinary close', async () => {
    const fixture = TestBed.createComponent(MenuButton);
    fixture.componentRef.setInput('label', 'Arrange');
    fixture.componentRef.setInput('items', []);
    await fixture.whenStable();
    const menu = fixture.debugElement.query(By.directive(Menu))
      .componentInstance as Menu;
    const trigger = (
      fixture.nativeElement as HTMLElement
    ).querySelector<HTMLButtonElement>('button')!;
    trigger.click();
    await fixture.whenStable();
    trigger.click();
    menu.onOverlayAfterLeave();
    await fixture.whenStable();
    expect(menu.visible).toBe(false);
    expect(menu.overlayVisible).toBe(false);
  });
});
