import { useState, useEffect } from "react";
import { Link } from "wouter";
import { ArrowRight, Waves, Trophy, Users, Calendar, ChevronDown, Instagram } from "lucide-react";
import { noticesApi, Notice } from "@/lib/supabase";
import { format } from "date-fns";
import { ja } from "date-fns/locale";

const categoryColors: Record<string, string> = {
  general: "bg-blue-100 text-blue-700",
  event: "bg-purple-100 text-purple-700",
  result: "bg-green-100 text-green-700",
  welcome: "bg-orange-100 text-orange-700",
};
const categoryLabels: Record<string, string> = {
  general: "お知らせ",
  event: "イベント",
  result: "大会結果",
  welcome: "新歓",
};

export default function Home() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    noticesApi.getAll().then(({ data }) => {
      setNotices((data || []).slice(0, 5));
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen">
      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-gradient">
        {/* Animated background particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                width: `${80 + i * 40}px`,
                height: `${80 + i * 40}px`,
                background: `oklch(0.72 0.18 195 / 0.15)`,
                left: `${10 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
                animation: `float ${5 + i}s ease-in-out infinite`,
                animationDelay: `${i * 0.8}s`,
              }}
            />
          ))}
        </div>

        {/* Wave SVG at bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path
              d="M0,60 C240,100 480,20 720,60 C960,100 1200,20 1440,60 L1440,120 L0,120 Z"
              fill="oklch(0.97 0.01 240)"
            />
          </svg>
        </div>

        <div className="relative z-10 container text-center text-white px-4">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 text-sm font-medium text-cyan-200">
            <Waves size={14} />
            <span>Aozora University Swim Team</span>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-none tracking-tight">
            <span className="block text-white">青空大学</span>
            <span
              className="block mt-2"
              style={{
                background: "linear-gradient(135deg, oklch(0.72 0.18 195), oklch(0.85 0.15 180))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              水泳部
            </span>
          </h1>

          <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
            水面を切り裂く情熱と、仲間との絆。<br />
            青空大学水泳部は、共に高みを目指す仲間を募集しています。
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/welcome"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground font-bold rounded-full hover:scale-105 transition-all duration-300 text-base"
              style={{ boxShadow: "0 0 20px oklch(0.72 0.18 195 / 0.4), 0 0 60px oklch(0.72 0.18 195 / 0.15)" }}
            >
              新歓情報を見る
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-white font-semibold rounded-full hover:bg-white/20 transition-all duration-300 text-base border border-white/20"
              style={{ background: "rgba(255,255,255,0.08)", backdropFilter: "blur(20px)" }}
            >
              部紹介を見る
            </Link>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-28 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 text-xs">
            <span>SCROLL</span>
            <ChevronDown size={16} className="animate-bounce" />
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Users, value: "40+", label: "部員数", color: "text-blue-500" },
              { icon: Trophy, value: "15+", label: "大会入賞", color: "text-yellow-500" },
              { icon: Calendar, value: "週5日", label: "練習頻度", color: "text-green-500" },
              { icon: Waves, value: "創部30年", label: "歴史と伝統", color: "text-purple-500" },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-6 bg-card rounded-2xl border border-border card-hover shadow-sm">
                <stat.icon size={28} className={`mx-auto mb-3 ${stat.color}`} />
                <div className="text-3xl font-black text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== NOTICES ===== */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-2">Latest News</p>
              <h2 className="text-3xl md:text-4xl font-black text-foreground">お知らせ</h2>
            </div>
          </div>

          <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
            {loading ? (
              <div className="p-8 text-center text-muted-foreground">読み込み中...</div>
            ) : notices.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">お知らせはありません</div>
            ) : (
              <ul className="divide-y divide-border">
                {notices.map((notice) => (
                  <li key={notice.id} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 px-6 py-4 hover:bg-muted/30 transition-colors">
                    <div className="flex items-center gap-3 sm:w-52 shrink-0">
                      <time className="text-sm text-muted-foreground whitespace-nowrap">
                        {format(new Date(notice.published_at), "yyyy.MM.dd", { locale: ja })}
                      </time>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium whitespace-nowrap ${categoryColors[notice.category]}`}>
                        {categoryLabels[notice.category]}
                      </span>
                      {notice.is_pinned && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-red-100 text-red-600 font-medium">固定</span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-foreground flex-1">{notice.title}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* ===== WELCOME CTA ===== */}
      <section className="py-20 bg-ocean-gradient relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10" style={{ background: "oklch(0.72 0.18 195)" }} />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10" style={{ background: "oklch(0.72 0.18 195)" }} />
        </div>
        <div className="container relative z-10 text-center text-white">
          <p className="text-cyan-300 font-semibold text-sm tracking-widest uppercase mb-4">Join Us</p>
          <h2 className="text-4xl md:text-5xl font-black mb-6">新入生・新歓情報</h2>
          <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">
            水泳経験は問いません。泳ぎが好きな方、チームスポーツに挑戦したい方、ぜひ一度見学に来てください！
          </p>
          <Link
            href="/welcome"
            className="inline-flex items-center gap-2 px-10 py-4 bg-secondary text-secondary-foreground font-bold rounded-full hover:scale-105 transition-all duration-300 text-base"
            style={{ boxShadow: "0 0 20px oklch(0.72 0.18 195 / 0.4)" }}
          >
            新歓詳細を見る
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* ===== INSTAGRAM ===== */}
      <section className="py-20 bg-background">
        <div className="container text-center">
          <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-2">Social Media</p>
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4">Instagram</h2>
          <p className="text-muted-foreground mb-10">日々の活動や大会の様子をInstagramで発信しています</p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center max-w-2xl mx-auto">
            {[
              { handle: "@aozora_swim", label: "公式アカウント", url: "https://www.instagram.com/" },
              { handle: "@aozora_shinkan", label: "新歓アカウント", url: "https://www.instagram.com/" },
            ].map((acc) => (
              <a
                key={acc.handle}
                href={acc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center gap-4 p-5 rounded-2xl border border-border hover:border-pink-300 hover:bg-pink-50/50 transition-all duration-300 group card-hover"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center shrink-0">
                  <Instagram size={22} className="text-white" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-foreground">{acc.handle}</p>
                  <p className="text-xs text-muted-foreground">{acc.label}</p>
                </div>
                <ArrowRight size={16} className="ml-auto text-muted-foreground group-hover:text-pink-500 transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ===== QUICK LINKS ===== */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-2 text-center">Explore</p>
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-10 text-center">各ページへ</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { href: "/about", title: "部紹介", desc: "部の理念・活動内容・施設情報", emoji: "🏊", gradient: "from-blue-500 to-cyan-500" },
              { href: "/members", title: "部員紹介", desc: "学年ごとの部員プロフィール", emoji: "👥", gradient: "from-purple-500 to-blue-500" },
              { href: "/schedule", title: "練習日程", desc: "週間スケジュールとアクセス", emoji: "📅", gradient: "from-green-500 to-teal-500" },
              { href: "/gallery", title: "ギャラリー", desc: "大会・イベントの写真集", emoji: "📸", gradient: "from-orange-500 to-red-500" },
              { href: "/welcome", title: "新歓情報", desc: "入部案内とよくある質問", emoji: "🎉", gradient: "from-yellow-500 to-orange-500" },
              { href: "/contact", title: "お問い合わせ", desc: "ご質問・見学申し込み", emoji: "✉️", gradient: "from-pink-500 to-purple-500" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative bg-card rounded-2xl border border-border p-6 card-hover overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-24 h-24 rounded-full bg-gradient-to-br ${item.gradient} opacity-10 group-hover:opacity-20 transition-opacity -translate-y-8 translate-x-8`} />
                <div className="text-3xl mb-3">{item.emoji}</div>
                <h3 className="text-lg font-bold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
                <div className="mt-4 flex items-center gap-1 text-secondary text-sm font-semibold">
                  詳しく見る <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
