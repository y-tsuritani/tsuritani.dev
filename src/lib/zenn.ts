import { XMLParser } from 'fast-xml-parser';

export const ZENN_USER = 'kanaotto';
export const ZENN_PROFILE_URL = `https://zenn.dev/${ZENN_USER}`;
const FEED_URL = `${ZENN_PROFILE_URL}/feed`;

export type ZennArticle = {
  id: string;
  title: string;
  url: string;
  publishedAt: Date;
};

type RssItem = {
  title?: string;
  link?: string;
  guid?: string;
  pubDate?: string;
};

/**
 * Zenn の RSS（最新20件）を取得して、記事の一覧を返す。
 * 取得や解析に失敗したときは例外を投げる。呼び出し側でビルドを落とさないように扱う。
 */
export async function fetchZennArticles(): Promise<ZennArticle[]> {
  const res = await fetch(FEED_URL, { signal: AbortSignal.timeout(10_000) });
  if (!res.ok) {
    throw new Error(`Zenn の RSS の取得に失敗しました（HTTP ${res.status}）`);
  }

  const parser = new XMLParser({ isArray: (name) => name === 'item' });
  const xml = parser.parse(await res.text());
  const items: RssItem[] = xml?.rss?.channel?.item ?? [];

  return items.flatMap((item) => {
    const url = item.link ?? item.guid;
    const publishedAt = item.pubDate ? new Date(item.pubDate) : undefined;
    if (!item.title || !url || !publishedAt || Number.isNaN(publishedAt.getTime())) {
      return [];
    }
    // URL の最後の部分（記事の slug）を ID にする
    const id = new URL(url).pathname.split('/').filter(Boolean).at(-1) ?? url;
    return [{ id, title: String(item.title), url, publishedAt }];
  });
}
