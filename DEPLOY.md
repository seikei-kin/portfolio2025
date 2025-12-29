# デプロイガイド

このポートフォリオサイトをサーバーにデプロイする方法を説明します。

## 方法1: Vercel（推奨・最も簡単）

VercelはNext.jsの開発元が提供するホスティングサービスで、Next.jsアプリケーションに最適化されています。

### 手順

1. **Vercelアカウントを作成**
   - https://vercel.com にアクセス
   - GitHubアカウントでサインアップ（推奨）

2. **プロジェクトをGitHubにプッシュ**（まだの場合）
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <あなたのGitHubリポジトリURL>
   git push -u origin main
   ```

3. **Vercelでデプロイ**
   - Vercelダッシュボードで「New Project」をクリック
   - GitHubリポジトリを選択
   - 設定はそのままで「Deploy」をクリック
   - 数分でデプロイが完了し、URLが発行されます

### メリット
- 無料プランあり
- 自動デプロイ（GitHubにプッシュするたびに自動更新）
- 高速なCDN配信
- HTTPS自動設定
- カスタムドメイン対応

---

## 方法2: Netlify

### 手順

1. **Netlifyアカウントを作成**
   - https://www.netlify.com にアクセス
   - アカウントを作成

2. **プロジェクトをGitHubにプッシュ**（まだの場合）

3. **Netlifyでデプロイ**
   - 「Add new site」→「Import an existing project」
   - GitHubリポジトリを選択
   - ビルド設定：
     - Build command: `npm run build`
     - Publish directory: `.next`
   - 「Deploy site」をクリック

---

## 方法3: 独自サーバー（VPSなど）

### 必要なもの
- Node.js 18以上がインストールされたサーバー
- PM2（プロセス管理ツール）推奨

### 手順

1. **サーバーにファイルをアップロード**
   ```bash
   # SCPやFTPなどでファイルをアップロード
   scp -r . user@your-server:/path/to/project
   ```

2. **サーバーで依存関係をインストール**
   ```bash
   cd /path/to/project
   npm install --production
   ```

3. **ビルド**
   ```bash
   npm run build
   ```

4. **PM2で起動**（推奨）
   ```bash
   # PM2をインストール
   npm install -g pm2
   
   # アプリケーションを起動
   pm2 start npm --name "portfolio" -- start
   
   # 自動起動設定
   pm2 startup
   pm2 save
   ```

5. **Nginxでリバースプロキシ設定**（推奨）
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

---

## 方法4: 静的エクスポート（静的サイトとして）

Next.jsを静的サイトとしてエクスポートすることも可能です。

### 設定変更

`next.config.js`を以下のように変更：

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
```

### ビルドとデプロイ

```bash
npm run build
```

`out`フォルダが生成されるので、その中身を任意の静的ホスティングサービス（GitHub Pages、Netlify、Vercelなど）にアップロードします。

**注意**: 静的エクスポートの場合、一部の動的機能（API Routesなど）は使用できません。

---

## 推奨デプロイ方法

**Vercel**を強く推奨します。理由：
- Next.jsに最適化されている
- セットアップが簡単
- 無料プランで十分
- 自動デプロイ機能
- 高速なパフォーマンス

