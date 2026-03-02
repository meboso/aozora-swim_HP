import { useState, useEffect } from "react";
import { Calendar, Clock, MapPin, Waves } from "lucide-react";
import { schedulesApi, Schedule } from "@/lib/supabase";
import { MapView } from "@/components/Map";

const DAY_LABELS = ["日", "月", "火", "水", "木", "金", "土"];
const DAY_COLORS = [
  "bg-red-100 text-red-700",
  "bg-blue-100 text-blue-700",
  "bg-blue-100 text-blue-700",
  "bg-blue-100 text-blue-700",
  "bg-blue-100 text-blue-700",
  "bg-blue-100 text-blue-700",
  "bg-orange-100 text-orange-700",
];

export default function SchedulePage() {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(true);
  const [mapReady, setMapReady] = useState(false);

  useEffect(() => {
    schedulesApi.getAll().then(({ data }) => {
      setSchedules(data || []);
      setLoading(false);
    });
  }, []);

  const handleMapReady = (map: google.maps.Map) => {
    setMapReady(true);
    // 青空大学の架空座標（架空の座標）
    const location = { lat: 36.5395, lng: 136.6376 };
    map.setCenter(location);
    map.setZoom(16);
    new google.maps.Marker({
      position: location,
      map,
      title: "青空大学 屋内プール",
      icon: {
        path: google.maps.SymbolPath.CIRCLE,
        scale: 12,
        fillColor: "oklch(0.72 0.18 195)",
        fillOpacity: 1,
        strokeColor: "white",
        strokeWeight: 2,
      },
    });
    new google.maps.InfoWindow({
      content: `<div style="padding:8px;font-family:sans-serif;"><strong>青空大学 屋内プール</strong><br><small>〒000-0000 青空県青空市大学町1-1</small></div>`,
    }).open(map);
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-24 bg-hero-gradient overflow-hidden">
        <div className="container relative z-10 text-center text-white">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6 text-sm text-cyan-200">
            <Calendar size={14} /> Schedule
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-4">練習日程</h1>
          <p className="text-white/70 text-lg">週間スケジュールと練習場所</p>
        </div>
      </section>

      {/* Weekly Schedule */}
      <section className="py-20 bg-background">
        <div className="container">
          <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-2 text-center">Weekly</p>
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-12 text-center">週間スケジュール</h2>

          {loading ? (
            <div className="text-center py-12 text-muted-foreground">読み込み中...</div>
          ) : (
            <div className="max-w-3xl mx-auto space-y-3">
              {schedules.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">スケジュール情報がありません</div>
              ) : (
                schedules.map(schedule => (
                  <div key={schedule.id} className="flex items-center gap-4 bg-card rounded-2xl border border-border p-5 card-hover">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg shrink-0 ${DAY_COLORS[schedule.day_of_week]}`}>
                      {DAY_LABELS[schedule.day_of_week]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Clock size={14} className="text-secondary shrink-0" />
                        <span className="font-bold text-foreground text-sm">
                          {schedule.start_time.slice(0, 5)} 〜 {schedule.end_time.slice(0, 5)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={14} className="text-muted-foreground shrink-0" />
                        <span className="text-sm text-muted-foreground truncate">{schedule.location}</span>
                      </div>
                    </div>
                    {schedule.description && (
                      <span className="text-xs text-muted-foreground bg-muted px-3 py-1 rounded-full shrink-0 hidden sm:block">
                        {schedule.description}
                      </span>
                    )}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </section>

      {/* Notes */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto bg-card rounded-2xl border border-border p-8">
            <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <Waves size={20} className="text-secondary" /> 練習に関する注意事項
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2"><span className="text-secondary mt-0.5">•</span>大会・試験期間中は練習が変更になる場合があります</li>
              <li className="flex items-start gap-2"><span className="text-secondary mt-0.5">•</span>見学・体験は随時受け付けています。お気軽にお問い合わせください</li>
              <li className="flex items-start gap-2"><span className="text-secondary mt-0.5">•</span>水着・ゴーグル・キャップは各自でご用意ください</li>
              <li className="flex items-start gap-2"><span className="text-secondary mt-0.5">•</span>体験参加の場合は事前にご連絡いただけると助かります</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-20 bg-background">
        <div className="container">
          <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-2 text-center">Access</p>
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-12 text-center">アクセス</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto items-start">
            <div className="space-y-6">
              <div className="bg-card rounded-2xl border border-border p-6">
                <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                  <MapPin size={18} className="text-secondary" /> 青空大学 屋内プール
                </h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2"><span className="text-secondary">📍</span>〒000-0000 青空県青空市大学町1-1</li>
                  <li className="flex items-start gap-2"><span className="text-secondary">🚌</span>バス「青空大学前」停留所より徒歩5分</li>
                  <li className="flex items-start gap-2"><span className="text-secondary">🚃</span>北陸鉄道「青空駅」より徒歩15分</li>
                  <li className="flex items-start gap-2"><span className="text-secondary">🚗</span>駐車場あり（学生証提示で無料）</li>
                </ul>
              </div>
              <div className="bg-secondary/10 rounded-2xl border border-secondary/20 p-6">
                <h3 className="font-bold text-secondary mb-3">見学・体験について</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  見学・体験は随時受け付けています。お問い合わせフォームまたはInstagramのDMからお気軽にご連絡ください。
                </p>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden border border-border shadow-sm" style={{ height: "400px" }}>
              <MapView
                className="w-full h-full"
                onMapReady={handleMapReady}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
