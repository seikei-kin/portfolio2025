# Portfolio 2025 - UI Designer Portfolio

モダンで美しいUIデザイナーのポートフォリオサイトです。Next.js、TypeScript、Tailwind CSS、Framer Motionを使用して構築されています。

## 特徴

- 🎨 モダンで洗練されたデザイン
- 📱 完全レスポンシブデザイン
- ✨ スムーズなアニメーション（Framer Motion）
- 🚀 高速なパフォーマンス（Next.js）
- ♿ アクセシビリティに配慮

## セクション

- **Hero**: インパクトのあるトップセクション
- **About**: 自己紹介とプロフィール
- **Works**: 作品集とプロジェクト紹介
- **Skills**: スキルと専門性の表示
- **Contact**: お問い合わせフォームと連絡先

## 技術スタック

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Icons**: Lucide React

## セットアップ

### 必要な環境

- Node.js 18以上
- npm または yarn

### インストール

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いて確認できます。

### ビルド

```bash
# 本番用ビルド
npm run build

# 本番サーバーの起動
npm start
```

## カスタマイズ

### コンテンツの編集

各セクションのコンテンツは以下のファイルで編集できます：

- `components/Hero.tsx` - ヒーローセクション
- `components/About.tsx` - 自己紹介
- `components/Works.tsx` - 作品データ（`works`配列を編集）
- `components/Skills.tsx` - スキルデータ（`skills`配列を編集）
- `components/Contact.tsx` - 連絡先情報

### カラーテーマの変更

`tailwind.config.js`の`colors.primary`を編集することで、サイト全体のカラーテーマを変更できます。

### メタデータの編集

`app/layout.tsx`の`metadata`オブジェクトを編集することで、SEO情報を変更できます。

## ライセンス

MIT License

