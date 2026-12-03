import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { getCityBySlug, getCountryBySlug } from '@/lib/data';
import { generateStaticParams, generateMetadata } from '@/app/city/[slug]/page';

(globalThis as { React?: typeof React }).React = React;

function collectHrefs(node: unknown, out: string[] = []): string[] {
  if (!node || typeof node !== 'object') return out;
  if (Array.isArray(node)) {
    for (const item of node) collectHrefs(item, out);
    return out;
  }
  const el = node as { props?: { href?: unknown; children?: unknown } };
  if (el.props) {
    if (typeof el.props.href === 'string') {
      out.push(el.props.href);
    }
    if (el.props.children !== undefined) {
      collectHrefs(el.props.children, out);
    }
  }
  return out;
}

describe('Homepage City & Country Links Integrity (Phase 7.2C)', () => {
  afterEach(() => {
    vi.resetModules();
    vi.doUnmock('@/lib/data');
  });

  it('emits 12 valid city hrefs from HomePage() using each city urlPath', async () => {
    const { default: HomePage } = await import('@/app/page');
    const tree = HomePage();
    const allHrefs = collectHrefs(tree);

    const cityHrefs = allHrefs.filter((h) => h.startsWith('/city/'));
    expect(cityHrefs).toHaveLength(12);
    expect(new Set(cityHrefs).size).toBe(12);

    const staticParams = await generateStaticParams();
    const staticSlugSet = new Set(staticParams.map((p) => p.slug));

    for (const href of cityHrefs) {
      const slug = href.replace(/^\/city\//, '').replace(/\/$/, '');
      const city = getCityBySlug(slug);
      expect(city, `Expected city record for href "${href}"`).toBeDefined();
      expect(href).toBe(city?.urlPath);
      expect(staticSlugSet.has(slug), `Expected "${slug}" in generateStaticParams()`).toBe(true);
    }
  });

  it('resolves Mosul and Amman in HomePage() to their exact existing paths and canonicals', async () => {
    const { default: HomePage } = await import('@/app/page');
    const allHrefs = collectHrefs(HomePage());
    const cityHrefs = allHrefs.filter((h) => h.startsWith('/city/'));

    expect(cityHrefs).toContain('/city/prayer-times-in-musul/');
    expect(cityHrefs).not.toContain('/city/prayer-times-in-mosul/');

    expect(cityHrefs).toContain('/city/prayer-times-in-amman_city/');
    expect(cityHrefs).not.toContain('/city/prayer-times-in-amman/');

    const musul = getCityBySlug('prayer-times-in-musul');
    expect(musul?.id).toBe(112);
    expect(musul?.nameAr).toBe('الموصل');
    const musulMeta = await generateMetadata({
      params: Promise.resolve({ slug: 'prayer-times-in-musul' }),
    });
    expect(musulMeta.alternates?.canonical).toBe(
      'https://mawaqetsalat.com/city/prayer-times-in-musul/',
    );

    const amman = getCityBySlug('prayer-times-in-amman_city');
    expect(amman?.id).toBe(106);
    expect(amman?.nameAr).toBe('عمان');
    const ammanMeta = await generateMetadata({
      params: Promise.resolve({ slug: 'prayer-times-in-amman_city' }),
    });
    expect(ammanMeta.alternates?.canonical).toBe(
      'https://mawaqetsalat.com/city/prayer-times-in-amman_city/',
    );
  });

  it('throws an explicit error containing the slug when a featured city is missing', async () => {
    vi.resetModules();
    vi.doMock('@/lib/data', async () => {
      const actual = await vi.importActual<typeof import('@/lib/data')>('@/lib/data');
      return {
        ...actual,
        getCityBySlug: (slug: string) =>
          slug === 'prayer-times-in-musul' ? undefined : actual.getCityBySlug(slug),
      };
    });

    await expect(import('@/app/page')).rejects.toThrow(
      /Missing city record for homepage featured city slug: "prayer-times-in-musul"/,
    );
  });

  it('keeps all 8 featured country links valid in HomePage()', async () => {
    const { default: HomePage } = await import('@/app/page');
    const allHrefs = collectHrefs(HomePage());
    const countryHrefs = allHrefs.filter((h) => h.startsWith('/country/'));

    expect(countryHrefs).toHaveLength(8);
    expect(new Set(countryHrefs).size).toBe(8);

    for (const href of countryHrefs) {
      const slug = href.replace(/^\/country\//, '').replace(/\/$/, '');
      const country = getCountryBySlug(slug);
      expect(country, `Expected country record for href "${href}"`).toBeDefined();
    }
  });
});
