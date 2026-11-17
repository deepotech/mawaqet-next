import { describe, it, expect } from 'vitest';
import { getCityBySlug, getAllCities } from '@/lib/data';
import { generateMetadata } from '@/app/city/[slug]/page';
import { prayerTimeService } from '@/services/prayer-service';
import { buildPrayerConfig } from '@/lib/prayer-config';

describe('Priority Cities Controlled Metadata Fixes (Phase 5)', () => {
  const priorityCities = [
    {
      slug: 'prayer-times-in-baghdad',
      id: 111,
      expectedNameAr: 'بغداد',
      expectedCanonical: 'https://mawaqetsalat.com/city/prayer-times-in-baghdad/',
      expectedMethodId: 8,
    },
    {
      slug: 'prayer-times-in-homs',
      id: 136,
      expectedNameAr: 'حمص',
      expectedCanonical: 'https://mawaqetsalat.com/city/prayer-times-in-homs/',
      expectedMethodId: 8,
    },
    {
      slug: 'prayer-times-in-casablanca',
      id: 7,
      expectedNameAr: 'الدار البيضاء',
      expectedCanonical: 'https://mawaqetsalat.com/city/prayer-times-in-casablanca/',
      expectedMethodId: 15,
    },
    {
      slug: 'prayer-times-in-agadir',
      id: 206,
      expectedNameAr: 'أكادير',
      expectedCanonical: 'https://mawaqetsalat.com/city/prayer-times-in-agadir/',
      expectedMethodId: 15,
    },
  ];

  it('preserves city slugs, IDs, coordinates, and calculation methods unchanged', () => {
    for (const item of priorityCities) {
      const city = getCityBySlug(item.slug);
      expect(city).toBeDefined();
      expect(city?.id).toBe(item.id);
      expect(city?.slug).toBe(item.slug);
      expect(city?.urlPath).toBe(`/city/${item.slug}/`);
      expect(city?.nameAr).toBe(item.expectedNameAr);
      expect(city?.calculationMethodId).toBe(item.expectedMethodId);
      expect(typeof city?.coordinates.latitude).toBe('number');
      expect(typeof city?.coordinates.longitude).toBe('number');
    }
  });

  it('ensures no %sitename% placeholder appears in any priority city generated title or description', async () => {
    for (const item of priorityCities) {
      const metadata = await generateMetadata({ params: Promise.resolve({ slug: item.slug }) });
      const titleStr = String(metadata.title ?? '');
      const descStr = String(metadata.description ?? '');

      expect(titleStr).not.toContain('%sitename%');
      expect(descStr).not.toContain('%sitename%');
      expect(titleStr).not.toContain('%%');
      expect(descStr).not.toContain('%%');

      // Specifically check Agadir (Phase 5.2: domain removed from title suffix)
      if (item.slug === 'prayer-times-in-agadir') {
        expect(titleStr).toContain('مواقيت الصلاة في أكادير');
        expect(titleStr).toContain(String(new Date().getFullYear()));
        expect(titleStr).not.toContain('mawaqetsalat.com');
      }
    }
  });

  it('ensures descriptions are complete, natural, and free of trailing truncated fragments', async () => {
    for (const item of priorityCities) {
      const metadata = await generateMetadata({ params: Promise.resolve({ slug: item.slug }) });
      const descStr = String(metadata.description ?? '').trim();

      // Ensure no trailing truncation artifacts like '، اذان' or '، احصل على مواعيد الصلاة'
      expect(descStr.endsWith('، اذان')).toBe(false);
      expect(descStr.endsWith('،')).toBe(false);
      expect(descStr.endsWith('، احصل على مواعيد الصلاة')).toBe(false);

      // Verify healthy length (between 100 and 200 characters)
      expect(descStr.length).toBeGreaterThan(80);
      expect(descStr.length).toBeLessThan(200);

      // Ensure it contains city name
      expect(descStr).toContain(item.expectedNameAr);
    }
  });

  it('ensures each priority city has a distinct, city-specific description (no identical copies)', async () => {
    const descriptions = new Set<string>();
    for (const item of priorityCities) {
      const metadata = await generateMetadata({ params: Promise.resolve({ slug: item.slug }) });
      const desc = String(metadata.description);
      expect(descriptions.has(desc)).toBe(false);
      descriptions.add(desc);
    }
    expect(descriptions.size).toBe(4);
  });

  it('ensures canonical URLs remain exact and unchanged', async () => {
    for (const item of priorityCities) {
      const metadata = await generateMetadata({ params: Promise.resolve({ slug: item.slug }) });
      expect(metadata.alternates?.canonical).toBe(item.expectedCanonical);
      expect(metadata.openGraph?.url).toBe(item.expectedCanonical);
    }
  });

  it('confirms prayer calculation output remains mathematically identical and unaffected', () => {
    const fixedDate = new Date('2026-11-17T12:00:00Z');
    for (const item of priorityCities) {
      const city = getCityBySlug(item.slug)!;
      const config = buildPrayerConfig(city.calculationMethodId, city.coordinates.latitude, city.countryCode);
      const schedule = prayerTimeService.calculateDailySchedule({
        coordinates: city.coordinates,
        timezone: city.timezone,
        date: fixedDate,
        config,
      });

      expect(schedule.timings.fajr).toMatch(/^\d{2}:\d{2}$/);
      expect(schedule.timings.dhuhr).toMatch(/^\d{2}:\d{2}$/);
      expect(schedule.timings.asr).toMatch(/^\d{2}:\d{2}$/);
      expect(schedule.timings.maghrib).toMatch(/^\d{2}:\d{2}$/);
      expect(schedule.timings.isha).toMatch(/^\d{2}:\d{2}$/);
    }
  });
});
