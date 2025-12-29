# GitHubへのプッシュコマンド集

## ステップ1: Gitの初期設定（初回のみ）

以下のコマンドを実行してください。`あなたのGitHubユーザー名` と `あなたのメールアドレス` を実際の値に置き換えてください。

```bash
git config --global user.name "あなたのGitHubユーザー名"
git config --global user.email "GitHubに登録したメールアドレス"
```

例：
```bash
git config --global user.name "taro-yamada"
git config --global user.email "taro@example.com"
```

## ステップ2: コミット

```bash
git commit -m "Initial commit: Portfolio website"
```

## ステップ3: メインブランチに設定

```bash
git branch -M main
```

## ステップ4: GitHubリポジトリをリモートとして追加

**重要**: `あなたのユーザー名` と `リポジトリ名` を実際の値に置き換えてください。

```bash
git remote add origin https://github.com/あなたのユーザー名/リポジトリ名.git
```

例：
```bash
git remote add origin https://github.com/taro-yamada/portfolio2025.git
```

## ステップ5: GitHubにプッシュ

```bash
git push -u origin main
```

このコマンド実行時に認証が求められます。Personal Access Token（PAT）を使用してください。

---

## Personal Access Token（PAT）の作成方法

1. GitHubにログイン
2. 右上のプロフィールアイコン → 「Settings」
3. 左メニューの一番下「Developer settings」
4. 「Personal access tokens」→ 「Tokens (classic)」
5. 「Generate new token」→ 「Generate new token (classic)」
6. Note（メモ）: 「Portfolio Project」など
7. Expiration（有効期限）: 適切な期間を選択（例：90 days）
8. Select scopes: **`repo`** にチェック（すべてのチェックボックスが自動的にチェックされます）
9. ページの一番下までスクロールして「Generate token」をクリック
10. **表示されたトークンをコピー**（⚠️ この画面を閉じると二度と見れません！）
11. `git push` 実行時に、パスワードの代わりにこのトークンを入力

---

## トラブルシューティング

### 「remote: Support for password authentication was removed」エラー

→ Personal Access Tokenを使用してください（上記の手順を参照）

### 「fatal: remote origin already exists」エラー

既存のリモートを削除してから追加：
```bash
git remote remove origin
git remote add origin https://github.com/あなたのユーザー名/リポジトリ名.git
```

### 「Permission denied」エラー

→ Personal Access Tokenが正しく入力されているか確認してください

---

## プッシュ後の確認

GitHubのリポジトリページをリロードすると、すべてのファイルが表示されているはずです。

その後、Vercelでこのリポジトリをインポートしてデプロイできます！

