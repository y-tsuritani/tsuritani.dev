import { defineCollection, type Loader } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';
import { fetchZennArticles } from './lib/zenn';

/**
 * Zenn の記事をビルド時に取得するローダー（API、だめなら RSS）。
 * 取得に失敗してもビルドは通す。その場合はストアを消さないので、
 * キャッシュがあれば前回のデータ、なければ空の一覧になる。
 */
const zennLoader: Loader = {
  name: 'zenn',
  load: async ({ store, logger, parseData, generateDigest }) => {
    let articles;
    try {
      articles = await fetchZennArticles((message) => logger.warn(message));
    } catch (error) {
      logger.warn(`Zenn の記事を取得できませんでした。前回のデータか空の一覧を使います: ${error}`);
      return;
    }
    store.clear();
    for (const article of articles) {
      const data = await parseData({ id: article.id, data: article });
      store.set({ id: article.id, data, digest: generateDigest(data) });
    }
    logger.info(`Zenn の記事を ${articles.length} 件取得しました`);
  },
};

const articles = defineCollection({
  loader: zennLoader,
  schema: z.object({
    id: z.string(),
    title: z.object({ ja: z.string(), en: z.string() }),
    url: z.object({ ja: z.url(), en: z.url() }),
    translated: z.boolean(),
    publishedAt: z.coerce.date(),
    emoji: z.string().optional(),
    likes: z.number().int().nonnegative().optional(),
  }),
});

// 活動履歴。終わったものだけを載せる（AGENTS.md の公開ルール）
const activities = defineCollection({
  loader: file('src/data/activities.yaml'),
  schema: z.object({
    date: z.coerce.date(),
    // 継続中の活動など、日付の代わりに期間を表示したいとき（例：2026年〜）。並び順には date を使う
    period: z.object({ ja: z.string(), en: z.string() }).optional(),
    type: z.enum(['talk', 'lt', 'workshop', 'demo', 'writing', 'community']),
    title: z.object({ ja: z.string(), en: z.string() }),
    event: z.object({ ja: z.string(), en: z.string() }).optional(),
    url: z.url().optional(),
  }),
});

// 報道・メディア掲載。タイトルと媒体名は掲載時の表記のまま（翻訳しない）
const press = defineCollection({
  loader: file('src/data/press.yaml'),
  schema: z.object({
    date: z.coerce.date(),
    title: z.string(),
    outlet: z.string(),
    kind: z.enum(['press-release', 'news', 'interview', 'tv']),
    url: z.url(),
  }),
});

export const collections = { articles, activities, press };
