// サイトの文言は、日英をセットでこのファイルに置く。
// `Localized` 型で両方の言語を必須にしているので、片方だけ書き忘れると型エラーになる。

import mlBadge from '../assets/badges/databricks-machine-learning-engineer-associate.png';
import analystBadge from '../assets/badges/databricks-data-analyst-associate.png';
import genAiBadge from '../assets/badges/databricks-generative-ai-engineer-associate.png';
import dataEngineerBadge from '../assets/badges/databricks-data-engineer-associate.png';
import cloudArchitectBadge from '../assets/badges/google-cloud-professional-cloud-architect.png';
import professionalDataEngineerBadge from '../assets/badges/google-cloud-professional-data-engineer.png';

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

type CareerItem = {
  /** 表示用の年月（例：2026-06） */
  date: string;
  title: Localized;
  detail?: Localized;
};

type Certification = {
  name: string;
  /** 取得年月（例：2026-08）。取り直した資格は、今の資格の取得年月 */
  date: string;
  /** 失効して取り直した資格の、最初の取得年月 */
  firstDate?: string;
  /** 認定バッジの画像。加工せずに使う */
  badge: ImageMetadata;
  /** 資格の証明ページ（Accredible など）。URL の #acc.… は共有の追跡用なので付けない */
  url?: string;
};

export const profile = {
  // 氏名はローマ字だけにする（漢字の氏名は出さない。AGENTS.md）
  name: { ja: 'Yuji Tsuritani', en: 'Yuji Tsuritani' },
  role: {
    ja: 'データエンジニア / エンジニアリングマネージャー',
    en: 'Data Engineer / Engineering Manager',
  },
  location: { ja: '富山', en: 'Toyama, Japan' },
  bio: {
    ja: [
      '富山を拠点に、Databricks と Google Cloud でデータ基盤の設計・構築・移行をしています。最近は、セマンティックレイヤーの上で動く AI 分析エージェントづくりと、エンジニア組織のマネジメントに取り組んでいます。',
      '東京大学大学院でサービス工学を専攻し、北陸電力で火力プラントの運用保守エンジニアを経験したあと、2022年にデータエンジニアに転身しました。',
    ],
    en: [
      'Based in Toyama, Japan, I design, build, and migrate data platforms on Databricks and Google Cloud. Lately I focus on AI analytics agents built on top of a semantic layer, and on managing an engineering team.',
      'I studied service engineering at the University of Tokyo graduate school, worked as a thermal power plant operations and maintenance engineer at Hokuriku Electric Power Company, and moved into data engineering in 2022.',
    ],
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
    { label: 'X', url: 'https://x.com/y_tsuritani', handle: '@y_tsuritani' },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/yuji-tsuritani-877679399',
      handle: 'Yuji Tsuritani',
    },
  ],
  // 経歴（新しい順）。life/career.md の「経歴」を元にしている
  career: [
    {
      date: '2026-06',
      title: {
        ja: '株式会社富山エアポート Chief Data Officer（兼務）',
        en: 'Chief Data Officer (concurrent), Toyama Airport (株式会社富山エアポート)',
      },
    },
    {
      date: '2025-03',
      title: {
        ja: '株式会社ギックス リードデータエンジニア 兼 エンジニアリングマネージャー',
        en: 'Lead Data Engineer & Engineering Manager, GiXo Ltd.',
      },
    },
    {
      date: '2022-09',
      title: { ja: '株式会社ギックス 入社', en: 'Joined GiXo Ltd.' },
      detail: { ja: 'データエンジニア', en: 'Data Engineer' },
    },
    {
      date: '2017-04',
      title: { ja: '北陸電力株式会社 入社', en: 'Joined Hokuriku Electric Power Company' },
      detail: {
        ja: '火力プラントの運用保守エンジニア',
        en: 'Thermal power plant operations and maintenance engineer',
      },
    },
    {
      date: '2016-09',
      title: {
        ja: '東京大学大学院 工学系研究科 精密工学専攻 修士課程 修了',
        en: 'M.Eng., Precision Engineering, Graduate School of Engineering, The University of Tokyo',
      },
      detail: { ja: 'サービス工学', en: 'Service engineering' },
    },
  ],
  // 技術領域
  skills: [
    'Databricks',
    'Google Cloud (BigQuery)',
    'AWS',
    'Python',
    'SQL',
    'Terraform',
    'GitHub Actions',
    'Generative AI',
  ],
  // 資格（新しい順）。名称と取得年月は LinkedIn の記載に合わせる
  // url は発行元の証明ページ（扱いは AGENTS.md の「例外」を参照）
  certifications: [
    {
      name: 'Databricks Certified Machine Learning Engineer Associate', badge: mlBadge,
      date: '2026-08',
      url: 'https://credentials.databricks.com/0ba2d832-a8ee-4630-b575-307826b4d481',
    },
    {
      name: 'Databricks Certified Data Analyst Associate', badge: analystBadge,
      date: '2026-07',
      url: 'https://credentials.databricks.com/3e081f5c-739a-4ad3-a9af-cb560aefb262',
    },
    {
      name: 'Databricks Certified Generative AI Engineer Associate', badge: genAiBadge,
      date: '2026-07',
      url: 'https://credentials.databricks.com/9afd0707-b07a-4828-b98b-0d1ff5b54f0a',
    },
    {
      name: 'Databricks Certified Data Engineer Associate', badge: dataEngineerBadge,
      date: '2026-06',
      url: 'https://credentials.databricks.com/8e425829-cb2b-4099-839e-2a4c1a081268',
    },
    {
      name: 'Google Cloud Professional Cloud Architect', badge: cloudArchitectBadge,
      date: '2026-02',
      url: 'https://www.credly.com/badges/a9fbd1fe-25d9-4a83-8c38-43c718987bd3/public_url',
    },
    {
      name: 'Google Cloud Professional Data Engineer', badge: professionalDataEngineerBadge,
      date: '2025-09',
      firstDate: '2023-06',
      url: 'https://www.credly.com/badges/09d1ddda-a06a-4f5e-864e-4e6577d195ad/public_url',
    },
  ],
} satisfies {
  name: Localized;
  role: Localized;
  location: Localized;
  bio: Localized<string[]>;
  affiliations: Affiliation[];
  links: Link[];
  career: CareerItem[];
  skills: string[];
  certifications: Certification[];
};

// 画面の見出しなど、プロフィール以外の文言
export const ui = {
  siteTitle: { ja: 'Yuji Tsuritani | tsuritani.dev', en: 'Yuji Tsuritani | tsuritani.dev' },
  description: {
    ja: '富山を拠点にするデータエンジニア、Yuji Tsuritani のポートフォリオ。データ基盤、AI 分析エージェント、エンジニア組織づくりについての発信と活動をまとめています。',
    en: 'Portfolio of Yuji Tsuritani, a data engineer based in Toyama, Japan. Writing and activities on data platforms, AI analytics agents, and building engineering teams.',
  },
  affiliationsHeading: { ja: '所属', en: 'Affiliations' },
  linksHeading: { ja: 'リンク', en: 'Links' },
  switchLang: { ja: 'English', en: '日本語' },
  avatarAlt: {
    ja: 'Yuji Tsuritani のアイコン（メガネをかけたアルパカのイラスト）',
    en: 'Avatar of Yuji Tsuritani: an illustration of an alpaca wearing glasses',
  },
  siteNameShort: { ja: 'Yuji Tsuritani', en: 'Yuji Tsuritani' },
  careerHeading: { ja: '経歴', en: 'Career' },
  skillsHeading: { ja: '技術領域', en: 'Skills' },
  certificationsHeading: { ja: '資格', en: 'Certifications' },
  firstAcquired: { ja: '初回', en: 'first earned' },
  credentialLink: { ja: '証明ページ', en: 'Verify' },
  navLabel: { ja: 'サイト内のページ', en: 'Site pages' },
  viewAll: { ja: 'すべて見る', en: 'View all' },
  // トップページの数字カード、年表、記事
  statArticles: { ja: 'Zenn の記事', en: 'Articles on Zenn' },
  statRecentArticles: { ja: '直近12か月に書いた記事', en: 'Articles in the last 12 months' },
  statCertifications: { ja: '資格', en: 'Certifications' },
  timelineHeading: { ja: 'これまでの動き', en: 'Timeline' },
  timelineTech: { ja: '記事（Tech）', en: 'Articles (Tech)' },
  timelineIdea: { ja: '記事（Idea）', en: 'Articles (Idea)' },
  timelineUnit: { ja: '1マス = 1件', en: 'One mark = one item' },
  timelineHint: {
    ja: '点にマウスを合わせるか触れると、内容が表示されます。',
    en: 'Hover over or tap a mark to see what it is.',
  },
  timelineTable: { ja: '年ごとの件数を表で見る', en: 'View yearly counts as a table' },
  popularArticlesHeading: { ja: 'よく読まれた記事', en: 'Popular articles' },
  recentArticlesHeading: { ja: '最近の記事', en: 'Recent articles' },
  sourceCode: { ja: 'このサイトのソースコード', en: 'Source code of this site' },

  // 記事（Zenn）
  articlesHeading: { ja: '記事', en: 'Articles' },
  articlesDescription: {
    ja: 'Zenn に書いた技術記事の一覧です。',
    en: 'Technical articles I have written on Zenn.',
  },
  articlesTranslationNote: {
    ja: '',
    en: 'The originals are in Japanese. English versions are translated automatically by Zenn.',
  },
  articleLikes: { ja: 'いいね', en: 'likes' },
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
  video: { ja: '動画', en: 'Video' },
} satisfies Record<string, Localized>;
