import { useEffect, useRef } from 'react';
import { ArrowDownLeft, Sparkles, MoveDown } from 'lucide-react';
import { useProfile } from '@/lib/data';
import { useCounter } from '@/lib/hooks';

/** Animated stat counter */
function StatCounter({ value, label, delay }: { value: string; label: string; delay: number }) {
  const numeric = parseInt(value, 10) || 0;
  const { ref, count } = useCounter(numeric);
  return (
    <div ref={ref} data-hover className="group" style={{ transitionDelay: `${delay}ms` }}>
      <div className="text-2xl sm:text-3xl font-display font-black text-aurora">{count}+</div>
      <div className="text-xs sm:text-sm text-surface mt-1">{label}</div>
    </div>
  );
}

/** Word-by-word reveal heading */
function WordReveal({ text, className, delayBase = 0 }: { text: string; className?: string; delayBase?: number }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.word-reveal').forEach((w, i) => {
            setTimeout(() => w.classList.add('is-visible'), delayBase + i * 120);
          });
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delayBase]);

  const words = text.split(' ');
  return (
    <h1 ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={i} className="word-reveal mx-[0.15em] first:mr-0">
          <span style={{ transitionDelay: `${delayBase + i * 120}ms` }}>{w}</span>
        </span>
      ))}
    </h1>
  );
}

export function Hero() {
  const { data: profile } = useProfile();
  const photoRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  // Parallax tilt on mouse move
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const onMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      if (photoRef.current) {
        photoRef.current.style.transform = `perspective(1000px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateZ(0)`;
      }
    };
    hero.addEventListener('mousemove', onMove);
    return () => hero.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section ref={heroRef} id="home" className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-12">
      {/* Glow behind title */}
      <div
        className="absolute top-1/4 right-1/4 w-[500px] h-[400px] opacity-40 pointer-events-none -z-10"
        style={{ background: 'radial-gradient(ellipse, rgba(124,58,237,0.25), transparent 70%)', filter: 'blur(80px)' }}
      />
      {/* Glow behind photo */}
      <div
        className="absolute top-1/3 left-1/4 w-[400px] h-[400px] opacity-30 pointer-events-none -z-10"
        style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.18), transparent 70%)', filter: 'blur(70px)' }}
      />

      {/* Floating geometric dots */}
      <div className="absolute top-1/4 left-10 w-3 h-3 rounded-full bg-violet-400/60 float-gentle" />
      <div className="absolute top-2/3 right-16 w-2 h-2 rounded-full bg-amber-400/60 float-gentle" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-1/4 left-1/3 w-2.5 h-2.5 rounded-full bg-violet-300/40 float-gentle" style={{ animationDelay: '1s' }} />

      {/* Geometric line accents */}
      <div className="geo-line top-[15%] right-0 w-1/3" />
      <div className="geo-line bottom-[20%] left-0 w-1/4" />

      <div className="container-lux w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Text */}
          <div className="lg:col-span-7 space-y-7 order-2 lg:order-1">
            {/* Status badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-card !rounded-full !bg-violet-500/[0.08] !border-violet-500/20 animate-fade-in" data-hover>
              <span className="relative flex">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </span>
              <span className="text-sm font-bold text-surface">
                {profile?.available_for_work ? 'متاح لمشاريع جديدة' : 'غير متاح حالياً'}
              </span>
            </div>

            {/* Title block */}
            <div className="space-y-3">
              <p className="text-base sm:text-lg text-surface font-bold animate-fade-up" style={{ animationDelay: '0.05s' }}>
                {profile?.title ?? 'مصمم جرافيك ومطور برمجيات'}
              </p>
              <WordReveal
                text="أصمّم وأطوّر تجارب رقمية"
                className="heading-xl text-white"
                delayBase={100}
              />
              <div className="overflow-hidden">
                <h1 className="heading-xl text-aurora animate-fade-up" style={{ animationDelay: '0.6s' }}>
                  استثنائية
                </h1>
              </div>
            </div>

            {/* Bio */}
            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-surface animate-fade-up" style={{ animationDelay: '0.8s' }}>
              {profile?.bio ?? 'أحوّل الأفكار إلى تجارب رقمية استثنائية — حيث يلتقي الفن بالكود.'}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 animate-fade-up" style={{ animationDelay: '0.95s' }}>
              <button
                onClick={(e) => {
                  // Ripple
                  const btn = e.currentTarget;
                  const ripple = document.createElement('span');
                  ripple.className = 'ripple-effect';
                  const rect = btn.getBoundingClientRect();
                  const size = Math.max(rect.width, rect.height);
                  ripple.style.width = ripple.style.height = `${size}px`;
                  ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
                  ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
                  btn.appendChild(ripple);
                  setTimeout(() => ripple.remove(), 600);
                  document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
                }}
                data-hover
                className="btn-primary ripple-container"
              >
                <span className="flex items-center gap-2.5 relative z-10">
                  استعرض أعمالي
                  <ArrowDownLeft size={18} />
                </span>
              </button>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                data-hover
                className="btn-outline"
              >
                تواصل معي
              </button>
            </div>

            {/* Animated stats */}
            {profile?.stats && profile.stats.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-8 mt-2 border-t border-white/[0.06] animate-fade-up" style={{ animationDelay: '1.1s' }}>
                {profile.stats.map((s, i) => (
                  <StatCounter key={s.label} value={s.value} label={s.label} delay={i * 150} />
                ))}
              </div>
            )}
          </div>

          {/* Photo with glassmorphism frame + floating */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <div className="relative" style={{ transformStyle: 'preserve-3d' }}>
              {/* Rotating gradient ring */}
              <div className="absolute -inset-8 rounded-[2.5rem] opacity-40 animate-spin-slow" style={{
                background: 'conic-gradient(from 0deg, #7C3AED, #F59E0B, #7C3AED)',
                filter: 'blur(40px)',
              }} />

              {/* Floating wrapper */}
              <div className="float-gentle" style={{ transformStyle: 'preserve-3d' }}>
                {/* Glass frame with photo */}
                <div
                  ref={photoRef}
                  className="relative glass-frame w-64 sm:w-72 lg:w-80 aspect-[4/5] transition-transform duration-300 ease-out will-change-transform"
                  style={{ transformStyle: 'preserve-3d' }}
                  data-hover
                >
                  <img
                    src={profile?.avatar_url ?? '/images/file_0000000091d871f48a4aa71ae68d3146.png'}
                    alt={profile?.full_name ?? 'محمد العريقي'}
                    className="w-full h-full object-cover"
                    loading="eager"
                    style={{ objectPosition: 'center top' }}
                  />
                  {/* Gradient overlay bottom */}
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0B0B0F] via-[#0B0B0F]/40 to-transparent" />

                  {/* Name plate */}
                  <div className="absolute bottom-5 right-5 left-5">
                    <div className="glass-card !rounded-2xl !bg-[#0B0B0F]/60 p-4">
                      <div className="font-display font-bold text-lg text-white">{profile?.full_name ?? 'محمد العريقي'}</div>
                      <div className="text-xs text-amber-400 mt-0.5 flex items-center gap-1.5">
                        <Sparkles size={12} />
                        {profile?.location ?? 'صنعاء، اليمن'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating skill badges */}
                <div className="absolute -top-3 -left-6 glass-card !rounded-2xl !bg-[#15151D]/90 px-4 py-3 float-gentle" data-hover style={{ animationDelay: '1s' }}>
                  <div className="text-xl font-display font-black text-aurora">8+</div>
                  <div className="text-[10px] text-surface">سنوات خبرة</div>
                </div>
                <div className="absolute -bottom-4 -right-4 glass-card !rounded-2xl !bg-[#15151D]/90 px-4 py-3 float-gentle" data-hover style={{ animationDelay: '2s' }}>
                  <div className="text-xl font-display font-black text-amber-static">120+</div>
                  <div className="text-[10px] text-surface">مشروع</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-surface/50">
        <span className="text-[10px] tracking-[0.3em]">مرّر للأسفل</span>
        <div className="relative w-5 h-8 rounded-full border border-surface/30 flex justify-center pt-1.5">
          <span className="scroll-dot w-1 h-1 rounded-full bg-violet-400" />
        </div>
        <MoveDown size={14} className="opacity-30" />
      </div>
    </section>
  );
}
