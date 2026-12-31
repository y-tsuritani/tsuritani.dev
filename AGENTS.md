# AGENTS.md

`tsuritani.dev`（Yuji Tsuritani のポートフォリオサイト）のリポジトリ。Astro で作り、GitHub Pages で公開している。人間とAIエージェントの両方が、このファイルのルールに従う。ルールは重要度の高い順に並べている。

## 1. 個人情報と秘密情報を入れない（最重要）

このリポジトリは **Public** で、コミットの履歴も含めて誰でも読める。一度プッシュした情報は、あとから消しても残っていると考える。コード、文言、コミットメッセージ、Issue、PR のすべてが対象。

| 載せてよい | 載せない |
| --- | --- |
| 氏名のローマ字表記（Yuji Tsuritani） | 漢字の氏名（検索で結び付く情報が一気に増えるため） |
| 富山（都道府県）、北陸 | 自宅の場所、最寄り駅、プライベートで行く場所 |
| 勤務先（株式会社ギックス）、富山エアポート CDO、勤務場所（オフィス） | 家族の情報 |
| 公開済みの登壇、記事、報道 | これから参加する対面イベントの予定（**終わってから**載せる） |
| GitHub、Zenn、X、LinkedIn へのリンク | note などプライベートな発信へのリンク |
| 問い合わせフォーム、または表記を崩したアドレス | メールアドレスそのままの表記 |
| 公表済みの顧客名（富山エアポート） | 公表されていない顧客名、勤務先の社外秘情報 |

- **秘密情報**：API キーやトークンは GitHub Actions の Secrets に置く。`.env` はコミットしない
- **画像**：EXIF（位置情報など）を消してからコミットする。自宅や窓の外が写った写真は使わない
- **コミットの作者**：メールアドレスは GitHub の noreply（`108562152+y-tsuritani@users.noreply.github.com`）にする
- **手元のメモ**：`*方針書*.md` は `.gitignore` で除外している。除外を外したり、内容をリポジトリに書き写したりしない
- **例外（資格の証明ページ）**：資格の取得を示す、発行元の証明ページ（Databricks、Credly）へのリンクは、先のページに漢字の氏名が表示されても載せる。このリポジトリの文言、画像、コード、コミット、Issue、PR には、漢字の氏名を書かない
- 判断に迷う情報は、載せずに本人に確認する

## 2. 変更はすべて PR を通す

`main` へのプッシュは、そのまま本番（`https://tsuritani.dev`）へのデプロイになる。

- `main` に直接コミット・プッシュしない。作業用のブランチを切り、PR を出す
  - ブランチ名：`feature/<内容>`、`fix/<内容>`、`docs/<内容>`
- PR をマージするのは本人。AIエージェントはマージしない
- PR を出す前に `npm run build` が通ることを確認する
- PR の本文には、変更内容、確認したこと、本人に確認してほしいことを書く

## 3. タスクは Issue で管理する

- 作業を始める前に、対応する Issue があるか確認する。なければ先に起票する
- PR の本文で Issue を参照する。Issue が完了するなら `Closes #<番号>`、一部だけなら `Refs #<番号>`
- 変更の計画や方針の議論も Issue に書く。リポジトリに計画書のファイルを置かない

## 4. 実装のルール

- **日英の文言**：日本語は `/`、英語は `/en/`。文言は `src/data/profile.ts` に日英セットで置き、`Localized` 型で両方を必須にする。片方の言語だけを更新しない
- **ページの品質**：Lighthouse の4項目（Performance、Accessibility、Best Practices、SEO）をすべて90点以上に保つ
- **外部データの取得**（Zenn の RSS など）：取得に失敗してもビルドは通す。空の一覧か前回のデータを表示する

## Development

When starting the dev server, use background mode:

```bash
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: <https://docs.astro.build>

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
