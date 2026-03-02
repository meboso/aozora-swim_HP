import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import { MapPin, Clock, Trophy, Heart } from "lucide-react";

const values = [
  {
    icon: Trophy,
    title: "競技力の向上",
    desc: "北信越大会・全国大会を目指し、日々の練習で技術と体力を磨きます。",
  },
  {
    icon: Heart,
    title: "仲間との絆",
    desc: "練習・合宿・イベントを通じて、かけがえのない仲間との絆を育みます。",
  },
  {
    icon: Clock,
    title: "文武両道",
    desc: "学業との両立を大切にし、充実した大学生活を送ることを目指します。",
  },
  {
    icon: MapPin,
    title: "地域との交流",
    desc: "石川県の水泳界に貢献し、地域の水泳文化の発展に寄与します。",
  },
];

const activities = [
  {
    title: "通常練習",
    desc: "週3〜4回、金沢大学プールで全体練習を行います。コーチの指導のもと、個人の目標に合わせたメニューで練習します。",
    image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600&q=80",
  },
  {
    title: "合宿",
    desc: "夏・春の年2回、合宿を実施します。集中的な練習と部員間の親睦を深める絶好の機会です。",
    image: "https://images.unsplash.com/photo-1560090995-01632a28895b?w=600&q=80",
  },
  {
    title: "大会参加",
    desc: "北信越学生水泳競技大会をはじめ、各種大会に積極的に参加しています。自己ベスト更新を目指して挑戦します。",
    image: "https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=600&q=80",
  },
  {
    title: "部内イベント",
    desc: "新歓・追いコン・BBQなど、部員全員で楽しめるイベントを定期的に開催しています。",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
  },
];

export default function About() {
  return (
    <div>
      <PageHero title="部紹介" subtitle="About Us" />

      {/* Philosophy */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <SectionTitle title="部の理念" subtitle="Philosophy" />
            <p className="font-serif-display text-xl md:text-2xl font-light text-foreground/80 leading-relaxed italic mb-6">
              "水泳を通じて、心身ともに成長し、<br />
              仲間と共に最高の4年間を。"
            </p>
            <p className="text-muted-foreground leading-relaxed">
              金沢大学水泳部は、競技力の向上だけでなく、人間的な成長を大切にしています。
              水泳という競技を通じて培われる忍耐力・精神力・チームワークは、
              大学卒業後の人生においても大きな財産となります。
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <SectionTitle title="部の目標・価値観" subtitle="Values" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="bg-white rounded-xl p-6 card-shadow card-shadow-hover text-center"
              >
                <div className="w-14 h-14 rounded-full bg-primary/8 flex items-center justify-center mx-auto mb-4">
                  <v.icon size={24} className="text-primary" />
                </div>
                <h3 className="font-serif-display text-lg font-semibold mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container">
          <SectionTitle title="活動内容" subtitle="Activities" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {activities.map((act) => (
              <div key={act.title} className="group rounded-xl overflow-hidden border border-border card-shadow card-shadow-hover">
                <div
                  className="h-48 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url('${act.image}')` }}
                />
                <div className="p-6">
                  <h3 className="font-serif-display text-xl font-semibold mb-2">{act.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{act.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facility */}
      <section className="py-20 bg-navy">
        <div className="container">
          <SectionTitle title="練習施設" subtitle="Facility" light />
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div
              className="aspect-video rounded-xl overflow-hidden card-shadow"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <div>
              <h3 className="font-serif-display text-2xl font-semibold text-white mb-4">
                金沢大学プール
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-white">所在地</p>
                    <p className="text-sm text-white/60">石川県金沢市角間町 金沢大学角間キャンパス</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock size={18} className="text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-white">主な練習時間</p>
                    <p className="text-sm text-white/60">月・水・金 18:00〜21:00 / 土 9:00〜12:00</p>
                  </div>
                </div>
              </div>
              <p className="text-sm text-white/60 leading-relaxed mt-6">
                金沢大学角間キャンパス内にある屋内プールを使用しています。
                設備が整った環境で、年間を通じて練習を行うことができます。
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
