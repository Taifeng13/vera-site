import { describe, expect, it } from 'vitest';
import { footerNav, formServices, mainNav, site } from '../../src/data/site';

describe('site data', () => {
  it('uses the owner-confirmed Telegram link everywhere', () => {
    expect(site.telegram).toBe('https://t.me/Vera_Senkevich');
    const telegramLinks = footerNav.filter((item) => item.href.startsWith('https://t.me'));
    expect(telegramLinks).toHaveLength(1);
    expect(telegramLinks[0].href).toBe(site.telegram);
  });

  it('has no Telegram icon assets left in use', () => {
    // Owner instruction 2026-12-23: no Telegram icons, text links only.
    expect(site.telegram).not.toContain('PsySenk');
  });

  it('navigation covers the current site pages without «Лаборатория мыслей»', () => {
    const all = mainNav.flatMap((item) => item.href ?? item.children?.map((c) => c.href) ?? []);
    expect(all).not.toContain('/mind-lab.html');
    expect(all).toContain('/how-i-work.html');
    expect(all).toContain('/contacts.html');
    for (const href of all) {
      expect(href).toMatch(/^\/[a-z-]+\.html$/);
    }
  });

  it('form service values are unique and labels are non-empty', () => {
    const values = formServices.map((s) => s.value);
    expect(new Set(values).size).toBe(values.length);
    for (const service of formServices) {
      expect(service.label.length).toBeGreaterThan(0);
    }
  });
});
