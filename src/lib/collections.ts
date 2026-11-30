import { getCollection } from 'astro:content';

type Dated = { data: { date: Date } };
const byDateDesc = (a: Dated, b: Dated) => b.data.date.getTime() - a.data.date.getTime();

/** Zenn の記事（新しい順） */
export async function getArticles() {
  const entries = await getCollection('articles');
  return entries.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

/** 活動履歴（新しい順） */
export async function getActivities() {
  return (await getCollection('activities')).sort(byDateDesc);
}

/** 報道・掲載（新しい順） */
export async function getPress() {
  return (await getCollection('press')).sort(byDateDesc);
}
