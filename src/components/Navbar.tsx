import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useActiveSection, useScrollProgress } from '@/lib/hooks';

const NAV_ITEMS = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'about', label: 'نبذة عني' },
  { id: 'services', label: 'الخدمات' },
  { id: 'portfolio', label: 'الأعمال' },
  { id: 'skills', label: 'المهارات' },
  { id: 'experience', label: 'الخبرات' },
  { id: 'gallery', label: 'المعرض' },
  { id: 'blog', label: 'المدونة' },
  { id: 'contact', label: 'تواصل' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const progress = useScrollProgress();
  const active = useActiveSection(NAV_ITEMS.map((n) => n.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-700 ${
          scrolled
            ? 'bg-[#0B0B0F]/80 backdrop-blur-2xl border-b border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.4)]'
            : 'bg-transparent border-b border-transparent'
        }`}
        style={{ height: scrolled ? '4.25rem' : '5.5rem' }}
      >
        <nav className="container-lux flex items-center justify-between h-full">
          {/* Logo */}
          <button onClick={() => go('home')} className="group relative flex items-center gap-3" data-hover>
            <span className="relative grid place-items-center w-11 h-11 rounded-xl bg-gradient-to-br from-violet-500 to-amber-500 text-white font-display font-black text-lg shadow-glow-sm transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
              م
              <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-violet-500 to-amber-500 blur-md opacity-50 -z-10 group-hover:opacity-80 transition-opacity" />
            </span>
            <div className="hidden sm:block leading-tight">
              <div className="font-display font-bold text-base text-white">محمد العريقي</div>
              <div className="text-[10px] text-surface tracking-wider">مصمم ومطور</div>
            </div>
          </button>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full glass-card !rounded-full !bg-white/[0.03]">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => go(item.id)}
                  data-hover
                  className={`relative px-4 py-2 text-sm font-bold rounded-full transition-all duration-300 ${
                    active === item.id
                      ? 'text-white'
                      : 'text-surface hover:text-white'
                  }`}
                >
                  {active === item.id && (
                    <span className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-500/20 to-amber-500/20 border border-violet-500/30" />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <button onClick={() => go('contact')} data-hover className="hidden md:inline-flex btn-primary !py-2.5 !px-5 text-xs">
              <span>لنعمل معاً</span>
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              data-hover
              className="lg:hidden grid place-items-center w-11 h-11 rounded-xl glass-card !rounded-xl"
              aria-label="القائمة"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Scroll progress with glow */}
        <div className="relative h-0.5 overflow-hidden">
          <div
            className="absolute inset-0 origin-right transition-transform duration-150 ease-out"
            style={{
              transform: `scaleX(${progress})`,
              background: 'linear-gradient(90deg, #7C3AED, #a78bfa, #F59E0B)',
              boxShadow: '0 0 8px rgba(124,58,237,0.6)',
            }}
          />
        </div>
      </header>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}>
        <div className="absolute inset-0 bg-[#0B0B0F]/90 backdrop-blur-2xl" onClick={() => setOpen(false)} />
        <div className={`absolute top-0 right-0 h-full w-80 max-w-[85%] bg-bg-card border-l border-white/[0.06] p-6 pt-24 transition-transform duration-500 ${open ? 'translate-x-0' : 'translate-x-full'}`}>
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => go(item.id)}
                  data-hover
                  className={`w-full text-right px-4 py-3.5 rounded-xl text-base font-bold transition-all duration-300 ${
                    active === item.id
                      ? 'bg-gradient-to-l from-violet-500/20 to-amber-500/10 text-white border border-violet-500/30'
                      : 'text-surface hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
          <button onClick={() => go('contact')} className="btn-primary w-full mt-6">
            <span>لنعمل معاً</span>
          </button>
        </div>
      </div>
    </>
  );
}
