// トップページの数字カードと年表グラフのためのデータを、ビルド時に集計する
import type { CollectionEntry } from 'astro:content';
import { profile, ui, type Lang } from '../data/profile';
import { formatDate, formatYearMonth, isoDate } from './format';

/** 年表の左端。これより前の出来事は年表に出さない（経歴の一覧には出る） */
const START = '2022-07';

export type LaneId = 'articles' | 'certifications' | 'press' | 'activities' | 'career';
export type MarkKind = 'tech' | 'idea' | 'certification' | 'press' | 'activity' | 'career';

export type Mark = {
  kind: MarkKind;
  /** 左端からの位置（%） */
  x: number;
  /** 同じ月の中で下から何番目か（0始まり） */
  level: number;
  label: string;
  /** ラベルの言語がページと違うときに指定する */
  lang?: Lang;
};

export type Lane = { id: LaneId; marks: Mark[]; height: number };

const monthIndex = (yearMonth: string) => {
  const [year, month] = yearMonth.split('-').map(Number);
  return year * 12 + month - 1;
};

/** START から今月まで（日本時間）の 'YYYY-MM' の一覧 */
export function monthsUntil(now: Date): string[] {
  const first = monthIndex(START);
  const last = monthIndex(isoDate(now).slice(0, 7));
  return Array.from({ length: last - first + 1 }, (_, i) => {
    const n = first + i;
    return `${Math.floor(n / 12)}-${String((n % 12) + 1).padStart(2, '0')}`;
  });
}

type Item = { yearMonth: string; kind: MarkKind; label: string; lang?: Lang };

export function buildTimeline(
  lang: Lang,
  data: {
    articles: CollectionEntry<'articles'>[];
    activities: CollectionEntry<'activities'>[];
    press: CollectionEntry<'press'>[];
  },
  now: Date,
) {
  const months = monthsUntil(now);
  const position = new Map(months.map((m, i) => [m, ((i + 0.5) / months.length) * 100]));
  const month = (date: Date) => isoDate(date).slice(0, 7);
  const dated = (date: Date, text: string) => `${formatDate(date, lang)}　${text}`;
  const monthly = (yearMonth: string, text: string) =>
    `${formatYearMonth(yearMonth, lang)}　${text}`;

  const lane = (id: LaneId, items: Item[]): Lane => {
    const stacked = new Map<string, number>();
    const marks = items
      .filter((item) => position.has(item.yearMonth))
      .sort((a, b) => a.yearMonth.localeCompare(b.yearMonth))
      .map(({ yearMonth, ...item }) => {
        const level = stacked.get(yearMonth) ?? 0;
        stacked.set(yearMonth, level + 1);
        return { ...item, level, x: position.get(yearMonth)! };
      });
    return { id, marks, height: Math.max(1, ...stacked.values()) };
  };

  const lanes: Lane[] = [
    lane(
      'articles',
      data.articles.map(({ data: a }) => ({
        yearMonth: month(a.publishedAt),
        kind: a.type ?? 'tech',
        label: dated(a.publishedAt, a.title[lang]),
        lang: lang === 'en' && !a.translated ? 'ja' : undefined,
      })),
    ),
    lane(
      'certifications',
      profile.certifications.flatMap((c): Item[] => [
        { yearMonth: c.date, kind: 'certification', label: monthly(c.date, c.name) },
        ...(c.firstDate
          ? [
              {
                yearMonth: c.firstDate,
                kind: 'certification' as const,
                label: monthly(c.firstDate, `${c.name} (${ui.firstAcquired[lang]})`),
              },
            ]
          : []),
      ]),
    ),
    lane(
      'press',
      // 報道のタイトルは掲載時の表記（日本語）のまま
      data.press.map(({ data: p }) => ({
        yearMonth: month(p.date),
        kind: 'press',
        label: dated(p.date, `${p.outlet}：${p.title}`),
        lang: lang === 'en' ? 'ja' : undefined,
      })),
    ),
    lane(
      'activities',
      data.activities.map(({ data: a }) => ({
        yearMonth: month(a.date),
        kind: 'activity',
        label: a.period ? `${a.period[lang]}　${a.title[lang]}` : dated(a.date, a.title[lang]),
      })),
    ),
    lane(
      'career',
      profile.career.map((c) => ({
        yearMonth: c.date,
        kind: 'career',
        label: monthly(c.date, c.title[lang]),
      })),
    ),
  ];

  // 年の目盛り（1月の位置）
  const years = months
    .filter((m) => m.endsWith('-01'))
    .map((m) => ({ year: m.slice(0, 4), x: position.get(m)! }));

  return { months, lanes, years };
}
