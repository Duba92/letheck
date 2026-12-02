import type { Language } from '../../src/types/letcheck.ts';

export function t(lang: Language, en: string, om: string): string {
  return lang === 'om' ? om : en;
}
