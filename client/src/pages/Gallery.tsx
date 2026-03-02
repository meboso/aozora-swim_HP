import { useState, useEffect } from "react";
import { X, Camera, Waves } from "lucide-react";
import { galleryApi, GalleryItem } from "@/lib/supabase";

const categoryLabels: Record<string, string> = {
  all: "すべて",
  competition: "大会",
  practice: "練習",
  event: "イベント",
  other: "その他",
};

export default function Gallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("all");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  useEffect(() => {
    galleryApi.getAll().then(({ data }) => {
      setItems(data || []);
      setLoading(false);
    });
  }, []);

  const filtered = category === "all" ? items : items.filter(i => i.category === category);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-24 bg-hero-gradient overflow-hidden">
        <div className="container relative z-10 text-center text-white">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6 text-sm text-cyan-200">
            <Camera size={14} /> Gallery
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-4">ギャラリー</h1>
          <p className="text-white/70 text-lg">大会・練習・イベントの写真集</p>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 bg-white/95 backdrop-blur-md border-b border-border sticky top-16 z-30">
        <div className="container">
          <div className="flex gap-2 flex-wrap justify-center">
            {Object.entries(categoryLabels).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setCategory(key)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  category === key
                    ? "bg-secondary text-secondary-foreground shadow-md"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 bg-background">
        <div className="container">
          {loading ? (
            <div className="text-center py-20 text-muted-foreground">読み込み中...</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <Camera size={48} className="mx-auto mb-4 text-muted-foreground/40" />
              <p className="text-muted-foreground">写真がありません</p>
            </div>
          ) : (
            <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4">
              {filtered.map(item => (
                <div
                  key={item.id}
                  className="break-inside-avoid group relative overflow-hidden rounded-2xl cursor-pointer card-hover border border-border"
                  onClick={() => setLightbox(item)}
                >
                  <img
                    src={item.image_url}
                    alt={item.title ?? ""}
                    className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <div>
                      <p className="text-white font-bold text-sm">{item.title ?? ""}</p>
                      {item.taken_at && (
                        <p className="text-white/70 text-xs">{new Date(item.taken_at).toLocaleDateString("ja-JP")}</p>
                      )}
                    </div>
                  </div>
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-xs px-2 py-1 rounded-full bg-black/50 text-white font-medium">
                      {categoryLabels[item.category]}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            onClick={() => setLightbox(null)}
          >
            <X size={20} />
          </button>
          <div className="max-w-4xl max-h-[90vh] w-full" onClick={e => e.stopPropagation()}>
            <img
              src={lightbox.image_url}
              alt={lightbox.title ?? ""}
              className="w-full max-h-[80vh] object-contain rounded-xl"
            />
            <div className="mt-4 text-center">
              <p className="text-white font-bold">{lightbox.title ?? ""}</p>
              {lightbox.description && (
                <p className="text-white/60 text-sm mt-1">{lightbox.description}</p>
              )}
              {lightbox.taken_at && (
                <p className="text-white/40 text-xs mt-1">{new Date(lightbox.taken_at).toLocaleDateString("ja-JP")}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
