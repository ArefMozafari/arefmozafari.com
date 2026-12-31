/**
 * What the menu needs to be: a details element holding links; typed loosely so the wiring
 * can be checked without a DOM.
 */
interface Menu {
  open: boolean;
  querySelectorAll: (selector: string) => Iterable<{
    addEventListener: (type: 'click', handler: () => void) => void;
  }>;
}

/** What dismissing needs of the menu and of the page around it, typed loosely as above. */
interface DismissibleMenu {
  open: boolean;
  contains: (node: Node | null) => boolean;
  querySelector: (selector: string) => { focus: () => void } | null;
}

interface DismissSource {
  addEventListener(type: 'click', handler: (event: { target: unknown }) => void): void;
  addEventListener(type: 'keydown', handler: (event: { key: string }) => void): void;
}

const MENU_SELECTOR = 'details[data-menu]';

/**
 * Closes the menu as soon as one of its links is followed: the header persists across
 * in-page navigations, so an open panel would otherwise stay over the next page.
 */
export function closeOnNavigation(menu: Menu): void {
  for (const link of menu.querySelectorAll('a')) {
    link.addEventListener('click', () => {
      menu.open = false;
    });
  }
}

/**
 * Closes the open menu on a press outside it and on Escape, which a details element does not
 * do by itself. Escape hands focus back to the summary, since the focused link is now hidden.
 */
export function closeOnDismiss(menu: DismissibleMenu, page: DismissSource): void {
  page.addEventListener('click', (event) => {
    if (menu.open && !menu.contains(event.target as Node | null)) {
      menu.open = false;
    }
  });
  page.addEventListener('keydown', (event) => {
    if (menu.open && event.key === 'Escape') {
      menu.open = false;
      menu.querySelector('summary')?.focus();
    }
  });
}

// The header is wired once: it is kept across in-page navigations, listeners included.
if (typeof document !== 'undefined') {
  for (const menu of document.querySelectorAll<HTMLDetailsElement>(MENU_SELECTOR)) {
    closeOnNavigation(menu);
    closeOnDismiss(menu, document);
  }
}
