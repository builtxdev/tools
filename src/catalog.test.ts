import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { tools } from './catalog';

const folders = readdirSync(new URL('./tools', import.meta.url));

describe('catalog', () => {
  it('lists every tool folder exactly once', () => {
    expect(tools.map((t) => t.slug).sort()).toEqual([...folders].sort());
  });

  describe.each(tools.map((t) => [t.slug, t] as const))('%s', (_slug, t) => {
    it('has SEO text that fits search results', () => {
      expect(t.title.length, 'title + " | BuiltX" must be ≤ 60').toBeLessThanOrEqual(51);
      expect(t.description.length).toBeGreaterThanOrEqual(110);
      expect(t.description.length).toBeLessThanOrEqual(160);
      expect(t.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    });

    it('explains itself', () => {
      expect(t.steps.length).toBeGreaterThanOrEqual(2);
      expect(t.faq.length).toBeGreaterThanOrEqual(3);
      expect(t.sections.length).toBeGreaterThanOrEqual(1);
      expect(t.maintainers.length).toBeGreaterThanOrEqual(1);
    });

    it('has valid dates and sources', () => {
      for (const d of [t.added, t.updated, t.verified?.date].filter(Boolean)) expect(d).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      for (const s of t.verified?.sources ?? []) expect(s.url).toMatch(/^https:\/\//);
    });
  });
});
