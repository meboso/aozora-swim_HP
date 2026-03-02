import { useState, useEffect } from "react";
import { Link } from "wouter";
import { ArrowRight, ChevronDown, ChevronUp, Waves, Star } from "lucide-react";
import { faqsApi, WelcomeFaq } from "@/lib/supabase";

export default function Welcome() {
  const [faqs, setFaqs] = useState<WelcomeFaq[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    faqsApi.getAll().then(({ data }) => {
      setFaqs(data || []);
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-24 bg-hero-gradient overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          {["🎉", "🏊", "⭐", "💙", "🌊"].map((emoji, i) => (
            <div key={i} className="absolute text-2xl opacity-20"
              style={{ left: `${10 + i * 20}%`, top: `${20 + (i % 3) * 25}%`, animation: `float ${4 + i}s ease-in-out infinite`, animationDelay: `${i * 0.6}s` }}>
              {emoji}
            </div>
          ))}
        </div>
        <div className="container relative z-10 text-center text-white">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6 text-sm text-cyan-200">
            <Star size={14} /> Welcome 2026
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-4">新歓情報</h1>
          <p className="text-white/70 text-lg">2026年度 新入部員募集中！</p>
        </div>
      </section>

      {/* Welcome Message */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-2">Message</p>
            <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">水泳部へようこそ</h2>
            <p className="text-muted-foreground leading-relaxed text-lg mb-4">
              青空大学水泳部は、選手・トレーナー共に大募集中です！
            </p>
            <p className="text-muted-foreground leading-relaxed">
              水泳経験は問いません。「水泳が好き」「チームスポーツに挑戦したい」「大学でも泳ぎたい」など、
              どんな動機でも大歓迎です。まずは気軽に見学・体験にお越しください！
            </p>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-2 text-center">Events</p>
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-12 text-center">新歓イベント</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { date: "4月5日(土)", title: "新歓説明会", desc: "部活動の説明・質問会。先輩部員と気軽に話せます。", time: "13:00〜15:00", location: "青空大学 学生会館", emoji: "📢" },
              { date: "4月12日(土)", title: "体験練習①", desc: "実際にプールで泳いでみよう！初心者も大歓迎。", time: "10:00〜12:00", location: "青空大学 屋内プール", emoji: "🏊" },
              { date: "4月19日(土)", title: "体験練習②", desc: "2回目の体験練習。前回参加できなかった方もどうぞ。", time: "10:00〜12:00", location: "青空大学 屋内プール", emoji: "🌊" },
              { date: "4月26日(土)", title: "新歓BBQ", desc: "部員と一緒にBBQ！楽しい雰囲気を体感してください。", time: "12:00〜16:00", location: "青空大学 グラウンド横", emoji: "🍖" },
              { date: "5月3日(土)", title: "新歓合宿", desc: "1泊2日の新歓合宿。部員との絆を深めよう！", time: "8:00〜翌17:00", location: "青空県内（詳細後日）", emoji: "⛺" },
              { date: "随時", title: "見学・個別相談", desc: "いつでも見学OK！Instagramや問い合わせフォームからご連絡を。", time: "練習時間に合わせて", location: "青空大学 屋内プール", emoji: "👀" },
            ].map((event) => (
              <div key={event.title} className="bg-card rounded-2xl border border-border overflow-hidden card-hover">
                <div className="bg-secondary/10 px-6 py-4 border-b border-border">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{event.emoji}</span>
                    <span className="text-sm font-bold text-secondary">{event.date}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-foreground mb-2">{event.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{event.desc}</p>
                  <div className="space-y-1 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">🕐 {event.time}</div>
                    <div className="flex items-center gap-1">📍 {event.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Join */}
      <section className="py-20 bg-ocean-gradient text-white">
        <div className="container">
          <p className="text-cyan-300 font-semibold text-sm tracking-widest uppercase mb-2 text-center">How to Join</p>
          <h2 className="text-3xl md:text-4xl font-black mb-12 text-center">入部の流れ</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: "01", title: "見学・体験", desc: "まずは見学や体験練習に参加してみてください。雰囲気を確かめてから決めてOK！", icon: "👀" },
              { step: "02", title: "入部申込", desc: "入部を希望する場合は、入部申込書に記入して提出してください。", icon: "📝" },
              { step: "03", title: "部員として活動開始！", desc: "歓迎会を経て、正式に部員として活動スタート。一緒に頑張りましょう！", icon: "🎉" },
            ].map((item, i) => (
              <div key={item.step} className="text-center glass rounded-2xl p-8">
                <div className="text-4xl mb-3">{item.icon}</div>
                <div className="text-cyan-300 font-black text-sm tracking-widest mb-2">STEP {item.step}</div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{item.desc}</p>
                {i < 2 && (
                  <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 text-cyan-300">
                    <ArrowRight size={24} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-background">
        <div className="container">
          <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-2 text-center">FAQ</p>
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-12 text-center">よくある質問</h2>
          <div className="max-w-3xl mx-auto space-y-3">
            {loading ? (
              <div className="text-center py-8 text-muted-foreground">読み込み中...</div>
            ) : faqs.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">FAQはありません</div>
            ) : (
              faqs.map(faq => (
                <div key={faq.id} className="bg-card rounded-2xl border border-border overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                    className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-muted/30 transition-colors"
                  >
                    <span className="font-semibold text-foreground flex items-start gap-3">
                      <span className="text-secondary font-black shrink-0">Q.</span>
                      {faq.question}
                    </span>
                    {openFaq === faq.id ? (
                      <ChevronUp size={18} className="text-secondary shrink-0 ml-4" />
                    ) : (
                      <ChevronDown size={18} className="text-muted-foreground shrink-0 ml-4" />
                    )}
                  </button>
                  {openFaq === faq.id && (
                    <div className="px-6 pb-5 border-t border-border">
                      <p className="text-muted-foreground leading-relaxed pt-4 flex gap-3">
                        <span className="text-secondary font-black shrink-0">A.</span>
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-muted/30">
        <div className="container text-center">
          <Waves size={40} className="mx-auto mb-4 text-secondary" />
          <h2 className="text-3xl font-black text-foreground mb-4">まずは見学に来てください！</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            どんな小さな疑問でも、お気軽にお問い合わせください。
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground font-bold rounded-full hover:scale-105 transition-all duration-300"
          >
            お問い合わせ・見学申込 <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
