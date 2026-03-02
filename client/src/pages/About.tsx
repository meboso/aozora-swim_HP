import { Waves, Target, Heart, Zap, MapPin, Clock, Users } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-24 bg-hero-gradient overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="absolute rounded-full opacity-10"
              style={{ width: `${120 + i * 60}px`, height: `${120 + i * 60}px`, background: "oklch(0.72 0.18 195)", left: `${5 + i * 25}%`, top: `${10 + (i % 2) * 40}%`, animation: `float ${6 + i}s ease-in-out infinite`, animationDelay: `${i * 1.2}s` }} />
          ))}
        </div>
        <div className="container relative z-10 text-center text-white">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6 text-sm text-cyan-200">
            <Waves size={14} /> About Us
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-4">部紹介</h1>
          <p className="text-white/70 text-lg max-w-xl mx-auto">青空大学水泳部について</p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-2 text-center">Philosophy</p>
            <h2 className="text-3xl md:text-4xl font-black text-foreground mb-12 text-center">部の理念</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Target, title: "競技力の向上", desc: "北信越大会・全国大会を目標に、個人の技術向上とチームとしての総合力を高めます。", color: "text-blue-500", bg: "bg-blue-50" },
                { icon: Heart, title: "絆と仲間", desc: "水泳を通じた仲間との絆を大切にし、互いに支え合い、共に成長する環境を作ります。", color: "text-pink-500", bg: "bg-pink-50" },
                { icon: Zap, title: "文武両道", desc: "学業と部活動を両立し、社会に貢献できる人材の育成を目指します。", color: "text-yellow-500", bg: "bg-yellow-50" },
              ].map((item) => (
                <div key={item.title} className={`${item.bg} rounded-2xl p-8 text-center card-hover`}>
                  <div className={`w-14 h-14 rounded-full bg-white flex items-center justify-center mx-auto mb-4 shadow-sm`}>
                    <item.icon size={28} className={item.color} />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-3">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div>
              <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-2">About</p>
              <h2 className="text-3xl font-black text-foreground mb-6">青空大学水泳部とは</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>青空大学水泳部は、選手・トレーナーが一体となり、互いに高め合いながら日々練習に励んでいます。</p>
                <p>北信越大会や全国大会を目指す競技面はもちろん、合宿・新歓・追いコンなど充実した部活動を通じて、かけがえのない仲間と出会えます。</p>
                <p>水泳経験者はもちろん、大学から始める初心者の方も大歓迎です。選手だけでなく、トレーナーとして部を支えたい方も募集しています。</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "部員数", value: "約40名", icon: Users },
                { label: "練習日数", value: "週5日", icon: Clock },
                { label: "練習場所", value: "青空大学プール", icon: MapPin },
                { label: "創部年", value: "1994年", icon: Waves },
              ].map((item) => (
                <div key={item.label} className="bg-card rounded-2xl p-6 border border-border text-center card-hover">
                  <item.icon size={24} className="mx-auto mb-2 text-secondary" />
                  <div className="text-2xl font-black text-foreground mb-1">{item.value}</div>
                  <div className="text-xs text-muted-foreground font-medium">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Activities */}
      <section className="py-20 bg-background">
        <div className="container">
          <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-2 text-center">Activities</p>
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-12 text-center">活動内容</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { title: "競技練習", desc: "各種目の技術向上を目指し、週5日の練習を実施。コーチ・先輩の指導のもと、個人の目標に合わせたメニューで取り組みます。", emoji: "🏊" },
              { title: "大会参加", desc: "北信越学生水泳競技大会をはじめ、各種大会に積極的に参加。全国大会出場を目指して日々練習しています。", emoji: "🏆" },
              { title: "合宿", desc: "夏・冬の合宿では、集中的なトレーニングと共に部員同士の絆を深めます。", emoji: "⛺" },
              { title: "新歓イベント", desc: "春の新歓では、見学・体験会を開催。新入生が水泳部の雰囲気を体感できる機会を多く設けています。", emoji: "🎉" },
              { title: "トレーナー活動", desc: "選手をサポートするトレーナーも活躍。テーピングやコンディショニングなど、専門的な知識を身につけられます。", emoji: "💪" },
              { title: "交流・親睦", desc: "追いコン・BBQ・観戦会など、競技以外の交流も充実。4年間の思い出を仲間と作ります。", emoji: "🤝" },
            ].map((item) => (
              <div key={item.title} className="bg-card rounded-2xl border border-border p-6 card-hover">
                <div className="text-3xl mb-3">{item.emoji}</div>
                <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facility */}
      <section className="py-20 bg-ocean-gradient text-white">
        <div className="container">
          <p className="text-cyan-300 font-semibold text-sm tracking-widest uppercase mb-2 text-center">Facility</p>
          <h2 className="text-3xl md:text-4xl font-black mb-12 text-center">施設情報</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="glass rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-4 text-cyan-300">青空大学屋内プール</h3>
              <ul className="space-y-3 text-white/80 text-sm">
                <li className="flex items-start gap-2"><span className="text-cyan-300 mt-0.5">✓</span>50mプール（8コース）</li>
                <li className="flex items-start gap-2"><span className="text-cyan-300 mt-0.5">✓</span>25mサブプール（4コース）</li>
                <li className="flex items-start gap-2"><span className="text-cyan-300 mt-0.5">✓</span>トレーニングルーム完備</li>
                <li className="flex items-start gap-2"><span className="text-cyan-300 mt-0.5">✓</span>更衣室・シャワー完備</li>
                <li className="flex items-start gap-2"><span className="text-cyan-300 mt-0.5">✓</span>電子計時システム導入</li>
              </ul>
            </div>
            <div className="glass rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-4 text-cyan-300">アクセス</h3>
              <ul className="space-y-3 text-white/80 text-sm">
                <li className="flex items-start gap-2"><MapPin size={16} className="text-cyan-300 mt-0.5 shrink-0" />〒000-0000 青空県青空市大学町1-1</li>
                <li className="flex items-start gap-2"><span className="text-cyan-300 mt-0.5">🚌</span>バス「青空大学前」停留所より徒歩5分</li>
                <li className="flex items-start gap-2"><span className="text-cyan-300 mt-0.5">🚗</span>駐車場あり（学生証提示で無料）</li>
                <li className="flex items-start gap-2"><Clock size={16} className="text-cyan-300 mt-0.5 shrink-0" />練習時間：平日17:00〜20:00 / 土日9:00〜12:00</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
