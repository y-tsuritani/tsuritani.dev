import type { Lang } from '../data/profile';

const formatters: Record<Lang, Intl.DateTimeFormat> = {
  ja: new Intl.DateTimeFormat('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'Asia/Tokyo',
  }),
  en: new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'Asia/Tokyo',
  }),
};

/** 表示用の日付（ja: 2026/11/24、en: Nov 24, 2026）。日本時間で表示する */
export function formatDate(date: Date, lang: Lang): string {
  return formatters[lang].format(date);
}

/** <time datetime> 用の YYYY-MM-DD（日本時間） */
export function isoDate(date: Date): string {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo' }).format(date);
}
