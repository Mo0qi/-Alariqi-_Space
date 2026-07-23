import { Briefcase, GraduationCap } from 'lucide-react';
import { useExperiences, useTestimonials } from '@/lib/data';
import { Reveal } from './Reveal';

export function Experience() {
  const { data: experiences, loading } = useExperiences();
  const { data: testimonials, loading: tLoading } = useTestimonials();

  return (
    <section id="experience" className="section-pad relative overflow-hidden">
      {/* Section glow */}
      <div className="absolute top-1/4 right-0 w-[450px] h-[400px] opacity-15 pointer-events-none -z-10" style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.15), transparent 70%)', filter: 'blur(70px)' }} />
      <div className="container-lux">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <Reveal>
            <span className="eyebrow justify-center">
              <span className="w-8 h-px bg-violet-500" />
              المسيرة المهنية
              <span className="w-8 h-px bg-amber-500" />
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="heading-lg text-white">
              الخبرات و<span className="text-gradient">الشهادات</span>
            </h2>
          </Reveal>
        </div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto mb-24">
          {loading ? (
            <div className="space-y-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-32 rounded-2xl bg-bg-card border border-white/[0.06] animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="relative">
              <div className="absolute top-0 bottom-0 right-5 md:right-1/2 w-px timeline-line" />
              <div className="space-y-10">
                {experiences.map((exp, i) => {
                  const isWork = exp.type === 'work';
                  const Icon = isWork ? Briefcase : GraduationCap;
                  const sideRight = i % 2 === 0;
                  return (
                    <Reveal key={exp.id} delay={i * 80} from={sideRight ? 'right' : 'left'}>
                      <div className={`relative flex items-start gap-6 ${sideRight ? 'md:flex-row-reverse md:text-left' : ''}`}>
                        {/* Node */}
                        <div className="relative z-10 grid place-items-center w-10 h-10 rounded-full bg-bg-card border-2 border-violet-500 text-violet-400 shrink-0 md:absolute md:right-1/2 md:translate-x-1/2 shadow-glow-sm" data-hover>
                          <Icon size={16} />
                        </div>
                        {/* Card */}
                        <div className={`flex-1 md:w-1/2 ${sideRight ? 'md:pl-12' : 'md:pr-12'}`}>
                          <div className="p-6 glass-card card-lift" data-hover>
                            <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                              <h3 className="font-bold text-white">{exp.role}</h3>
                              <span className="text-xs font-bold text-amber-400 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20">
                                {exp.start_date} — {exp.end_date ?? 'الآن'}
                              </span>
                            </div>
                            <p className="text-sm text-violet-300 mb-3">{exp.organization}</p>
                            {exp.description && <p className="text-sm leading-relaxed text-surface">{exp.description}</p>}
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Testimonials */}
        <div className="space-y-4 mb-10">
          <Reveal>
            <h3 className="heading-md text-center text-white">
              ماذا يقول <span className="text-gradient">عملائي</span>
            </h3>
          </Reveal>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {tLoading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-56 rounded-3xl bg-bg-card border border-white/[0.06] animate-pulse" />
              ))
            : testimonials.map((t, i) => (
                <Reveal key={t.id} delay={i * 80} from="scale">
                  <figure className="h-full p-7 glass-card card-lift flex flex-col" data-hover>
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: t.rating }).map((_, s) => (
                        <span key={s} className="text-amber-400 text-sm">★</span>
                      ))}
                    </div>
                    <blockquote className="flex-1 text-white/90 leading-relaxed text-sm">
                      «{t.content}»
                    </blockquote>
                    <figcaption className="flex items-center gap-3 mt-5 pt-5 border-t border-white/[0.06]">
                      {t.avatar_url && (
                        <img src={t.avatar_url} alt={t.author} className="w-11 h-11 rounded-full object-cover border border-white/[0.08]" loading="lazy" />
                      )}
                      <div>
                        <div className="font-bold text-white text-sm">{t.author}</div>
 <div className="text-xs text-surface">{t.role}</div>
                      </div>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
        </div>
      </div>
    </section>
  );
}
