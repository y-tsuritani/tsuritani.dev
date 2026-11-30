// サイトの文言は、日英をセットでこのファイルに置く。
// `Localized` 型で両方の言語を必須にしているので、片方だけ書き忘れると型エラーになる。

export const languages = ['ja', 'en'] as const;
export type Lang = (typeof languages)[number];
export type Localized<T = string> = Record<Lang, T>;

type Affiliation = {
  org: Localized;
  role: Localized;
  url?: string;
};

type Link = {
  label: string;
  url: string;
  handle: string;
};

export const profile = {
  name: { ja: '釣谷 侑司', en: 'Yuji Tsuritani' },
  nameSub: { ja: 'Yuji Tsuritani', en: '釣谷 侑司' },
  role: {
    ja: 'データエンジニア / エンジニアリングマネージャー',
    en: 'Data Engineer / Engineering Manager',
  },
  location: { ja: '富山', en: 'Toyama, Japan' },
  bio: {
    ja: '富山を拠点に、Databricks と Google Cloud でデータ基盤の設計・構築・移行をしています。最近は、セマンティックレイヤーの上で動く AI 分析エージェントづくりと、エンジニア組織のマネジメントに取り組んでいます。',
    en: 'Based in Toyama, Japan, I design, build, and migrate data platforms on Databricks and Google Cloud. Lately I focus on AI analytics agents built on top of a semantic layer, and on managing an engineering team.',
  },
  affiliations: [
    {
      org: { ja: '株式会社ギックス', en: 'GiXo Ltd.' },
      role: {
        ja: 'リードデータエンジニア 兼 エンジニアリングマネージャー',
        en: 'Lead Data Engineer & Engineering Manager',
      },
      url: 'https://www.gixo.jp/',
    },
    {
      // 公式の英語社名がないため、英語版も日本語の正式名称を使い、括弧で説明を添える
      org: { ja: '株式会社富山エアポート', en: '株式会社富山エアポート (Toyama Airport)' },
      role: { ja: 'Chief Data Officer（兼務）', en: 'Chief Data Officer (concurrent)' },
      url: 'https://www.toyama-airport.co.jp/company',
    },
  ],
  links: [
    { label: 'GitHub', url: 'https://github.com/y-tsuritani', handle: 'y-tsuritani' },
    { label: 'Zenn', url: 'https://zenn.dev/kanaotto', handle: '@kanaotto' },
    { label: 'X', url: 'https://x.com/tsunotto', handle: '@tsunotto' },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/yuji-tsuritani-877679399',
      handle: 'Yuji Tsuritani',
    },
  ],
} satisfies {
  name: Localized;
  nameSub: Localized;
  role: Localized;
  location: Localized;
  bio: Localized;
  affiliations: Affiliation[];
  links: Link[];
};

// 画面の見出しなど、プロフィール以外の文言
export const ui = {
  siteTitle: { ja: '釣谷 侑司 | tsuritani.dev', en: 'Yuji Tsuritani | tsuritani.dev' },
  description: {
    ja: '富山を拠点にするデータエンジニア、釣谷侑司のポートフォリオ。データ基盤、AI 分析エージェント、エンジニア組織づくりについての発信と活動をまとめています。',
    en: 'Portfolio of Yuji Tsuritani, a data engineer based in Toyama, Japan. Writing and activities on data platforms, AI analytics agents, and building engineering teams.',
  },
  affiliationsHeading: { ja: '所属', en: 'Affiliations' },
  linksHeading: { ja: 'リンク', en: 'Links' },
  switchLang: { ja: 'English', en: '日本語' },
  avatarAlt: {
    ja: '釣谷侑司のアイコン（メガネをかけたアルパカのイラスト）',
    en: 'Avatar of Yuji Tsuritani: an illustration of an alpaca wearing glasses',
  },
  siteNameShort: { ja: '釣谷 侑司', en: 'Yuji Tsuritani' },
  navLabel: { ja: 'サイト内のページ', en: 'Site pages' },
  viewAll: { ja: 'すべて見る', en: 'View all' },

  // 記事（Zenn）
  articlesHeading: { ja: '記事', en: 'Articles' },
  articlesDescription: {
    ja: 'Zenn に書いた技術記事の一覧です（最新20件）。',
    en: 'Technical articles I have written on Zenn (latest 20).',
  },
  articlesJapaneseOnly: {
    ja: '',
    en: 'All articles are written in Japanese.',
  },
  articlesEmpty: {
    ja: '記事を取得できませんでした。Zenn で直接ご覧ください。',
    en: 'Could not load the articles. Please see them on Zenn.',
  },
  articlesAllOnZenn: { ja: 'すべての記事を Zenn で見る', en: 'See all articles on Zenn' },

  // 活動履歴
  activitiesHeading: { ja: '活動', en: 'Activities' },
  activitiesDescription: {
    ja: '登壇、執筆、ワークショップ、コミュニティ活動などの記録です。',
    en: 'Talks, writing, workshops, and community activities.',
  },
  activitiesEmpty: { ja: 'まだ掲載している活動はありません。', en: 'No activities yet.' },

  // 報道・掲載
  pressHeading: { ja: '報道・掲載', en: 'Press' },
  pressDescription: {
    ja: '報道、プレスリリース、メディアへの掲載です。',
    en: 'News coverage, press releases, and media appearances.',
  },
  pressJapaneseOnly: {
    ja: '',
    en: 'Titles are shown as originally published, mostly in Japanese.',
  },
  pressEmpty: { ja: 'まだ掲載している記事はありません。', en: 'No press coverage yet.' },
} satisfies Record<string, Localized>;

// 種別のラベル。content.config.ts の enum と対応させる
export const activityTypeLabel = {
  talk: { ja: '登壇', en: 'Talk' },
  lt: { ja: 'LT', en: 'Lightning talk' },
  workshop: { ja: 'ワークショップ', en: 'Workshop' },
  demo: { ja: 'デモ', en: 'Demo' },
  writing: { ja: '執筆', en: 'Writing' },
  community: { ja: 'コミュニティ', en: 'Community' },
} satisfies Record<string, Localized>;

export const pressKindLabel = {
  'press-release': { ja: 'プレスリリース', en: 'Press release' },
  news: { ja: '報道', en: 'News' },
  interview: { ja: 'インタビュー', en: 'Interview' },
  tv: { ja: 'テレビ', en: 'TV' },
} satisfies Record<string, Localized>;
