import { useState } from 'react';
import { Clock, ArrowUpLeft, X } from 'lucide-react';
import { useBlogPosts } from '@/lib/data';
import type { BlogPost } from '@/lib/types';
import { Reveal } from './Reveal';

export function Blog() {
  const { data: posts, loading } = useBlogPosts();
  const [active, setActive] = useState<BlogPost | null>(null);

  return (
    <section id="blog" className="section-pad relative overflow-hidden">
      {/* Section glow */}
      <div className="absolute bottom-0 right-0 w-[450px] h-[350px] opacity-15 pointer-events-none -z-10" style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.15), transparent 70%)', filter: 'blur(60px)' }} />
      <div className="container-lux">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="space-y-4 max-w-xl">
            <Reveal>
              <span className="eyebrow">
                <span className="w-8 h-px bg-violet-500" />
                المدونة
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="heading-lg text-white">
                أحدث <span className="text-gradient">المقالات</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160} from="right">
            <p className="text-surface max-w-sm">
              أفكار ومقالات حول التطوير والتصميم وتجربة المستخدم.
            </p>
          </Reveal>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-96 rounded-3xl bg-bg-card border border-white/[0.06] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {posts.map((post, i) => (
              <Reveal key={post.id} delay={i * 80} from="scale">
                <article
                  onClick={() => setActive(post)}
                  data-hover
                  className="group h-full cursor-pointer rounded-3xl overflow-hidden glass-card card-lift hover:!border-violet-500/40"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {post.cover_url && (
                      <img src={post.cover_url} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0F] to-transparent" />
                    <div className="absolute top-4 right-4 flex gap-2 flex-wrap">
                      {post.tags.map((t) => (
                        <span key={t} className="tag-pill !bg-[#0B0B0F]/70 backdrop-blur">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-4 text-xs text-surface">
                      <span className="flex items-center gap-1.5">
                        <Clock size={13} />
                        {post.reading_minutes} دقائق قراءة
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-violet-300 transition-colors">{post.title}</h3>
                    <p className="text-sm leading-relaxed text-surface line-clamp-3">{post.excerpt}</p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-violet-400 pt-1">
                      اقرأ المزيد
                      <ArrowUpLeft size={16} className="transition-transform group-hover:-translate-x-1" />
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {/* Article modal */}
      {active && (
        <div className="fixed inset-0 z-[60] overflow-y-auto animate-fade-in" onClick={() => setActive(null)}>
          <div className="absolute inset-0 bg-[#0B0B0F]/95 backdrop-blur-xl" />
          <div className="relative min-h-screen flex items-start justify-center p-4 md:p-8">
            <article
              className="relative w-full max-w-2xl glass-card !rounded-3xl overflow-hidden my-8"
              onClick={(e) => e.stopPropagation()}
            >
              {active.cover_url && (
                <div className="relative aspect-[16/9]">
                  <img src={active.cover_url} alt={active.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-card to-transparent" />
                </div>
              )}
              <button
                onClick={() => setActive(null)}
                data-hover
                className="absolute top-4 left-4 grid place-items-center w-10 h-10 rounded-full glass-card !rounded-full !bg-[#0B0B0F]/80 text-white hover:bg-violet-500 transition-colors z-10"
                aria-label="إغلاق"
              >
                <X size={20} />
              </button>
              <div className="p-8 md:p-10 space-y-5">
                <div className="flex flex-wrap gap-2">
                  {active.tags.map((t) => (
                    <span key={t} className="tag-pill">{t}</span>
                  ))}
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">{active.title}</h2>
                <div className="flex items-center gap-4 text-sm text-surface">
                  <span className="flex items-center gap-1.5"><Clock size={14} /> {active.reading_minutes} دقائق</span>
                </div>
                <p className="text-lg text-white/90 leading-relaxed">{active.excerpt}</p>
                <div className="pt-4 border-t border-white/[0.06] text-surface leading-loose whitespace-pre-line">
                  {active.content}
                </div>
              </div>
            </article>
          </div>
        </div>
      )}
    </section>
  );
}
