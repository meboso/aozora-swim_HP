import { useState } from "react";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import { trpc } from "@/lib/trpc";
import { Image, X } from "lucide-react";

const CATEGORY_LABELS: Record<string, string> = {
  all: "すべて",
  competition: "大会",
  event: "イベント",
  practice: "練習",
  other: "その他",
};

export default function Gallery() {
  const { data: photos, isLoading } = trpc.gallery.list.useQuery();
  const [filter, setFilter] = useState("all");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered =
    filter === "all" ? photos : photos?.filter((p) => p.category === filter);

  return (
    <div>
      <PageHero title="ギャラリー" subtitle="Gallery" />

      <section className="py-20 md:py-28 bg-background">
        <div className="container">
          <SectionTitle title="フォトギャラリー" subtitle="Photos" />

          {/* Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`px-4 py-1.5 text-sm rounded-full border transition-all duration-200 ${
                  filter === key
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {isLoading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          ) : filtered && filtered.length > 0 ? (
            <div className="columns-2 sm:columns-3 md:columns-4 gap-3 space-y-3">
              {filtered.map((photo) => (
                <div
                  key={photo.id}
                  className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-lg"
                  onClick={() => setLightbox(photo.imageUrl)}
                >
                  <img
                    src={photo.imageUrl}
                    alt={photo.title ?? "ギャラリー写真"}
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/30 transition-all duration-300 flex items-end">
                    {photo.title && (
                      <div className="p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <p className="text-white text-xs font-medium">{photo.title}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-muted-foreground">
              <Image size={48} className="mx-auto mb-4 opacity-30" />
              <p>写真はまだありません</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
            onClick={() => setLightbox(null)}
          >
            <X size={28} />
          </button>
          <img
            src={lightbox}
            alt="拡大表示"
            className="max-w-full max-h-full object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
