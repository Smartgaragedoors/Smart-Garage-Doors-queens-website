import { useEffect } from 'react';
import { buildCanonical } from '../../config/canonical';

/**
 * Sets <html lang> for the page and adds hreflang alternates to <head>.
 * The prerender snapshots the live DOM, so both land in the static HTML.
 * Audit 2026-12-01: the Spanish page shipped <html lang="en"> (only a wrapper
 * div said "es") and no hreflang pairs.
 *
 * Use on BOTH sides of a language pair with the same `alternates` list.
 */
export interface LanguageAlternate {
  hreflang: string; // 'es' | 'en' | 'x-default'
  path: string;     // site path, e.g. '/garage-door-repair/'
}

export default function LanguageAlternates({ lang, alternates }: { lang: string; alternates: LanguageAlternate[] }) {
  useEffect(() => {
    const root = document.documentElement;
    const previousLang = root.getAttribute('lang') || 'en';
    root.setAttribute('lang', lang);

    document.head.querySelectorAll('link[data-hreflang]').forEach((el) => el.remove());
    const links = alternates.map((a) => {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = a.hreflang;
      link.href = buildCanonical(a.path);
      link.setAttribute('data-hreflang', '');
      document.head.appendChild(link);
      return link;
    });

    return () => {
      root.setAttribute('lang', previousLang);
      links.forEach((l) => l.remove());
    };
  }, [lang, alternates]);

  return null;
}

/** The Spanish repair page and its English counterpart. */
export const REPAIR_LANGUAGE_PAIR: LanguageAlternate[] = [
  { hreflang: 'es', path: '/reparacion-de-puertas-de-garaje/' },
  { hreflang: 'en', path: '/garage-door-repair/' },
  { hreflang: 'x-default', path: '/garage-door-repair/' },
];
