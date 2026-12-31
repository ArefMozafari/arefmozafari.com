import { describe, expect, it } from 'vitest';
import NotFoundPage from '../../src/pages/404.astro';
import { render } from '../helpers/render';

describe('404 page', () => {
  it('should say the page was not found and link home', async () => {
    const html = await render(NotFoundPage);

    expect(html).toMatch(/<h1[^>]*>[^<]*not found/i);
    expect(html).toContain('href="/"');
  });

  it('should carry exactly one h1', async () => {
    expect((await render(NotFoundPage)).match(/<h1\b/g)?.length).toBe(1);
  });

  it('should keep itself out of the index', async () => {
    expect(await render(NotFoundPage)).toContain('<meta name="robots" content="noindex"');
  });
});
