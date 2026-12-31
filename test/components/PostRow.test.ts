import { describe, expect, it } from 'vitest';
import squareGraphic from '../../src/content/posts/2026-07-30-performance-win-700pct/graphic.png';
import PostRow from '../../src/components/PostRow.astro';
import { render } from '../helpers/render';

const post = {
  id: '2026-07-30-performance-win-700pct',
  data: {
    title: 'I made hashing in one of my Flutter apps 700% faster.',
    date: new Date('2026-07-30'),
    linkedinActivityId: '7486157038834782208',
    graphic: squareGraphic,
    alt: 'Post graphic',
  },
};

describe('PostRow', () => {
  it('should link to the LinkedIn original by activity id', async () => {
    const html = await render(PostRow, { post });

    expect(html).toContain(
      'href="https://www.linkedin.com/feed/update/urn:li:activity:7486157038834782208"',
    );
  });

  it('should link the title to the post page on this site', async () => {
    const html = await render(PostRow, { post });

    expect(html).toContain('href="/posts/2026-07-30-performance-win-700pct/"');
  });

  it('should keep the crop out of the accessibility tree, beside a title that says the same', async () => {
    expect(await render(PostRow, { post })).toMatch(/<img[^>]*\salt(=""|[\s>])/);
  });

  it('should offer the crop for high-density screens', async () => {
    const html = await render(PostRow, { post });

    expect(html).toMatch(/srcset="[^"]*\s2x[^"]*\s3x"/);
  });

  it('should name LinkedIn in the outbound link text', async () => {
    expect(await render(PostRow, { post })).toContain('On LinkedIn ↗');
  });

  it('should show the month and year only', async () => {
    expect(await render(PostRow, { post })).toContain('Jul 2026');
  });
});
