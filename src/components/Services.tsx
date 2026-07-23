import { Code, Palette, Layout, Zap, Lightbulb, Gauge, type LucideIcon } from 'lucide-react';
import { useServices } from '@/lib/data';
import { Reveal } from './Reveal';

const ICONS: Record<string, LucideIcon> = {
  Code, Palette, Layout, Zap, Lightbulb, Gauge,
};

export function Services() {
  const { data: services, loading } = useServices();

  return (
    <section id="services" className="section-pad relative overflow-hidden">
      {/* Section glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] opacity-15 pointer-events-none -z-10" style={{ background: 'radial-gradient(ellipse, rgba(124,58,237,0.2), transparent 70%)', filter: 'blur(80px)' }} />
      <div className="container-lux">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <Reveal>
            <span className="eyebrow justify-center">
              <span className="w-8 h-px bg-violet-500" />
              خدماتي
              <span className="w-8 h-px bg-amber-500" />
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="heading-lg text-white">
              حلول رقمية <span className="text-gradient">متكاملة</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="text-lg text-surface">
              أقدّم خدمات شاملة من التصميم إلى التطوير، لمساعدتك في بناء حضور رقمي قوي ومميز.
            </p>
          </Reveal>
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-64 rounded-3xl bg-bg-card border border-white/[0.06] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => {
              const Icon = ICONS[s.icon] ?? Code;
              const isAmber = i % 3 === 2;
              return (
                <Reveal key={s.id} delay={i * 70} from="scale">
                  <article
                    className={`group relative h-full p-8 glass-card card-lift ${isAmber ? 'glass-card-amber' : ''}`}
                    data-hover
                  >
                    {/* Hover gradient glow */}
                    <div className={`absolute -top-px -right-px w-32 h-32 rounded-bl-[3rem] rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${isAmber ? 'bg-amber-500/10' : 'bg-violet-500/10'}`} />

                    <div className="relative space-y-5">
                      <div
                        className={`grid place-items-center w-14 h-14 rounded-2xl border transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 ${
                          isAmber
                            ? 'bg-amber-500/10 border-amber-500/20 text-amber-400'
                            : 'bg-violet-500/10 border-violet-500/20 text-violet-400'
                        }`}
                      >
                        <Icon size={26} />
                      </div>
                      <h3 className="text-xl font-bold text-white">{s.title}</h3>
                      <p className="text-sm leading-relaxed text-surface">{s.description}</p>
                      <div className={`pt-2 text-xs font-bold transition-colors duration-500 ${isAmber ? 'text-amber-400' : 'text-violet-400'}`}>
                        اكتشف المزيد ←
                      </div>
                    </div>

                    {/* Number watermark */}
                    <span className="absolute top-6 left-6 text-5xl font-display font-black text-white/[0.03] group-hover:text-white/[0.05] transition-colors">
                      0{i + 1}
                    </span>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
