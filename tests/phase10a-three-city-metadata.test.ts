import { describe, it, expect } from 'vitest';
import { getCityBySlug } from '@/lib/data';
import { generateMetadata } from '@/app/city/[slug]/page';

describe('Phase 10A — Three-City Metadata Pilot Implementation', () => {
  const pilotCities = [
    {
      slug: 'prayer-times-in-oujda',
      id: 232,
      countryCode: 'MA',
      timezone: 'Africa/Casablanca',
      latitude: 34.69001304,
      longitude: -1.909971559,
      expectedMethodId: 15,
      expectedUrlPath: '/city/prayer-times-in-oujda/',
      expectedCanonical: 'https://mawaqetsalat.com/city/prayer-times-in-oujda/',
      expectedSeoTitle: 'توقيت الصلاة في وجدة اليوم',
      expectedSeoDescription:
        'توقيت الصلاة في وجدة اليوم مع مواعيد أذان الفجر والظهر والعصر والمغرب والعشاء، والعد التنازلي للصلاة القادمة وجدول مواقيت الصلاة الشهري.',
    },
    {
      slug: 'prayer-times-in-berkane',
      id: 210,
      countryCode: 'MA',
      timezone: 'Africa/Casablanca',
      latitude: 34.9266755,
      longitude: -2.3294087,
      expectedMethodId: 15,
      expectedUrlPath: '/city/prayer-times-in-berkane/',
      expectedCanonical: 'https://mawaqetsalat.com/city/prayer-times-in-berkane/',
      expectedSeoTitle: 'توقيت الصلاة في بركان اليوم',
      expectedSeoDescription:
        'توقيت الصلاة في بركان اليوم، مع مواعيد أذان الفجر والظهر والعصر والمغرب والعشاء، والوقت المتبقي للصلاة القادمة وجدول مواقيت الصلاة الشهري.',
    },
    {
      slug: 'prayer-times-in-hama',
      id: 139,
      countryCode: 'SY',
      timezone: 'Asia/Damascus',
      latitude: 35.1343368,
      longitude: 36.7496276,
      expectedMethodId: 8,
      expectedUrlPath: '/city/prayer-times-in-hama/',
      expectedCanonical: 'https://mawaqetsalat.com/city/prayer-times-in-hama/',
      expectedSeoTitle: 'مواقيت الصلاة في حماة اليوم',
      expectedSeoDescription:
        'أوقات الصلاة في حماة اليوم، مع مواعيد أذان الفجر والظهر والعصر والمغرب والعشاء، والعد التنازلي للصلاة القادمة والجدول الشهري للمواقيت.',
    },
  ] as const;

  it('verifies exact approved seoTitle, seoDescription, and unchanged sensitive fields for the three pilot cities', () => {
    for (const item of pilotCities) {
      const city = getCityBySlug(item.slug);
      expect(city).toBeDefined();
      expect(city?.id).toBe(item.id);
      expect(city?.slug).toBe(item.slug);
      expect(city?.countryCode).toBe(item.countryCode);
      expect(city?.urlPath).toBe(item.expectedUrlPath);
      expect(city?.timezone).toBe(item.timezone);
      expect(city?.calculationMethodId).toBe(item.expectedMethodId);
      expect(city?.coordinates.latitude).toBe(item.latitude);
      expect(city?.coordinates.longitude).toBe(item.longitude);
      expect(city?.seoTitle).toBe(item.expectedSeoTitle);
      expect(city?.seoDescription).toBe(item.expectedSeoDescription);
    }
  });

  it('verifies generated metadata appends the year once, keeps canonicals, and avoids placeholders or unsupported claims', async () => {
    const year = String(new Date().getFullYear());

    for (const item of pilotCities) {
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

  it('preserves all eight regression cities unchanged (metadata, canonicals, methods, coordinates, timezones)', async () => {
    const regressionCities = [
      {
        slug: 'prayer-times-in-baghdad',
        id: 111,
        methodId: 8,
        timezone: 'Asia/Baghdad',
        latitude: 33.3386485,
        longitude: 44.39386877,
        canonical: 'https://mawaqetsalat.com/city/prayer-times-in-baghdad/',
        seoTitle: 'مواقيت الصلاة في بغداد',
        seoDescription:
          'مواقيت الصلاة اليوم في بغداد لجميع الصلوات: الفجر، الظهر، العصر، المغرب، والعشاء. تابع مواعيد الأذان بدقة مع العد التنازلي للصلاة القادمة وجدول الصلوات الشهري.',
      },
      {
        slug: 'prayer-times-in-homs',
        id: 136,
        methodId: 8,
        timezone: 'Asia/Damascus',
        latitude: 34.7333334,
        longitude: 36.7166667,
        canonical: 'https://mawaqetsalat.com/city/prayer-times-in-homs/',
        seoTitle: 'مواقيت الصلاة في حمص',
        seoDescription:
          'جدول مواقيت الصلاة في حمص اليوم مع موعد أذان الفجر، الظهر، العصر، المغرب، والعشاء. يشمل الوقت المتبقي للأذان القادم والتقويم الشهري الكامل لمواقيت الصلاة.',
      },
      {
        slug: 'prayer-times-in-casablanca',
        id: 7,
        methodId: 15,
        timezone: 'Africa/Casablanca',
        latitude: 33.59997622,
        longitude: -7.616367433,
        canonical: 'https://mawaqetsalat.com/city/prayer-times-in-casablanca/',
        seoTitle: 'مواقيت الصلاة في الدار البيضاء',
        seoDescription:
          'مواقيت الصلاة اليوم في الدار البيضاء مع موعد الشروق والصلوات الخمس بدقة. يتضمن موعد الأذان القادم بالعد التنازلي وجدولاً شهرياً لمواقيت الصلاة والتاريخ الهجري.',
      },
      {
        slug: 'prayer-times-in-agadir',
        id: 206,
        methodId: 15,
        timezone: 'Africa/Casablanca',
        latitude: 30.43998822,
        longitude: -9.620043581,
        canonical: 'https://mawaqetsalat.com/city/prayer-times-in-agadir/',
        seoTitle: 'مواقيت الصلاة في أكادير',
        seoDescription:
          'أوقات الصلاة اليومية في أكادير لمواعيد أذان الفجر والظهر والعصر والمغرب والعشاء. تابع موعد الصلاة القادمة لحظة بلحظة مع جدول مواقيت الصلاة الشهري الكامل.',
      },
      {
        slug: 'prayer-times-in-mohammedia',
        id: 208,
        methodId: 15,
        timezone: 'Africa/Casablanca',
        latitude: 33.6958383,
        longitude: -7.3893292,
        canonical: 'https://mawaqetsalat.com/city/prayer-times-in-mohammedia/',
        seoTitle: 'توقيت الصلاة في المحمدية اليوم',
        seoDescription:
          'توقيت الصلاة في المحمدية اليوم مع مواعيد أذان الفجر والظهر والعصر والمغرب والعشاء، والعد التنازلي للصلاة القادمة وجدول مواقيت الصلاة الشهري.',
      },
      {
        slug: 'prayer-times-in-aleppo',
        id: 135,
        methodId: 8,
        timezone: 'Asia/Damascus',
        latitude: 36.22997072,
        longitude: 37.1700203,
        canonical: 'https://mawaqetsalat.com/city/prayer-times-in-aleppo/',
        seoTitle: 'مواقيت الصلاة في حلب اليوم',
        seoDescription:
          'أوقات الصلاة في حلب اليوم، مع مواعيد أذان الفجر والظهر والعصر والمغرب والعشاء، والعد التنازلي للصلاة القادمة وجدول مواقيت الصلاة الشهري.',
      },
      {
        slug: 'prayer-times-in-tartus',
        id: 137,
        methodId: 8,
        timezone: 'Asia/Damascus',
        latitude: 34.88463448,
        longitude: 35.88658405,
        canonical: 'https://mawaqetsalat.com/city/prayer-times-in-tartus/',
        seoTitle: 'مواقيت الصلاة في طرطوس اليوم',
        seoDescription:
          'مواقيت الصلاة في طرطوس اليوم، مع مواعيد أذان الفجر والظهر والعصر والمغرب والعشاء، والوقت المتبقي للصلاة القادمة والجدول الشهري للمواقيت.',
      },
      {
        slug: 'prayer-times-in-rabat',
        id: 8,
        methodId: 15,
        timezone: 'Africa/Casablanca',
        latitude: 34.02529909,
        longitude: -6.83613082,
        canonical: 'https://mawaqetsalat.com/city/prayer-times-in-rabat/',
        seoTitle: 'مواقيت الصلاة في الرباط',
        seoDescription:
          'مواقيت الصلاة في الرباط, حصة مواقيت الصلاة الشهرية بمدينة الرباط، مواعيد و مواقيت الصلاة والاذان اليوم في الرباط، احصل على مواعيد الصلاة الفجر، اذان الظهر، اذان',
      },
    ] as const;

    for (const item of regressionCities) {
      const city = getCityBySlug(item.slug);
      expect(city).toBeDefined();
      expect(city?.id).toBe(item.id);
      expect(city?.calculationMethodId).toBe(item.methodId);
      expect(city?.timezone).toBe(item.timezone);
      expect(city?.coordinates.latitude).toBe(item.latitude);
      expect(city?.coordinates.longitude).toBe(item.longitude);
      expect(city?.seoTitle).toBe(item.seoTitle);
      expect(city?.seoDescription).toBe(item.seoDescription);

      const metadata = await generateMetadata({
        params: Promise.resolve({ slug: item.slug }),
      });
      expect(metadata.alternates?.canonical).toBe(item.canonical);
      expect(metadata.description).toBe(item.seoDescription);
    }
  });
});
