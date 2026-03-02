import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import { trpc } from "@/lib/trpc";
import { Clock, MapPin } from "lucide-react";
import { MapView } from "@/components/Map";

const DAY_LABELS: Record<string, string> = {
  mon: "月曜日",
  tue: "火曜日",
  wed: "水曜日",
  thu: "木曜日",
  fri: "金曜日",
  sat: "土曜日",
  sun: "日曜日",
};

const DAY_SHORT: Record<string, string> = {
  mon: "月",
  tue: "火",
  wed: "水",
  thu: "木",
  fri: "金",
  sat: "土",
  sun: "日",
};

const DAY_ORDER: Record<string, number> = {
  mon: 0, tue: 1, wed: 2, thu: 3, fri: 4, sat: 5, sun: 6,
};

// 金沢大学角間キャンパスの座標
const KANAZAWA_UNIV_COORDS = { lat: 36.5346, lng: 136.7018 };

export default function Schedule() {
  const { data: schedules, isLoading } = trpc.schedules.list.useQuery();

  const sorted = schedules
    ? [...schedules].sort((a, b) => (DAY_ORDER[a.dayOfWeek] ?? 0) - (DAY_ORDER[b.dayOfWeek] ?? 0))
    : [];

  return (
    <div>
      <PageHero title="練習日程" subtitle="Schedule" />

      {/* Schedule Table */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container">
          <SectionTitle title="週間練習スケジュール" subtitle="Weekly Schedule" />

          {isLoading ? (
            <div className="flex justify-center py-12">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          ) : sorted.length > 0 ? (
            <div className="max-w-3xl mx-auto space-y-3">
              {sorted.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center gap-4 bg-white rounded-xl px-6 py-5 card-shadow border border-border"
                >
                  {/* Day badge */}
                  <div className="w-12 h-12 rounded-full bg-navy flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-serif-display font-semibold text-lg">
                      {DAY_SHORT[s.dayOfWeek]}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground">{DAY_LABELS[s.dayOfWeek]}</p>
                    <div className="flex flex-wrap gap-3 mt-1">
                      <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Clock size={14} className="text-gold" />
                        {s.startTime} 〜 {s.endTime}
                      </span>
                      {s.location && (
                        <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                          <MapPin size={14} className="text-gold" />
                          {s.location}
                        </span>
                      )}
                    </div>
                    {s.note && (
                      <p className="text-xs text-muted-foreground mt-1">{s.note}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <p>スケジュール情報は準備中です</p>
            </div>
          )}

          <div className="mt-10 max-w-3xl mx-auto bg-secondary/50 rounded-xl p-6 border border-border">
            <h3 className="font-medium text-foreground mb-2">注意事項</h3>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li>・試験期間中や大学行事によって練習が変更になる場合があります</li>
              <li>・詳細はInstagramやLINEグループでご確認ください</li>
              <li>・見学・体験は随時受け付けています。お気軽にお問い合わせください</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <SectionTitle title="練習場所・アクセス" subtitle="Access" />
          <div className="grid md:grid-cols-2 gap-10 items-start max-w-5xl mx-auto">
            {/* Map */}
            <div className="rounded-xl overflow-hidden card-shadow h-80 md:h-96">
              <MapView
                onMapReady={(map) => {
                  const marker = new google.maps.Marker({
                    position: KANAZAWA_UNIV_COORDS,
                    map,
                    title: "金沢大学プール（角間キャンパス）",
                  });
                  const infoWindow = new google.maps.InfoWindow({
                    content: `<div style="padding:8px"><strong>金沢大学プール</strong><br/>角間キャンパス内</div>`,
                  });
                  marker.addListener("click", () => {
                    infoWindow.open(map, marker);
                  });
                  map.setCenter(KANAZAWA_UNIV_COORDS);
                  map.setZoom(15);
                }}
              />
            </div>

            {/* Access Info */}
            <div className="space-y-6">
              <div>
                <h3 className="font-serif-display text-xl font-semibold mb-3">金沢大学プール</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  金沢大学角間キャンパス内に位置する屋内プールです。
                  年間を通じて快適な環境で練習を行うことができます。
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium">住所</p>
                    <p className="text-sm text-muted-foreground">
                      〒920-1192<br />
                      石川県金沢市角間町<br />
                      金沢大学 角間キャンパス
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock size={18} className="text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium">アクセス</p>
                    <p className="text-sm text-muted-foreground">
                      金沢駅東口より北陸鉄道バス「金沢大学」行き乗車、<br />
                      終点「金沢大学」バス停下車
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${KANAZAWA_UNIV_COORDS.lat},${KANAZAWA_UNIV_COORDS.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors"
              >
                <MapPin size={16} />
                Google Mapsで開く
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
