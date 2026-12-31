import { describe, expect, it } from 'vitest';
import { closeOnDismiss, closeOnNavigation } from '../../src/scripts/mobile-menu';

/** A details element with its links, as plain objects: no DOM is needed to check the wiring. */
function fakeMenu(linkCount: number) {
  const handlers: Array<() => void> = [];
  const links = Array.from({ length: linkCount }, () => ({
    addEventListener: (_type: string, handler: () => void) => handlers.push(handler),
  }));
  const menu = { open: true, querySelectorAll: () => links };
  return { menu, handlers };
}

describe('closeOnNavigation', () => {
  it('should close the menu when one of its links is followed', () => {
    const { menu, handlers } = fakeMenu(3);

    closeOnNavigation(menu);
    handlers[2]();

    expect(menu.open).toBe(false);
  });

  it('should wire every link, not only the first', () => {
    const { menu, handlers } = fakeMenu(4);

    closeOnNavigation(menu);

    expect(handlers.length).toBe(4);
  });
});

/** An open menu on a page, both plain objects, with the page's events fired by hand. */
function fakePage() {
  const handlers: Record<string, (event: never) => void> = {};
  const inside = {};
  let focused = false;
  const menu = {
    open: true,
    contains: (node: unknown) => node === inside,
    querySelector: () => ({
      focus: () => {
        focused = true;
      },
    }),
  };
  const page = {
    addEventListener: (type: string, handler: (event: never) => void) => {
      handlers[type] = handler;
    },
  };
  const fire = (type: string, event: object) => handlers[type](event as never);
  return { menu, page, inside, fire, summaryFocused: () => focused };
}

describe('closeOnDismiss', () => {
  it('should close the menu on a press outside it', () => {
    const { menu, page, fire } = fakePage();

    closeOnDismiss(menu, page);
    fire('click', { target: {} });

    expect(menu.open).toBe(false);
  });

  it('should leave the menu open on a press inside it', () => {
    const { menu, page, inside, fire } = fakePage();

    closeOnDismiss(menu, page);
    fire('click', { target: inside });

    expect(menu.open).toBe(true);
  });

  it('should close on Escape and hand focus back to the summary', () => {
    const { menu, page, fire, summaryFocused } = fakePage();

    closeOnDismiss(menu, page);
    fire('keydown', { key: 'Escape' });

    expect(menu.open).toBe(false);
    expect(summaryFocused()).toBe(true);
  });

  it('should leave focus alone when Escape finds the menu closed', () => {
    const { menu, page, fire, summaryFocused } = fakePage();
    menu.open = false;

    closeOnDismiss(menu, page);
    fire('keydown', { key: 'Escape' });

    expect(summaryFocused()).toBe(false);
  });
});
