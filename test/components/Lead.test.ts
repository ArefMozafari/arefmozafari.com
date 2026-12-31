import { describe, expect, it } from 'vitest';
import Lead from '../../src/components/Lead.astro';
import { render } from '../helpers/render';

describe('Lead', () => {
  it('should be the second-level heading that opens the work section', async () => {
    const html = await render(Lead);
    const text = html
      .replace(/<[^>]+>/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    expect(html).toMatch(/<h2\b/);
    expect(text).toBe('Three apps and a package I shipped. Check every one.');
  });

  it('should carry the gold underline sign on one phrase', async () => {
    expect(await render(Lead)).toMatch(/<u class="sign-underline"[^>]*>Check every one<\/u>/);
  });

  it('should not carry the receipts disclaimer', async () => {
    expect(await render(Lead)).not.toMatch(/internal metrics/i);
  });
});
