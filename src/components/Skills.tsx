import { Code, Server, PenTool, Image, Layout, Smartphone, Star, type LucideIcon } from 'lucide-react';
import { useSkills } from '@/lib/data';
import { Reveal } from './Reveal';

const ICONS: Record<string, LucideIcon> = {
  Code, Server, PenTool, Image, Layout, Smartphone, Star,
};

export function Skills() {
  const { data: skills, loading } = useSkills();

  const grouped = skills.reduce<Record<string, typeof skills>>((acc, s) => {
    (acc[s.category] ??= []).push(s);
    return acc;
  }, {});

  return (
    <section id="skills" className="section-pad relative overflow-hidden">
      {/* Section glow */}
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] opacity-15 pointer-events-none -z-10" style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.15), transparent 70%)', filter: 'blur(60px)' }} />
      <div className="container-lux">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Sticky heading */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 space-y-5">
              <Reveal>
                <span className="eyebrow">
                  <span className="w-8 h-px bg-violet-500" />
                  المهارات
                </span>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="heading-lg text-white">
                  أدواتي <span className="text-gradient">الإبداعية</span>
                </h2>
              </Reveal>
              <Reveal delay={160}>
                <p className="text-surface leading-relaxed">
                  مزيج من المهارات التقنية والتصميمية يتيح لي تقديم حلول رقمية متكاملة من الفكرة إلى التنفيذ.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Skills grid */}
          <div className="lg:col-span-8 space-y-10">
            {loading ? (
              Array.from({ length: 3 }).map((_, gi) => (
                <div key={gi} className="space-y-4">
                  <div className="h-7 w-40 rounded-lg bg-bg-card animate-pulse" />
                  <div className="grid sm:grid-cols-2 gap-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div key={i} className="h-20 rounded-2xl bg-bg-card border border-white/[0.06] animate-pulse" />
                    ))}
                  </div>
                </div>
              ))
            ) : (
              Object.entries(grouped).map(([cat, items], gi) => (
                <Reveal key={cat} delay={gi * 100} from="right">
                  <div>
                    <h3 className="text-lg font-bold text-violet-300 mb-5 flex items-center gap-3">
                      <span className="grid place-items-center w-8 h-8 rounded-lg bg-violet-500/10 text-violet-400 border border-violet-500/20">
                        {(() => { const Ic = ICONS[items[0]?.icon] ?? Star; return <Ic size={16} />; })()}
                      </span>
                      {cat}
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {items.map((s) => (
                        <div key={s.id} className="group p-5 glass-card card-lift" data-hover>
                          <div className="flex items-center justify-between mb-3">
                            <span className="font-bold text-white">{s.name}</span>
                            <span className="text-sm font-bold text-amber-400">{s.level}%</span>
                          </div>
                          <div className="skill-bar">
                            <div className="skill-bar-fill" style={{ width: `${s.level}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
