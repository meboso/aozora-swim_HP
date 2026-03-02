import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import { trpc } from "@/lib/trpc";
import { Calendar, MapPin, ChevronDown, ChevronUp, Instagram, MessageCircle } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-muted/50 transition-colors"
      >
        <span className="font-medium text-foreground text-sm md:text-base pr-4">{question}</span>
        {open ? (
          <ChevronUp size={18} className="text-gold flex-shrink-0" />
        ) : (
          <ChevronDown size={18} className="text-muted-foreground flex-shrink-0" />
        )}
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 pb-4 text-sm text-muted-foreground leading-relaxed border-t border-border pt-4">
          {answer}
        </div>
      </div>
    </div>
  );
}

export default function Welcome() {
  const { data: events } = trpc.welcomeEvents.list.useQuery();
  const { data: faqs } = trpc.welcomeFaqs.list.useQuery();

  return (
    <div>
      <PageHero title="新歓情報" subtitle="Welcome 2026" />

      {/* Hero message */}
      <section className="py-16 bg-background">
        <div className="container max-w-3xl mx-auto text-center">
          <p className="font-serif-display text-2xl md:text-3xl font-light text-foreground/80 leading-relaxed mb-4">
            2026年度 新入部員を大募集中！
          </p>
          <p className="text-muted-foreground leading-relaxed">
            選手・トレーナー共に大歓迎です。<br />
            初心者の方も、経験者の方も、まずは気軽に見学・体験にお越しください。
          </p>
        </div>
      </section>

      {/* Events */}
      <section className="py-16 bg-muted/50">
        <div className="container">
          <SectionTitle title="新歓イベント日程" subtitle="Events" />
          <div className="max-w-3xl mx-auto space-y-4">
            {events && events.length > 0 ? (
              events.map((event, i) => (
                <div
                  key={event.id}
                  className="flex gap-4 bg-white rounded-xl p-6 card-shadow border border-border"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-navy flex items-center justify-center text-white font-serif-display font-semibold text-sm">
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground mb-1">{event.title}</h3>
                    <div className="flex flex-wrap gap-3 mb-2">
                      <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Calendar size={14} className="text-gold" />
                        {new Date(event.eventDate).toLocaleDateString("ja-JP", {
                          month: "long",
                          day: "numeric",
                          weekday: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                      {event.location && (
                        <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                          <MapPin size={14} className="text-gold" />
                          {event.location}
                        </span>
                      )}
                    </div>
                    {event.description && (
                      <p className="text-sm text-muted-foreground">{event.description}</p>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <p>イベント情報は準備中です</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Join Guide */}
      <section className="py-20 bg-background">
        <div className="container">
          <SectionTitle title="入部案内" subtitle="How to Join" />
          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { step: "01", title: "見学・体験", desc: "まずは練習を見学したり、体験練習に参加してみてください。事前連絡不要です！" },
              { step: "02", title: "説明会参加", desc: "新歓説明会で部の活動内容や雰囲気を詳しく知ることができます。" },
              { step: "03", title: "入部手続き", desc: "入部を決めたら、幹部に声をかけてください。必要な手続きをご案内します。" },
            ].map((item) => (
              <div key={item.step} className="text-center p-6 rounded-xl border border-border bg-white card-shadow">
                <div className="font-serif-display text-4xl font-light text-gold mb-3">{item.step}</div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <SectionTitle title="よくある質問" subtitle="FAQ" />
          <div className="max-w-2xl mx-auto space-y-3">
            {faqs && faqs.length > 0 ? (
              faqs.map((faq) => (
                <FaqItem key={faq.id} question={faq.question} answer={faq.answer} />
              ))
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <p>FAQは準備中です</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-navy">
        <div className="container text-center">
          <SectionTitle title="お気軽にご連絡ください" subtitle="Contact" light />
          <p className="text-white/60 max-w-xl mx-auto mb-8 leading-relaxed">
            ご質問・見学のご希望など、お気軽にInstagramのDMまたはお問い合わせフォームからご連絡ください。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://www.instagram.com/kust_shinkan/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity"
            >
              <Instagram size={18} />
              Instagram DM
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/40 text-white text-sm font-medium rounded-lg hover:bg-white/10 transition-colors"
            >
              <MessageCircle size={18} />
              お問い合わせフォーム
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
