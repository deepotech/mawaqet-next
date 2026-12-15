import { describe, it, expect } from 'vitest';
import { getCityBySlug } from '@/lib/data';
import { generateMetadata } from '@/app/city/[slug]/page';

describe('Phase 8.2 — Three-City SEO Metadata Implementation', () => {
  const threeCities = [
    {
      slug: 'prayer-times-in-mohammedia',
      id: 208,
      expectedMethodId: 15,
      expectedCanonical: 'https://mawaqetsalat.com/city/prayer-times-in-mohammedia/',
      expectedSeoTitle: 'توقيت الصلاة في المحمدية اليوم',
      expectedSeoDescription:
        'توقيت الصلاة في المحمدية اليوم مع مواعيد أذان الفجر والظهر والعصر والمغرب والعشاء، والعد التنازلي للصلاة القادمة وجدول مواقيت الصلاة الشهري.',
    },
    {
      slug: 'prayer-times-in-aleppo',
      id: 135,
      expectedMethodId: 8,
      expectedCanonical: 'https://mawaqetsalat.com/city/prayer-times-in-aleppo/',
      expectedSeoTitle: 'مواقيت الصلاة في حلب اليوم',
      expectedSeoDescription:
        'أوقات الصلاة في حلب اليوم، مع مواعيد أذان الفجر والظهر والعصر والمغرب والعشاء، والعد التنازلي للصلاة القادمة وجدول مواقيت الصلاة الشهري.',
    },
    {
      slug: 'prayer-times-in-tartus',
      id: 137,
      expectedMethodId: 8,
      expectedCanonical: 'https://mawaqetsalat.com/city/prayer-times-in-tartus/',
      expectedSeoTitle: 'مواقيت الصلاة في طرطوس اليوم',
      expectedSeoDescription:
        'مواقيت الصلاة في طرطوس اليوم، مع مواعيد أذان الفجر والظهر والعصر والمغرب والعشاء، والوقت المتبقي للصلاة القادمة والجدول الشهري للمواقيت.',
    },
  ] as const;

  it('verifies exact approved seoTitle, seoDescription, IDs, and calculationMethodIds for the three cities', () => {
    for (const item of threeCities) {
      const city = getCityBySlug(item.slug);
      expect(city).toBeDefined();
      expect(city?.id).toBe(item.id);
      expect(city?.slug).toBe(item.slug);
      expect(city?.calculationMethodId).toBe(item.expectedMethodId);
      expect(city?.seoTitle).toBe(item.expectedSeoTitle);
      expect(city?.seoDescription).toBe(item.expectedSeoDescription);
    }
  });

  it('verifies generated metadata appends the year once, preserves canonicals, and has no placeholders or unsupported claims', async () => {
    const year = String(new Date().getFullYear());

    for (const item of threeCities) {
      const metadata = await generateMetadata({
        params: Promise.resolve({ slug: item.slug }),
      });

      const title = String(metadata.title ?? '');
      const description = String(metadata.description ?? '');
      const canonical = String(metadata.alternates?.canonical ?? '');

      expect(title).toBe(`${item.expectedSeoTitle} ${year}`);
      expect(title.split(year).length - 1).toBe(1);
      expect(description).toBe(item.expectedSeoDescription);
      expect(canonical).toBe(item.expectedCanonical);

      expect(title).not.toContain('%sitename%');
      expect(description).not.toContain('%sitename%');

      expect(description.endsWith('، اذان')).toBe(false);
      expect(description.endsWith('،')).toBe(false);

      expect(description).not.toMatch(/pdf|تحميل/i);
      expect(description).not.toMatch(/وزارة الأوقاف|الوقف الشيعي|الوقف السني|معتمد من|رسمياً/);
    }
  });

  it('preserves Baghdad and Homs metadata and calculation methods unchanged', async () => {
    const preserved = [
      {
        slug: 'prayer-times-in-baghdad',
        id: 111,
        methodId: 8,
        canonical: 'https://mawaqetsalat.com/city/prayer-times-in-baghdad/',
        seoTitle: 'مواقيت الصلاة في بغداد',
        seoDescription:
          'مواقيت الصلاة اليوم في بغداد لجميع الصلوات: الفجر، الظهر، العصر، المغرب، والعشاء. تابع مواعيد الأذان بدقة مع العد التنازلي للصلاة القادمة وجدول الصلوات الشهري.',
      },
      {
        slug: 'prayer-times-in-homs',
        id: 136,
        methodId: 8,
        canonical: 'https://mawaqetsalat.com/city/prayer-times-in-homs/',
        seoTitle: 'مواقيت الصلاة في حمص',
        seoDescription:
          'جدول مواقيت الصلاة في حمص اليوم مع موعد أذان الفجر، الظهر، العصر، المغرب، والعشاء. يشمل الوقت المتبقي للأذان القادم والتقويم الشهري الكامل لمواقيت الصلاة.',
      },
    ] as const;

    for (const item of preserved) {
      const city = getCityBySlug(item.slug);
      expect(city?.id).toBe(item.id);
      expect(city?.calculationMethodId).toBe(item.methodId);
      expect(city?.seoTitle).toBe(item.seoTitle);
      expect(city?.seoDescription).toBe(item.seoDescription);

      const metadata = await generateMetadata({
        params: Promise.resolve({ slug: item.slug }),
      });
      expect(metadata.alternates?.canonical).toBe(item.canonical);
      expect(metadata.description).toBe(item.seoDescription);
    }
  });

  it('preserves a representative unrelated city record (Casablanca) unchanged', async () => {
    const casablanca = getCityBySlug('prayer-times-in-casablanca');
    expect(casablanca).toBeDefined();
    expect(casablanca?.id).toBe(7);
    expect(casablanca?.calculationMethodId).toBe(15);
    expect(casablanca?.seoTitle).toBe('مواقيت الصلاة في الدار البيضاء');
    expect(casablanca?.seoDescription).toBe(
      'مواقيت الصلاة اليوم في الدار البيضاء مع موعد الشروق والصلوات الخمس بدقة. يتضمن موعد الأذان القادم بالعد التنازلي وجدولاً شهرياً لمواقيت الصلاة والتاريخ الهجري.'
    );

    const metadata = await generateMetadata({
      params: Promise.resolve({ slug: 'prayer-times-in-casablanca' }),
    });
    expect(metadata.alternates?.canonical).toBe(
      'https://mawaqetsalat.com/city/prayer-times-in-casablanca/'
    );
  });
});
