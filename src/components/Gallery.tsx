import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { useGalleryItems } from '@/lib/data';
import { Reveal } from './Reveal';

export function Gallery() {
  const { data: items, loading } = useGalleryItems();
  const [filter, setFilter] = useState('الكل');
  const [lightbox, setLightbox] = useState<string | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>(['الكل']);
    items.forEach((g) => set.add(g.category));
    return Array.from(set);
  }, [items]);

  const filtered = filter === 'الكل' ? items : items.filter((g) => g.category === filter);

  return (
    <section id="gallery" className="section-pad relative overflow-hidden">
      {/* Section glow */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[350px] opacity-15 pointer-events-none -z-10" style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.12), transparent 70%)', filter: 'blur(60px)' }} />
      <div className="container-lux">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <Reveal>
            <span className="eyebrow justify-center">
              <span className="w-8 h-px bg-violet-500" />
              معرض التصاميم
              <span className="w-8 h-px bg-amber-500" />
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="heading-lg text-white">
              مجموعة <span className="text-gradient">إبداعية</span>
            </h2>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                data-hover
                className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                  filter === c
                    ? 'bg-gradient-to-r from-violet-500 to-amber-500 text-white shadow-glow-sm'
                    : 'glass-card !rounded-full text-surface hover:text-white'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        {loading ? (
          <div className="columns-2 lg:columns-3 gap-4 space-y-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-72 rounded-2xl bg-bg-card border border-white/[0.06] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="columns-2 lg:columns-3 gap-4 space-y-4">
            {filtered.map((g, i) => (
              <Reveal key={g.id} delay={i * 50} from="scale">
                <button
                  onClick={() => setLightbox(g.image_url)}
                  data-hover
                  className="group relative block w-full overflow-hidden rounded-2xl border border-white/[0.06]"
                >
                  <img
                    src={g.image_url}
                    alt={g.title}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0F] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 right-0 left-0 p-5 text-right translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <span className="tag-pill tag-pill-amber">{g.category}</span>
                    <h3 className="font-bold text-white mt-2">{g.title}</h3>
                    {g.description && <p className="text-xs text-surface mt-1 line-clamp-2">{g.description}</p>}
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-[#0B0B0F]/95 backdrop-blur-xl animate-fade-in p-6" onClick={() => setLightbox(null)}>
          <button className="absolute top-6 left-6 grid place-items-center w-12 h-12 rounded-full glass-card !rounded-full text-white hover:bg-violet-500 transition-colors" aria-label="إغلاق" data-hover>
            <X size={22} />
          </button>
          <img src={lightbox} alt="معاينة" className="max-w-full max-h-[85vh] rounded-2xl border border-white/[0.08] shadow-glow-lg" />
        </div>
      )}
    </section>
  );
}
