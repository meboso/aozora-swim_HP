import { Link } from "wouter";
import { ArrowRight, Calendar, Users, Image, ChevronDown, Instagram } from "lucide-react";
import { trpc } from "@/lib/trpc";
import SectionTitle from "@/components/SectionTitle";

const CATEGORY_LABELS: Record<string, string> = {
  general: "一般",
  event: "イベント",
  result: "大会結果",
  welcome: "新歓",
};

const CATEGORY_COLORS: Record<string, string> = {
  general: "bg-blue-100 text-blue-700",
  event: "bg-purple-100 text-purple-700",
  result: "bg-green-100 text-green-700",
  welcome: "bg-yellow-100 text-yellow-700",
};

export default function Home() {
  const { data: notices } = trpc.notices.list.useQuery();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0 bg-navy-dark"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1530549387789-4c1017266635?w=1920&q=80')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="hero-overlay absolute inset-0" />

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <p className="text-xs tracking-[0.4em] uppercase text-yellow-300/80 mb-6 animate-fade-in">
            Kanazawa University
          </p>
          <h1 className="font-serif-display text-5xl md:text-7xl lg:text-8xl font-light text-white tracking-wider mb-4 leading-tight">
            Swim Team
          </h1>
          <p className="font-serif-display text-xl md:text-2xl text-white/70 font-light tracking-widest mb-2">
            金沢大学水泳部
          </p>
          <span className="block w-16 h-px mx-auto my-8" style={{ background: "oklch(0.75 0.12 75)" }} />
          <p className="text-white/60 text-sm md:text-base leading-relaxed max-w-xl mx-auto mb-10">
            水泳を通じて、心身ともに成長し、<br className="hidden sm:block" />
            仲間と共に最高の4年間を。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/welcome"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent text-accent-foreground text-sm font-medium tracking-wider hover:bg-accent/90 transition-all duration-300 rounded-sm"
            >
              新歓情報を見る
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-8 py-3.5 border border-white/40 text-white text-sm font-medium tracking-wider hover:bg-white/10 transition-all duration-300 rounded-sm"
            >
              部紹介を見る
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown size={16} className="animate-bounce" />
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { href: "/members", icon: Users, label: "部員紹介", sub: "Members" },
              { href: "/schedule", icon: Calendar, label: "練習日程", sub: "Schedule" },
              { href: "/gallery", icon: Image, label: "ギャラリー", sub: "Gallery" },
              { href: "/welcome", icon: ArrowRight, label: "新歓情報", sub: "Welcome" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col items-center gap-3 p-6 rounded-lg border border-border hover:border-primary/30 hover:bg-primary/3 transition-all duration-300 card-shadow-hover"
              >
                <div className="w-12 h-12 rounded-full bg-primary/8 flex items-center justify-center group-hover:bg-primary/15 transition-colors duration-300">
                  <item.icon size={20} className="text-primary" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-foreground">{item.label}</p>
                  <p className="text-xs text-muted-foreground tracking-wider">{item.sub}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle
                title="金沢大学水泳部について"
                subtitle="About Us"
                center={false}
              />
              <p className="text-muted-foreground leading-relaxed mb-4">
                金沢大学水泳部は、石川県金沢市の金沢大学に所属する体育会の水泳部です。
                選手・トレーナーが一体となり、互いに高め合いながら日々練習に励んでいます。
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                北信越大会や全国大会を目指す競技面はもちろん、合宿・新歓・追いコンなど
                充実した部活動を通じて、かけがえのない仲間と出会えます。
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all duration-300"
              >
                詳しく見る <ArrowRight size={16} />
              </Link>
            </div>
            <div className="relative">
              <div
                className="aspect-[4/3] rounded-lg overflow-hidden card-shadow"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1560090995-01632a28895b?w=800&q=80')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              <div className="absolute -bottom-4 -left-4 bg-navy text-white p-4 rounded-lg card-shadow">
                <p className="font-serif-display text-2xl font-semibold text-gold">30+</p>
                <p className="text-xs text-white/60 tracking-wider">部員数</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Notices */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <SectionTitle title="お知らせ" subtitle="News & Updates" />
          <div className="max-w-3xl mx-auto space-y-3">
            {notices && notices.length > 0 ? (
              notices.slice(0, 5).map((notice) => (
                <div
                  key={notice.id}
                  className="flex flex-col sm:flex-row sm:items-center gap-3 bg-white rounded-lg px-6 py-4 card-shadow"
                >
                  <div className="flex items-center gap-3 sm:min-w-0">
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {new Date(notice.publishedAt).toLocaleDateString("ja-JP")}
                    </span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium whitespace-nowrap ${
                        CATEGORY_COLORS[notice.category] ?? "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {CATEGORY_LABELS[notice.category] ?? notice.category}
                    </span>
                  </div>
                  <p className="text-sm text-foreground font-medium sm:truncate">{notice.title}</p>
                  {notice.isPinned && (
                    <span className="text-xs text-accent font-medium whitespace-nowrap ml-auto">📌 固定</span>
                  )}
                </div>
              ))
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <p>お知らせはまだありません</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Welcome CTA */}
      <section className="py-20 md:py-28 bg-navy relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=60')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative z-10 container text-center">
          <SectionTitle
            title="2026年度 新入部員募集中"
            subtitle="Welcome 2026"
            light
          />
          <p className="text-white/60 max-w-xl mx-auto mb-8 leading-relaxed">
            選手・トレーナー共に大募集中です！<br />
            初心者の方も大歓迎。まずは気軽に見学・体験にお越しください。
          </p>
          <Link
            href="/welcome"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent text-accent-foreground text-sm font-medium tracking-wider hover:bg-accent/90 transition-all duration-300 rounded-sm"
          >
            新歓情報を見る <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Instagram */}
      <section className="py-20 bg-white">
        <div className="container">
          <SectionTitle title="Instagram" subtitle="Follow Us" />
          <div className="flex flex-col sm:flex-row justify-center gap-6 max-w-2xl mx-auto">
            <a
              href="https://www.instagram.com/kustbot/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 rounded-xl border border-border hover:border-pink-300 hover:bg-pink-50/50 transition-all duration-300 group card-shadow-hover"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center flex-shrink-0">
                <Instagram size={22} className="text-white" />
              </div>
              <div>
                <p className="font-medium text-foreground">@kustbot</p>
                <p className="text-xs text-muted-foreground">公式アカウント</p>
              </div>
              <ArrowRight size={16} className="ml-auto text-muted-foreground group-hover:text-pink-500 transition-colors" />
            </a>
            <a
              href="https://www.instagram.com/kust_shinkan/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 rounded-xl border border-border hover:border-pink-300 hover:bg-pink-50/50 transition-all duration-300 group card-shadow-hover"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center flex-shrink-0">
                <Instagram size={22} className="text-white" />
              </div>
              <div>
                <p className="font-medium text-foreground">@kust_shinkan</p>
                <p className="text-xs text-muted-foreground">新歓アカウント</p>
              </div>
              <ArrowRight size={16} className="ml-auto text-muted-foreground group-hover:text-pink-500 transition-colors" />
            </a>
          </div>
          {/* Instagram embed placeholder */}
          <div className="mt-10 text-center">
            <p className="text-xs text-muted-foreground mb-4">最新の投稿はInstagramでチェック！</p>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-2 max-w-2xl mx-auto">
              {Array.from({ length: 6 }).map((_, i) => (
                <a
                  key={i}
                  href="https://www.instagram.com/kustbot/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aspect-square rounded-md overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 hover:opacity-80 transition-opacity"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-${
                      [
                        "1530549387789-4c1017266635",
                        "1560090995-01632a28895b",
                        "1571019613454-1cb2f99b2d8b",
                        "1519315901367-f34ff9154487",
                        "1544551763-46a013bb70d5",
                        "1507003211169-0a1dd7228f2d",
                      ][i]
                    }?w=200&q=60')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
