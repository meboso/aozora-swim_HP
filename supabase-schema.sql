-- =============================================
-- 青空大学水泳部 公式HP - Supabase Schema
-- =============================================

-- お知らせテーブル
CREATE TABLE IF NOT EXISTS notices (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  category VARCHAR(50) NOT NULL DEFAULT 'general' CHECK (category IN ('general','event','result','welcome')),
  is_pinned BOOLEAN NOT NULL DEFAULT false,
  published_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 部員テーブル
CREATE TABLE IF NOT EXISTS members (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  grade VARCHAR(10) NOT NULL CHECK (grade IN ('1','2','3','4')),
  role VARCHAR(100),
  specialty VARCHAR(100),
  comment TEXT,
  image_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ギャラリーテーブル
CREATE TABLE IF NOT EXISTS gallery (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(255),
  description TEXT,
  image_url TEXT NOT NULL,
  file_key TEXT NOT NULL,
  category VARCHAR(50) NOT NULL DEFAULT 'other' CHECK (category IN ('competition','event','practice','other')),
  taken_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- お問い合わせテーブル
CREATE TABLE IF NOT EXISTS contacts (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(320) NOT NULL,
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 練習スケジュールテーブル
CREATE TABLE IF NOT EXISTS schedules (
  id BIGSERIAL PRIMARY KEY,
  day_of_week INTEGER NOT NULL CHECK (day_of_week BETWEEN 0 AND 6),
  start_time VARCHAR(10) NOT NULL,
  end_time VARCHAR(10) NOT NULL,
  location VARCHAR(255) NOT NULL,
  description TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 新歓FAQテーブル
CREATE TABLE IF NOT EXISTS welcome_faqs (
  id BIGSERIAL PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 管理者テーブル（Supabase Authと連携）
CREATE TABLE IF NOT EXISTS admins (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  email VARCHAR(320) NOT NULL,
  name VARCHAR(100),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id),
  UNIQUE(email)
);

-- =============================================
-- Row Level Security (RLS) 設定
-- =============================================

-- notices: 全員読み取り可、管理者のみ書き込み可
ALTER TABLE notices ENABLE ROW LEVEL SECURITY;
CREATE POLICY "notices_select_all" ON notices FOR SELECT USING (true);
CREATE POLICY "notices_insert_admin" ON notices FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
);
CREATE POLICY "notices_update_admin" ON notices FOR UPDATE USING (
  EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
);
CREATE POLICY "notices_delete_admin" ON notices FOR DELETE USING (
  EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
);

-- members: 全員読み取り可、管理者のみ書き込み可
ALTER TABLE members ENABLE ROW LEVEL SECURITY;
CREATE POLICY "members_select_all" ON members FOR SELECT USING (true);
CREATE POLICY "members_insert_admin" ON members FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
);
CREATE POLICY "members_update_admin" ON members FOR UPDATE USING (
  EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
);
CREATE POLICY "members_delete_admin" ON members FOR DELETE USING (
  EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
);

-- gallery: 全員読み取り可、管理者のみ書き込み可
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
CREATE POLICY "gallery_select_all" ON gallery FOR SELECT USING (true);
CREATE POLICY "gallery_insert_admin" ON gallery FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
);
CREATE POLICY "gallery_update_admin" ON gallery FOR UPDATE USING (
  EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
);
CREATE POLICY "gallery_delete_admin" ON gallery FOR DELETE USING (
  EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
);

-- contacts: 全員挿入可、管理者のみ読み取り・更新可
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "contacts_insert_all" ON contacts FOR INSERT WITH CHECK (true);
CREATE POLICY "contacts_select_admin" ON contacts FOR SELECT USING (
  EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
);
CREATE POLICY "contacts_update_admin" ON contacts FOR UPDATE USING (
  EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
);
CREATE POLICY "contacts_delete_admin" ON contacts FOR DELETE USING (
  EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
);

-- schedules: 全員読み取り可、管理者のみ書き込み可
ALTER TABLE schedules ENABLE ROW LEVEL SECURITY;
CREATE POLICY "schedules_select_all" ON schedules FOR SELECT USING (true);
CREATE POLICY "schedules_insert_admin" ON schedules FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
);
CREATE POLICY "schedules_update_admin" ON schedules FOR UPDATE USING (
  EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
);
CREATE POLICY "schedules_delete_admin" ON schedules FOR DELETE USING (
  EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
);

-- welcome_faqs: 全員読み取り可、管理者のみ書き込み可
ALTER TABLE welcome_faqs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "welcome_faqs_select_all" ON welcome_faqs FOR SELECT USING (true);
CREATE POLICY "welcome_faqs_insert_admin" ON welcome_faqs FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
);
CREATE POLICY "welcome_faqs_update_admin" ON welcome_faqs FOR UPDATE USING (
  EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
);
CREATE POLICY "welcome_faqs_delete_admin" ON welcome_faqs FOR DELETE USING (
  EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
);

-- admins: 管理者のみ読み取り可
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;
CREATE POLICY "admins_select_admin" ON admins FOR SELECT USING (
  EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
);

-- =============================================
-- サンプルデータ
-- =============================================

INSERT INTO notices (title, content, category, is_pinned, published_at) VALUES
('【重要】2025年度新歓説明会のお知らせ', '4月5日（土）に新歓説明会を開催します。場所は青空大学第一体育館です。水着・タオルをお持ちください。', 'welcome', true, NOW() - INTERVAL '2 days'),
('春季大会 結果報告', '先日行われた春季学生水泳大会にて、男子200m自由形で優勝しました！応援ありがとうございました。', 'result', false, NOW() - INTERVAL '7 days'),
('練習場所変更のお知らせ（4月）', '4月の第2週は大学プールのメンテナンスのため、市民プールでの練習となります。', 'general', false, NOW() - INTERVAL '14 days'),
('2025年度部員募集中！', '新入生・在学生問わず随時入部受付中です。見学だけでも大歓迎！まずはお気軽にご連絡ください。', 'welcome', true, NOW() - INTERVAL '1 day');

INSERT INTO members (name, grade, role, specialty, comment, sort_order) VALUES
('青山 蒼太', '4', '部長', '自由形・バタフライ', '水泳を通じて仲間と共に成長できる部活にしたいです！', 1),
('空野 凛', '4', '副部長', '背泳ぎ', '4年間の集大成として全力で取り組みます。', 2),
('海原 颯', '3', '主将補佐', '平泳ぎ', '練習の雰囲気作りを大切にしています。', 3),
('波多 美咲', '3', 'マネージャー', '—', 'みんなのサポートを全力でします！', 4),
('川上 大輝', '2', '部員', '自由形', '先輩に追いつけるよう毎日頑張ります。', 5),
('湖山 さくら', '2', '部員', 'バタフライ', '大会で入賞することが目標です。', 6),
('河野 翔', '1', '部員', '自由形', '初心者ですが一生懸命頑張ります！', 7),
('泉 ひかり', '1', '部員', '背泳ぎ', '水泳が大好きです。よろしくお願いします！', 8);

INSERT INTO schedules (day_of_week, start_time, end_time, location, description, is_active) VALUES
(1, '18:00', '20:00', '青空大学 第一プール', '月曜練習：基礎トレーニング・フォーム確認', true),
(2, '18:00', '20:00', '青空大学 第一プール', '火曜練習：スピードトレーニング', true),
(3, '18:00', '20:00', '青空大学 第一プール', '水曜練習：持久力トレーニング', true),
(4, '18:00', '20:00', '青空大学 第一プール', '木曜練習：テクニック練習', true),
(6, '09:00', '12:00', '青空大学 第一プール', '土曜練習：長距離・総合練習', true);

INSERT INTO welcome_faqs (question, answer, sort_order) VALUES
('泳げなくても入部できますか？', 'もちろんです！初心者の方も大歓迎です。基礎から丁寧に指導しますので安心してください。', 1),
('どんな種目がありますか？', '自由形・背泳ぎ・平泳ぎ・バタフライの4種目と、個人メドレー・リレーに取り組んでいます。', 2),
('練習はどのくらいありますか？', '週5日（月〜木・土）練習があります。授業や試験期間は調整可能です。', 3),
('費用はどのくらいかかりますか？', '月額部費3,000円と年間施設費5,000円が必要です。遠征費は別途かかります。', 4),
('マネージャーとして入部できますか？', 'はい！マネージャーも大募集中です。部員のサポートをしてくれる方をお待ちしています。', 5),
('見学だけでも大丈夫ですか？', 'もちろんです！まずは気軽に見学に来てください。練習後に部員と話す機会も設けています。', 6);
