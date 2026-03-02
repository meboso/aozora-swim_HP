# 青空大学水泳部 公式HP（ポートフォリオ作品）

**AOZORA UNIVERSITY SWIM TEAM — Portfolio Work**

> **Note:** これはポートフォリオ用に制作した**架空の大学水泳部**のWebサイトです。AIバイブコーディング（Manus AI）による制作実績として公開しています。

**ライブデモ：** 公開後に更新予定

---

## 目次

1. [サイト概要](#1-サイト概要)
2. [技術スタック](#2-技術スタック)
3. [データベース構成（Supabase）](#3-データベース構成supabase)
4. [管理画面の使い方](#4-管理画面の使い方)
5. [管理者の追加方法](#5-管理者の追加方法)
6. [ローカル開発環境のセットアップ](#6-ローカル開発環境のセットアップ)
7. [ページ構成・ファイル一覧](#7-ページ構成ファイル一覧)
8. [デザインについて](#8-デザインについて)

---

## 1. サイト概要

| 項目 | 内容 |
|---|---|
| サイト名 | 青空大学水泳部 公式HP（ポートフォリオ作品） |
| 制作 | AIバイブコーディング（Manus AI） |
| 管理画面URL | `https://[サイトURL]/admin` |
| Instagram（公式） | @aozora_swim（架空） |
| Instagram（新歓） | @aozora_shinkan（架空） |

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

## 2. 技術スタック

| カテゴリ | 技術 |
|---|---|
| フロントエンド | React 19 + TypeScript + Tailwind CSS 4 |
| バックエンド | Express 4 + tRPC 11 |
| データベース | **Supabase (PostgreSQL)** |
| 認証 | **Supabase Auth**（メール/パスワード） |
| ファイルストレージ | **Supabase Storage**（画像アップロード） |
| 地図 | Google Maps API |
| ホスティング | Manus Platform |

---

## 3. データベース構成（Supabase）

Supabase PostgreSQL に以下のテーブルを構築しています。スキーマ定義は `supabase-schema.sql` を参照してください。

| テーブル名 | 用途 |
|---|---|
| `notices` | お知らせ（タイトル・内容・カテゴリ・固定表示） |
| `members` | 部員情報（名前・学年・役職・専門種目・写真URL） |
| `gallery` | ギャラリー写真（画像URL・カテゴリ・撮影日） |
| `contacts` | お問い合わせ（名前・メール・件名・本文・既読フラグ） |
| `schedules` | 練習スケジュール（曜日・時間・場所） |
| `welcome_events` | 新歓イベント（日時・場所・説明） |
| `welcome_faqs` | よくある質問（質問・回答・表示順） |
| `admins` | 管理者テーブル（Supabase AuthのUIDと紐付け） |

### Supabaseダッシュボードからの操作

1. [Supabaseダッシュボード](https://supabase.com/dashboard) にアクセス
2. プロジェクト「KUST_HP」を選択
3. 左メニューの「Table Editor」からテーブルの閲覧・編集が可能
4. 「SQL Editor」からSQLを直接実行可能

### よく使うSQL例

```sql
-- お知らせの一覧確認
SELECT * FROM notices ORDER BY published_at DESC;

-- 部員の一覧確認
SELECT id, name, grade, role, specialty FROM members ORDER BY grade, id;

-- お問い合わせの未読一覧
SELECT id, name, email, subject, created_at FROM contacts WHERE is_read = false ORDER BY created_at DESC;

-- 既読にする
UPDATE contacts SET is_read = true WHERE id = [対象のID];

-- 新歓FAQの確認
SELECT * FROM welcome_faqs ORDER BY sort_order ASC;
```

---

## 4. 管理画面の使い方

管理画面（`/admin`）では、以下の操作をブラウザ上で行えます。**コードの知識は不要です。**

### アクセス方法

1. ブラウザで `https://[サイトURL]/admin` を開く
2. Supabaseに登録したメールアドレスとパスワードでログイン
3. 管理者として登録されているアカウントのみ操作可能

### 各タブの操作

**お知らせ管理**

「新規作成」ボタンからタイトル・カテゴリ・内容を入力して投稿できます。カテゴリは「一般 / イベント / 大会結果 / 新歓」から選択。「固定表示」チェックを入れると、トップページの最上部に表示されます。

**部員管理**

「部員を追加」ボタンから名前・学年・役職・専門種目・一言・写真を登録できます。写真はJPG/PNG形式をアップロードするとSupabase Storageに自動保存されます。

**ギャラリー管理**

「写真を追加」ボタンから写真ファイルを選択し、タイトルとカテゴリを設定してアップロードできます。

**新歓管理**

新歓イベントの日程とFAQをそれぞれ追加・削除できます。

**お問い合わせ**

フォームから送られてきた問い合わせを一覧で確認できます。未読は青色でハイライトされます。

---

## 5. 管理者の追加方法

**手順：**

1. [Supabaseダッシュボード](https://supabase.com/dashboard) → Authentication → Users
2. 「Add user」から管理者のメールアドレスとパスワードを設定
3. 作成したユーザーのUIDをコピー
4. SQL Editorで以下を実行：

```sql
INSERT INTO admins (user_id) VALUES ('[コピーしたUID]');
```

---

## 6. ローカル開発環境のセットアップ

```bash
# リポジトリをクローン
git clone https://github.com/KodaiMeboso-Java/aozora-swim.git
cd aozora-swim

# 依存パッケージをインストール
pnpm install

# 環境変数を設定（.env.localを作成）
# VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
# VITE_SUPABASE_ANON_KEY=YOUR_ANON_KEY

# 開発サーバーを起動
pnpm dev
```

開発サーバーは `http://localhost:3000` で起動します。

### よく編集するファイル

| ファイル | 用途 |
|---|---|
| `client/src/lib/supabase.ts` | Supabaseクライアント・API関数・型定義 |
| `client/src/contexts/SupabaseAuthContext.tsx` | Supabase認証コンテキスト |
| `client/src/pages/Home.tsx` | トップページのコンテンツ |
| `client/src/pages/About.tsx` | 部紹介ページのコンテンツ |
| `client/src/pages/Schedule.tsx` | 練習日程・場所情報 |
| `client/src/components/Navbar.tsx` | ナビゲーションバー |
| `client/src/components/Footer.tsx` | フッター |
| `client/src/index.css` | 全体のデザイン・カラー設定 |
| `server/routers.ts` | バックエンドAPI（tRPC） |
| `supabase-schema.sql` | Supabase用DBスキーマ |

---

## 7. ページ構成・ファイル一覧

```
aozora-swim/
├── client/                         # フロントエンド（React）
│   └── src/
│       ├── lib/
│       │   └── supabase.ts         # Supabaseクライアント・API関数
│       ├── contexts/
│       │   └── SupabaseAuthContext.tsx  # 認証コンテキスト
│       ├── pages/
│       │   ├── Home.tsx            # トップページ
│       │   ├── About.tsx           # 部紹介
│       │   ├── Members.tsx         # 部員紹介
│       │   ├── Schedule.tsx        # 練習日程（Google Maps）
│       │   ├── Welcome.tsx         # 新歓情報
│       │   ├── Gallery.tsx         # ギャラリー
│       │   ├── Contact.tsx         # お問い合わせ
│       │   └── Admin.tsx           # 管理画面（認証必須）
│       ├── components/
│       │   ├── Navbar.tsx          # ナビゲーション
│       │   ├── Footer.tsx          # フッター
│       │   ├── PageHero.tsx        # ページヘッダー
│       │   └── SectionTitle.tsx    # セクションタイトル
│       ├── App.tsx                 # ルーティング設定
│       └── index.css               # グローバルスタイル・デザイントークン
├── server/
│   ├── routers.ts                  # tRPCルーター
│   └── db.ts                       # データベース接続
├── supabase-schema.sql             # Supabase用DBスキーマ定義
└── README.md                       # このファイル
```

---

## 8. デザインについて

- **カラーパレット：** ディープネイビー × シアン × ゴールドのクリエイティブ系
- **フォント：** Playfair Display（見出し）+ Inter（本文）
- **アニメーション：** Framer Motion によるスムーズなトランジション
- **レスポンシブ：** モバイルファースト設計、PC・タブレット・スマートフォン対応

### デザインカラーを変更する

`client/src/index.css` の以下の変数を編集することで全体のカラーを変更できます。

```css
:root {
  --navy: #0a1628;       /* メインカラー（ネイビー） */
  --cyan-accent: #00d4ff; /* アクセントカラー（シアン） */
  --gold: #f0c040;       /* ゴールド */
}
```

---

## 制作メモ

このサイトは **AIバイブコーディング（Manus AI）** を活用して制作しました。
デザイン設計からDB構築（Supabase）、フロントエンド実装まで、AIとの対話を通じて効率的に開発しています。

*© 2025 青空大学水泳部（架空） — ポートフォリオ用制作物*
