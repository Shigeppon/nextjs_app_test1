これは [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app) で作成された [Next.js](https://nextjs.org) プロジェクトです。

## はじめに

まず、開発サーバーを起動してください：

```bash
npm run dev
# または
yarn dev
# または
pnpm dev
# または
bun dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開くと、結果を確認できます。

`app/page.tsx` を編集することで、ページの内容を変更できます。ファイルを編集すると、ページは自動的に更新されます。

このプロジェクトは [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) を使用して、Vercel の新しいフォントファミリーである [Geist](https://vercel.com/font) を自動的に最適化して読み込みます。

## コード整形（Prettier）

このプロジェクトは Prettier を使用してコード整形します（セミコロン無し、シングルクォート、末尾カンマなど）。

整形の実行:

```bash
npm run format
```

整形の差分チェックのみ:

```bash
npm run format:check
```

ESLint との競合は `eslint-config-prettier` により無効化しています。

### コミット時の自動整形（husky + lint-staged）

このプロジェクトではコミット前にステージされたファイルに対して自動で Prettier を実行します。

- 仕組み: `husky` の `pre-commit` フックで `lint-staged` を実行
- 対象: `**/*.{js,jsx,ts,tsx,mjs,json,css,md}`

初回セットアップ（クローン直後などで `.husky/` が無い場合）:

```bash
npm run prepare
```

以降は通常どおりコミットするだけで、整形が走ります。

## 詳細情報

Next.js について詳しく学ぶには、以下のリソースをご覧ください：

- [Next.js ドキュメント](https://nextjs.org/docs) - Next.js の機能と API について学ぶ
- [Next.js を学ぶ](https://nextjs.org/learn) - インタラクティブな Next.js チュートリアル

[Next.js GitHub リポジトリ](https://github.com/vercel/next.js) もチェックしてください - フィードバックや貢献を歓迎します！

## Vercel へのデプロイ

Next.js アプリをデプロイする最も簡単な方法は、Next.js の作成者による [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) を使用することです。

詳細については、[Next.js デプロイメントドキュメント](https://nextjs.org/docs/app/building-your-application/deploying) をご確認ください。
