import { Check } from 'lucide-react';
import { useProfile } from '@/lib/data';
import { Reveal } from './Reveal';

const HIGHLIGHTS = [
  'تصميم واجهات مستخدم احترافية',
  'تطوير تطبيقات ويب حديثة',
  'تصميم هوية بصرية متكاملة',
  'تحسين الأداء وتجربة المستخدم',
];

export function About() {
  const { data: profile } = useProfile();

  return (
    <section id="about" className="section-pad relative overflow-hidden">
      {/* Section glow */}
      <div className="absolute top-1/2 -translate-y-1/2 right-0 w-[400px] h-[400px] opacity-20 pointer-events-none -z-10" style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.15), transparent 70%)', filter: 'blur(60px)' }} />
      <div className="container-lux">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Visual side */}
          <Reveal from="right" className="relative order-2 lg:order-1" delay={100}>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-8">
                  <div className="rounded-2xl overflow-hidden border border-white/[0.06] aspect-[3/4] group" data-hover>
                    <img
                      src="https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=500"
                      alt="مساحة العمل"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden border border-white/[0.06] aspect-square group" data-hover>
                    <img
                      src="https://images.pexels.com/photos/3781338/pexels-photo-3781338.jpeg?auto=compress&cs=tinysrgb&w=500"
                      alt="التصميم"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="rounded-2xl overflow-hidden border border-white/[0.06] aspect-square group" data-hover>
                    <img
                      src="https://images.pexels.com/photos/3585047/pexels-photo-3585047.jpeg?auto=compress&cs=tinysrgb&w=500"
                      alt="الإبداع"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden border border-white/[0.06] aspect-[3/4] group" data-hover>
                    <img
                      src="https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg?auto=compress&cs=tinysrgb&w=500"
                      alt="التطوير"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              {/* Floating stat card */}
              <div className="absolute -bottom-6 right-6 glass-card !bg-gradient-to-br from-violet-500/20 to-amber-500/10 !border-violet-500/30 px-6 py-4 card-lift" data-hover>
                <div className="font-display font-black text-2xl text-gradient-static">+120</div>
                <div className="text-sm font-bold text-surface">مشروع منجز</div>
              </div>
            </div>
          </Reveal>

          {/* Text side */}
          <div className="order-1 lg:order-2 space-y-6">
            <Reveal>
              <span className="eyebrow">
                <span className="w-8 h-px bg-violet-500" />
                نبذة عني
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="heading-lg text-white">
                شغف بتحويل الأفكار إلى
                <span className="text-gradient"> منتجات رقمية </span>
                مؤثرة
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="text-lg leading-relaxed text-surface">
                {profile?.long_bio ?? 'مصمم جرافيك ومطور برمجيات يجمع بين الرؤية الإبداعية والكفاءة التقنية.'}
              </p>
            </Reveal>
            <Reveal delay={240}>
              <ul className="grid sm:grid-cols-2 gap-3 pt-2">
                {HIGHLIGHTS.map((h) => (
                  <li key={h} className="flex items-center gap-3 text-white" data-hover>
                    <span className="grid place-items-center w-6 h-6 rounded-full bg-violet-500/15 text-violet-400 shrink-0">
                      <Check size={14} strokeWidth={3} />
                    </span>
                    <span className="text-sm font-bold">{h}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={320}>
              <div className="flex flex-wrap gap-4 pt-4">
                <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} data-hover className="btn-primary">
                  <span className="flex items-center gap-2.5">دعنا نتعاون</span>
                </button>
                <button onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })} data-hover className="btn-outline">
                  خبراتي
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
