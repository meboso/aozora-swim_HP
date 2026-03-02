# 金沢大学水泳部 公式ウェブサイト

**KANAZAWA UNIVERSITY SWIM TEAM — Official Website**

> このREADMEは、サイトの管理・編集・データベース操作の方法をまとめたガイドです。幹部・開発担当者向けに記載しています。

---

## 目次

1. [サイト概要](#1-サイト概要)
2. [管理画面の使い方](#2-管理画面の使い方)
3. [管理者（幹部）の追加方法](#3-管理者幹部の追加方法)
4. [データベースの操作方法](#4-データベースの操作方法)
5. [コードを編集したい場合](#5-コードを編集したい場合)
6. [ページ構成・ファイル一覧](#6-ページ構成ファイル一覧)
7. [技術スタック](#7-技術スタック)

---

## 1. サイト概要

| 項目 | 内容 |
|---|---|
| サイト名 | 金沢大学水泳部 公式HP |
| 公開URL | Manus管理UIの「Publish」ボタンで公開後に発行されます |
| 管理画面URL | `https://[サイトURL]/admin` |
| Instagram（公式） | [@kustbot](https://www.instagram.com/kustbot/) |
| Instagram（新歓） | [@kust_shinkan](https://www.instagram.com/kust_shinkan/) |

**実装ページ一覧**

| ページ | URL | 説明 |
|---|---|---|
| トップページ | `/` | ヒーロービジュアル・お知らせ・新歓CTA |
| 部紹介 | `/about` | 部の理念・活動内容・施設情報 |
| 部員紹介 | `/members` | 学年別部員一覧 |
| 練習日程 | `/schedule` | 週間スケジュール・Google Maps |
| 新歓情報 | `/welcome` | イベント日程・入部案内・FAQ |
| ギャラリー | `/gallery` | 写真一覧・カテゴリフィルター |
| お問い合わせ | `/contact` | 問い合わせフォーム |
| **管理画面** | `/admin` | 幹部専用・各種コンテンツ管理 |

---

## 2. 管理画面の使い方

管理画面（`/admin`）では、以下の操作をブラウザ上で行えます。**コードの知識は不要です。**

### アクセス方法

1. ブラウザで `https://[サイトURL]/admin` を開く
2. 「ログインする」ボタンをクリックしてManusアカウントでログイン
3. 管理者権限（`admin` ロール）が付与されているアカウントのみ操作可能

### 各タブの操作

**お知らせ管理**

「新規作成」ボタンからタイトル・カテゴリ・内容を入力して投稿できます。カテゴリは「一般 / イベント / 大会結果 / 新歓」から選択。「固定表示」チェックを入れると、トップページの最上部に表示されます。削除はゴミ箱アイコンから行えます。

**部員管理**

「部員を追加」ボタンから名前・学年・役職・専門種目・一言・写真を登録できます。写真はJPG/PNG形式をアップロードすると自動的にクラウドに保存されます。削除はゴミ箱アイコンから行えます。

**ギャラリー管理**

「写真を追加」ボタンから写真ファイルを選択し、タイトルとカテゴリ（大会 / イベント / 練習 / その他）を設定してアップロードできます。写真にカーソルを合わせると削除ボタンが表示されます。

**新歓管理**

新歓イベントの日程とFAQをそれぞれ追加・削除できます。イベントは日時・場所・説明を設定できます。

**お問い合わせ**

フォームから送られてきた問い合わせを一覧で確認できます。未読は青色でハイライトされ、「既読」ボタンで既読にできます。新しい問い合わせが届くと、オーナーに自動通知が届きます。

---

## 3. 管理者（幹部）の追加方法

新しい幹部メンバーに管理画面へのアクセス権を付与するには、対象者がサイトに一度ログインした後、データベースで `role` を `admin` に変更する必要があります。

### 手順

**方法A：Manus管理UIから操作する（推奨・簡単）**

1. Manus管理UIを開き、右側の「**Database**」タブをクリック
2. テーブル一覧から `users` を選択
3. 権限を付与したいユーザーの行を見つける（`name` または `email` で確認）
4. `role` 列の値を `user` から `admin` に変更して保存

**方法B：SQLで操作する**

```sql
-- メールアドレスで対象ユーザーを確認
SELECT id, name, email, role FROM users;

-- 対象ユーザーをadminに昇格（IDで指定）
UPDATE users SET role = 'admin' WHERE id = [対象のID];

-- メールアドレスで指定する場合
UPDATE users SET role = 'admin' WHERE email = '対象者のメールアドレス';
```

> **注意：** 管理者権限を付与する前に、対象者が必ずサイトに一度ログインしている必要があります（ログインすると `users` テーブルに自動登録されます）。

---

## 4. データベースの操作方法

### Manus管理UIから操作する（推奨）

1. Manus管理UIの「**Database**」タブを開く
2. 左側にテーブル一覧が表示される
3. テーブルを選択するとレコードの閲覧・編集・削除が可能
4. 「+ Add Row」ボタンで新規レコードを追加できる

### SQLで直接操作する

Manus管理UIの「Database」タブ下部にある「SQL Editor」から直接SQLを実行できます。

#### よく使うSQL例

**お知らせの一覧確認**
```sql
SELECT * FROM notices ORDER BY publishedAt DESC;
```

**部員の一覧確認**
```sql
SELECT id, name, grade, role, specialty FROM members ORDER BY grade, id;
```

**特定の部員を削除**
```sql
DELETE FROM members WHERE id = [対象のID];
```

**ギャラリー写真の一覧確認**
```sql
SELECT id, title, category, createdAt FROM gallery ORDER BY createdAt DESC;
```

**お問い合わせの未読一覧**
```sql
SELECT id, name, email, subject, createdAt FROM contacts WHERE isRead = 0 ORDER BY createdAt DESC;
```

**新歓イベントの確認**
```sql
SELECT * FROM welcome_events ORDER BY eventDate ASC;
```

**FAQの確認**
```sql
SELECT * FROM welcome_faqs ORDER BY sortOrder ASC;
```

### テーブル構造

| テーブル名 | 用途 |
|---|---|
| `users` | ログインユーザー情報・権限管理 |
| `notices` | お知らせ投稿 |
| `members` | 部員情報 |
| `gallery` | ギャラリー写真 |
| `contacts` | お問い合わせ |
| `schedules` | 練習スケジュール |
| `welcome_events` | 新歓イベント |
| `welcome_faqs` | よくある質問 |

---

## 5. コードを編集したい場合

### ローカル環境でのセットアップ

```bash
# リポジトリをクローン
git clone https://github.com/KodaiMeboso-Java/kust-swim.git
cd kust-swim

# 依存パッケージをインストール
pnpm install

# 開発サーバーを起動
pnpm dev
```

開発サーバーは `http://localhost:3000` で起動します。

### よく編集するファイル

| ファイル | 用途 |
|---|---|
| `client/src/pages/Home.tsx` | トップページのコンテンツ |
| `client/src/pages/About.tsx` | 部紹介ページのコンテンツ |
| `client/src/pages/Schedule.tsx` | 練習日程・場所情報 |
| `client/src/components/Navbar.tsx` | ナビゲーションバー |
| `client/src/components/Footer.tsx` | フッター |
| `client/src/index.css` | 全体のデザイン・カラー設定 |
| `server/routers.ts` | バックエンドAPI |
| `drizzle/schema.ts` | データベーステーブル定義 |

### 練習場所・アクセス情報を変更する

`client/src/pages/Schedule.tsx` を開き、以下の部分を編集してください。

```tsx
// 練習場所の座標（Google Maps用）
const POOL_LOCATION = { lat: 36.5344, lng: 136.6243 }; // ← ここを変更

// アクセス情報テキスト
const ACCESS_INFO = {
  address: "石川県金沢市角間町",  // ← ここを変更
  // ...
};
```

### 部紹介ページのテキストを変更する

`client/src/pages/About.tsx` を開き、直接テキストを編集してください。このページは静的コンテンツのため、コードを直接編集する必要があります。

### デザインカラーを変更する

`client/src/index.css` の以下の変数を編集することで全体のカラーを変更できます。

```css
:root {
  --navy: #0a1628;      /* メインカラー（ネイビー） */
  --gold: #c9a84c;      /* アクセントカラー（ゴールド） */
  --gold-light: #e8c97a; /* ゴールドライト */
}
```

### 変更をGitHubにプッシュする

```bash
git add .
git commit -m "変更内容の説明"
git push origin main
```

---

## 6. ページ構成・ファイル一覧

```
kust-swim/
├── client/                    # フロントエンド（React）
│   └── src/
│       ├── pages/
│       │   ├── Home.tsx       # トップページ
│       │   ├── About.tsx      # 部紹介
│       │   ├── Members.tsx    # 部員紹介
│       │   ├── Schedule.tsx   # 練習日程
│       │   ├── Welcome.tsx    # 新歓情報
│       │   ├── Gallery.tsx    # ギャラリー
│       │   ├── Contact.tsx    # お問い合わせ
│       │   └── Admin.tsx      # 管理画面
│       ├── components/
│       │   ├── Navbar.tsx     # ナビゲーション
│       │   ├── Footer.tsx     # フッター
│       │   ├── PageHero.tsx   # ページヘッダー
│       │   └── SectionTitle.tsx # セクションタイトル
│       ├── App.tsx            # ルーティング設定
│       └── index.css          # グローバルスタイル
├── server/
│   ├── routers.ts             # APIエンドポイント定義
│   └── db.ts                  # データベース接続
├── drizzle/
│   └── schema.ts              # テーブル定義
└── README.md                  # このファイル
```

---

## 7. 技術スタック

| カテゴリ | 技術 |
|---|---|
| フロントエンド | React 19 + TypeScript + Tailwind CSS 4 |
| バックエンド | Express 4 + tRPC 11 |
| データベース | MySQL（TiDB） + Drizzle ORM |
| 認証 | Manus OAuth |
| ファイルストレージ | AWS S3（画像アップロード） |
| 地図 | Google Maps API |
| ホスティング | Manus Platform |

---

*このサイトはManus AIによって構築されました。ご不明な点はManusプロジェクトの管理者にお問い合わせください。*
