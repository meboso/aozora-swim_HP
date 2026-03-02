import { useState } from "react";
import { Mail, Send, CheckCircle, Waves, Instagram } from "lucide-react";
import { contactsApi } from "@/lib/supabase";
import { trpc } from "@/lib/trpc";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const notifyOwner = trpc.system.notifyOwner.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError("必須項目を入力してください");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const { error: sbError } = await contactsApi.create({
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
      });
      if (sbError) throw sbError;
      // 幹部への通知
      await notifyOwner.mutateAsync({
        title: `【お問い合わせ】${form.subject || "件名なし"}`,
        content: `差出人: ${form.name}（${form.email}）\n\n${form.message}`,
      });
      setDone(true);
    } catch {
      setError("送信に失敗しました。しばらく経ってから再度お試しください。");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-24 bg-hero-gradient overflow-hidden">
        <div className="container relative z-10 text-center text-white">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6 text-sm text-cyan-200">
            <Mail size={14} /> Contact
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-4">お問い合わせ</h1>
          <p className="text-white/70 text-lg">ご質問・見学申し込みはこちら</p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Info */}
            <div className="space-y-6">
              <div>
                <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-2">Contact Info</p>
                <h2 className="text-3xl font-black text-foreground mb-4">お気軽にどうぞ</h2>
                <p className="text-muted-foreground leading-relaxed">
                  見学・体験・入部に関するご質問など、どんなことでもお気軽にお問い合わせください。
                  2〜3営業日以内にご返信いたします。
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-card rounded-2xl border border-border">
                  <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                    <Instagram size={18} className="text-secondary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm mb-1">Instagram DM</p>
                    <p className="text-muted-foreground text-sm">@aozora_swim または @aozora_shinkan</p>
                    <p className="text-xs text-muted-foreground mt-1">即時対応可能な場合が多いです</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-card rounded-2xl border border-border">
                  <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-secondary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm mb-1">メールフォーム</p>
                    <p className="text-muted-foreground text-sm">右のフォームからお送りください</p>
                    <p className="text-xs text-muted-foreground mt-1">2〜3営業日以内に返信します</p>
                  </div>
                </div>
              </div>
              <div className="bg-secondary/10 rounded-2xl border border-secondary/20 p-6">
                <Waves size={24} className="text-secondary mb-3" />
                <h3 className="font-bold text-foreground mb-2">見学について</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  練習の見学は随時受け付けています。練習時間（平日17:00〜20:00 / 土日9:00〜12:00）に
                  青空大学屋内プールへお越しください。事前連絡があると助かります！
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
              {done ? (
                <div className="text-center py-8">
                  <CheckCircle size={56} className="mx-auto mb-4 text-green-500" />
                  <h3 className="text-xl font-black text-foreground mb-2">送信完了！</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    お問い合わせありがとうございます。<br />
                    2〜3営業日以内にご返信いたします。
                  </p>
                  <button
                    onClick={() => { setDone(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                    className="mt-6 text-sm text-secondary font-semibold hover:underline"
                  >
                    別のお問い合わせをする
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-xl font-black text-foreground mb-2">お問い合わせフォーム</h3>
                  {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
                      {error}
                    </div>
                  )}
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-1.5">
                      お名前 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      placeholder="山田 太郎"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-1.5">
                      メールアドレス <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      placeholder="example@email.com"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-1.5">件名</label>
                    <input
                      type="text"
                      value={form.subject}
                      onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                      placeholder="見学について / 入部について など"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-1.5">
                      メッセージ <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      rows={5}
                      placeholder="ご質問・ご要望をお書きください"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 py-4 bg-secondary text-secondary-foreground font-bold rounded-xl hover:bg-secondary/90 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>送信中...</>
                    ) : (
                      <><Send size={18} /> 送信する</>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
