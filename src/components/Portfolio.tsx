import { useMemo, useState } from 'react';
import { ExternalLink, Github, ArrowUpLeft } from 'lucide-react';
import { useProjects } from '@/lib/data';
import { Reveal } from './Reveal';

export function Portfolio() {
  const { data: projects, loading } = useProjects();
  const [filter, setFilter] = useState('الكل');

  const categories = useMemo(() => {
    const set = new Set<string>(['الكل']);
    projects.forEach((p) => set.add(p.category));
    return Array.from(set);
  }, [projects]);

  const filtered = filter === 'الكل' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="portfolio" className="section-pad relative overflow-hidden">
      {/* Section glow */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[400px] opacity-15 pointer-events-none -z-10" style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.12), transparent 70%)', filter: 'blur(70px)' }} />
      <div className="container-lux">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="space-y-4 max-w-xl">
            <Reveal>
              <span className="eyebrow">
                <span className="w-8 h-px bg-violet-500" />
                معرض الأعمال
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="heading-lg text-white">
                مشاريع <span className="text-gradient">مختارة</span>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={160} from="right">
            <div className="flex flex-wrap gap-2">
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
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-80 rounded-3xl bg-bg-card border border-white/[0.06] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <Reveal key={p.id} delay={i * 60} from="scale">
                <article className="group relative h-full rounded-3xl overflow-hidden glass-card card-lift" data-hover>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    {p.image_url ? (
                      <img
                        src={p.image_url}
                        alt={p.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full bg-bg-elevated" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0F] via-[#0B0B0F]/30 to-transparent opacity-90" />

                    {p.featured && (
                      <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gradient-to-r from-violet-500 to-amber-500 text-white text-xs font-bold shadow-glow-sm">
                        مميز
                      </span>
                    )}

                    {/* Hover actions */}
                    <div className="absolute top-4 left-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-y-2 group-hover:translate-y-0">
                      {p.live_url && (
                        <a href={p.live_url} target="_blank" rel="noopener noreferrer" className="grid place-items-center w-10 h-10 rounded-full glass-card !rounded-full !bg-[#0B0B0F]/80 text-white hover:bg-violet-500 transition-colors" aria-label="الموقع المباشر" data-hover>
                          <ExternalLink size={16} />
                        </a>
                      )}
                      {p.repo_url && (
                        <a href={p.repo_url} target="_blank" rel="noopener noreferrer" className="grid place-items-center w-10 h-10 rounded-full glass-card !rounded-full !bg-[#0B0B0F]/80 text-white hover:bg-violet-500 transition-colors" aria-label="الكود" data-hover>
                          <Github size={16} />
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="p-6 space-y-3">
                    <span className="text-xs font-bold text-violet-400">{p.category}</span>
                    <h3 className="text-lg font-bold text-white group-hover:text-violet-300 transition-colors">{p.title}</h3>
                    <p className="text-sm leading-relaxed text-surface line-clamp-2">{p.description}</p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {p.tags.map((t) => (
                        <span key={t} className="tag-pill">{t}</span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        <Reveal delay={200}>
          <div className="text-center mt-12">
            <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} data-hover className="btn-outline">
              هل لديك مشروع؟ لنبدأ معاً
              <ArrowUpLeft size={18} />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
