import { XMLParser } from 'fast-xml-parser';

export const ZENN_USER = 'kanaotto';
export const ZENN_PROFILE_URL = `https://zenn.dev/${ZENN_USER}`;
const ZENN_ORIGIN = 'https://zenn.dev';
const FEED_URL = `${ZENN_PROFILE_URL}/feed`;
// 非公開の API。仕様は公開されておらず、予告なく変わる可能性がある（#17）
const ARTICLES_API_URL = `${ZENN_ORIGIN}/api/articles?username=${ZENN_USER}&order=latest`;
// ページ送りが止まらないときの上限（1ページ48件程度なので、十分に大きい）
const MAX_PAGES = 20;
const TIMEOUT_MS = 10_000;

export type ZennArticle = {
  id: string;
  title: { ja: string; en: string };
  url: { ja: string; en: string };
  /** Zenn が英語版を作っているか。false のときは英語版サイトでも日本語の記事を出す */
  translated: boolean;
  publishedAt: Date;
  /** 記事の種類。RSS から取ったときはない */
  type?: 'tech' | 'idea';
  /** RSS から取ったときはない */
  emoji?: string;
  likes?: number;
};

/**
 * Zenn の記事の一覧を返す。
 * まず非公開の API（全件、英語のタイトル、いいね数付き）を使い、失敗したら RSS（最新20件、日本語だけ）に戻す。
 * どちらも失敗したときは例外を投げる。呼び出し側でビルドを落とさないように扱う。
 */
export async function fetchZennArticles(
  log: (message: string) => void = () => {},
): Promise<ZennArticle[]> {
  try {
    return await fetchFromApi();
  } catch (error) {
    log(`Zenn の API から記事を取得できませんでした。RSS に切り替えます: ${error}`);
    return await fetchFromRss();
  }
}

type ApiArticle = {
  slug: string;
  title: string;
  path: string;
  article_type?: string;
  emoji: string;
  liked_count: number;
  published_at: string;
};

async function fetchApiPages(locale?: 'en'): Promise<ApiArticle[]> {
  const articles: ApiArticle[] = [];
  let page: number | null = 1;
  for (let i = 0; page && i < MAX_PAGES; i++) {
    const url = `${ARTICLES_API_URL}&page=${page}${locale ? `&locale=${locale}` : ''}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}（${url}）`);
    }
    const body = (await res.json()) as { articles?: ApiArticle[]; next_page?: number | null };
    if (!Array.isArray(body.articles)) {
      throw new Error('レスポンスに articles がありません');
    }
    articles.push(...body.articles);
    page = body.next_page ?? null;
  }
  return articles;
}

async function fetchFromApi(): Promise<ZennArticle[]> {
  const [ja, en] = await Promise.all([fetchApiPages(), fetchApiPages('en')]);
  const enTitles = new Map(en.map((a) => [a.slug, a.title]));

  return ja.flatMap((a) => {
    const publishedAt = new Date(a.published_at);
    if (!a.slug || !a.title || !a.path || Number.isNaN(publishedAt.getTime())) {
      return [];
    }
    const url = `${ZENN_ORIGIN}${a.path}`;
    const enTitle = enTitles.get(a.slug);
    // 英語のタイトルが日本語と同じなら、まだ翻訳されていないとみなす
    const translated = Boolean(enTitle) && enTitle !== a.title;
    return [
      {
        id: a.slug,
        title: { ja: a.title, en: translated ? enTitle! : a.title },
        url: { ja: url, en: translated ? `${url}?locale=en` : url },
        translated,
        publishedAt,
        type: a.article_type === 'tech' || a.article_type === 'idea' ? a.article_type : undefined,
        emoji: a.emoji || undefined,
        likes: Number.isInteger(a.liked_count) ? a.liked_count : undefined,
      },
    ];
  });
}

type RssItem = {
  title?: string;
  link?: string;
  guid?: string;
  pubDate?: string;
};

/** Zenn の RSS（最新20件、日本語のタイトルだけ）から記事の一覧を作る */
async function fetchFromRss(): Promise<ZennArticle[]> {
  const res = await fetch(FEED_URL, { signal: AbortSignal.timeout(TIMEOUT_MS) });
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
    const title = String(item.title);
    return [
      {
        id,
        title: { ja: title, en: title },
        url: { ja: url, en: url },
        translated: false,
        publishedAt,
      },
    ];
  });
}
