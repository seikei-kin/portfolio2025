# GitHubへのプッシュ手順（初心者向け）

このガイドでは、GitHubアカウントの作成から、プロジェクトをプッシュするまでの全手順を説明します。

## ステップ1: GitHubアカウントを作成

1. **GitHubのウェブサイトにアクセス**
   - ブラウザで https://github.com を開く

2. **アカウント作成**
   - 右上の「Sign up」ボタンをクリック
   - ユーザー名、メールアドレス、パスワードを入力
   - 「Create account」をクリック
   - メール認証を完了（メールが届くので確認）

## ステップ2: 新しいリポジトリを作成

1. **GitHubにログイン**
   - 作成したアカウントでログイン

2. **新しいリポジトリを作成**
   - 右上の「+」アイコンをクリック
   - 「New repository」を選択
   - リポジトリ名を入力（例：`portfolio2025`）
   - 説明（Description）は任意（例：「UI Designer Portfolio 2025」）
   - **Public** または **Private** を選択
     - Public: 誰でも見られる（無料）
     - Private: 自分だけが見られる（無料）
   - **「Initialize this repository with a README」のチェックは外す**（既にREADME.mdがあるため）
   - 「Create repository」をクリック

3. **リポジトリURLをコピー**
   - 作成後、表示されるページでリポジトリURLをコピー
   - 例：`https://github.com/あなたのユーザー名/portfolio2025.git`
   - または：`git@github.com:あなたのユーザー名/portfolio2025.git`

## ステップ3: Gitを初期化してプッシュ

ターミナルで以下のコマンドを順番に実行します。

### 3-1. Gitがインストールされているか確認

```bash
git --version
```

バージョンが表示されればOKです。表示されない場合は、Gitをインストールする必要があります。

### 3-2. Gitの初期設定（初回のみ）

```bash
git config --global user.name "あなたの名前"
git config --global user.email "あなたのメールアドレス"
```

例：
```bash
git config --global user.name "Taro Yamada"
git config --global user.email "taro@example.com"
```

### 3-3. プロジェクトディレクトリでGitを初期化

```bash
cd /Users/seikeikin/Desktop/seikei-kin.sakura.ne.jp/portfolio2025
git init
```

### 3-4. ファイルをステージング（追加）

```bash
git add .
```

このコマンドで、プロジェクト内のすべてのファイルが追加されます。

### 3-5. 最初のコミット

```bash
git commit -m "Initial commit: Portfolio website"
```

`-m` の後はコミットメッセージ（変更内容の説明）です。自由に変更できます。

### 3-6. メインブランチに名前を設定

```bash
git branch -M main
```

### 3-7. GitHubリポジトリをリモートとして追加

```bash
git remote add origin https://github.com/あなたのユーザー名/リポジトリ名.git
```

**重要**: `あなたのユーザー名` と `リポジトリ名` を実際の値に置き換えてください。

例：
```bash
git remote add origin https://github.com/taroyamada/portfolio2025.git
```

### 3-8. GitHubにプッシュ

```bash
git push -u origin main
```

初回は認証が求められます：
- **Personal Access Token（PAT）を使用する方法**（推奨）
  - GitHubの設定からPersonal Access Tokenを作成
  - パスワードの代わりにトークンを入力

- **GitHub CLIを使用する方法**
  - `gh auth login` で認証

## ステップ4: 認証方法の詳細

### Personal Access Token（PAT）の作成方法

1. GitHubにログイン
2. 右上のプロフィールアイコン → 「Settings」
3. 左メニューの一番下「Developer settings」
4. 「Personal access tokens」→ 「Tokens (classic)」
5. 「Generate new token」→ 「Generate new token (classic)」
6. Note（メモ）: 「Portfolio Project」など
7. Expiration（有効期限）: 適切な期間を選択
8. Select scopes: **`repo`** にチェック
9. 「Generate token」をクリック
10. **表示されたトークンをコピー**（後で見れないので注意！）
11. `git push` 実行時に、パスワードの代わりにこのトークンを入力

## トラブルシューティング

### 「remote: Support for password authentication was removed」エラー

→ Personal Access Tokenを使用してください（上記のステップ4を参照）

### 「fatal: not a git repository」エラー

→ `git init` を実行してください

### 「fatal: remote origin already exists」エラー

→ 既存のリモートを削除してから追加：
```bash
git remote remove origin
git remote add origin https://github.com/あなたのユーザー名/リポジトリ名.git
```

## プッシュ後の確認

GitHubのリポジトリページをリロードすると、ファイルが表示されているはずです。

## 次回以降の更新方法

ファイルを変更したら、以下のコマンドで更新できます：

```bash
git add .
git commit -m "変更内容の説明"
git push
```

