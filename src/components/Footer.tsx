import { ArrowUp, Mail, Phone, MapPin, Send } from 'lucide-react';
import { useProfile } from '@/lib/data';

export function Footer() {
  const { data: profile } = useProfile();
  const year = new Date().getFullYear();

  const navLinks = [
    { id: 'about', label: 'نبذة عني' },
    { id: 'services', label: 'الخدمات' },
    { id: 'portfolio', label: 'الأعمال' },
    { id: 'skills', label: 'المهارات' },
    { id: 'blog', label: 'المدونة' },
    { id: 'contact', label: 'تواصل' },
  ];

  const socials: { key: string; label: string }[] = [
    { key: 'github', label: 'GitHub' },
    { key: 'linkedin', label: 'LinkedIn' },
    { key: 'twitter', label: 'Twitter' },
    { key: 'dribbble', label: 'Dribbble' },
    { key: 'behance', label: 'Behance' },
  ];

  return (
    <footer className="relative border-t border-white/[0.06] bg-[#0B0B0F] overflow-hidden">
      {/* Top gradient line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />

      {/* Ambient glow */}
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[200px] opacity-20 pointer-events-none" style={{ background: 'radial-gradient(ellipse, rgba(124,58,237,0.2), transparent 70%)', filter: 'blur(60px)' }} />

      {/* CTA banner */}
      <div className="container-lux pt-16">
        <div className="relative glass-card !rounded-3xl p-8 md:p-12 text-center overflow-hidden">
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(245,158,11,0.08))' }} />
          <div className="relative space-y-4">
            <h3 className="text-2xl md:text-3xl font-display font-black text-white">
              هل أنت جاهز لـ<span className="text-aurora"> مشروع استثنائي</span>؟
            </h3>
            <p className="text-surface max-w-xl mx-auto">
              دعنا نحوّل فكرتك إلى واقع رقمي يلهم ويثير الإعجاب.
            </p>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              data-hover
              className="btn-primary"
            >
              <span className="flex items-center gap-2.5 relative z-10">
                ابدأ مشروعك الآن
                <Send size={16} />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-lux py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <span className="grid place-items-center w-11 h-11 rounded-xl bg-gradient-to-br from-violet-500 to-amber-500 text-white font-display font-black text-lg shadow-glow-sm">
                م
              </span>
              <span className="font-display font-bold text-lg text-white">{profile?.full_name ?? 'محمد العريقي'}</span>
            </div>
            <p className="text-sm leading-relaxed text-surface max-w-sm">
              {profile?.bio ?? 'مصمم جرافيك ومطور برمجيات. أحوّل الأفكار إلى تجارب رقمية استثنائية.'}
            </p>
            {/* Social icons */}
            <div className="flex flex-wrap gap-2 pt-2">
              {socials
                .filter((s) => profile?.social_links?.[s.key])
                .map((s) => (
                  <a
                    key={s.key}
                    href={profile!.social_links[s.key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-hover
                    className="px-3.5 py-2 rounded-full border border-white/[0.08] text-xs font-bold text-surface hover:border-violet-500/50 hover:text-white hover:bg-violet-500/10 transition-all duration-300"
                  >
                    {s.label}
                  </a>
                ))}
            </div>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h4 className="font-bold text-white">روابط سريعة</h4>
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => document.getElementById(l.id)?.scrollIntoView({ behavior: 'smooth' })}
                    data-hover
                    className="text-sm text-surface hover:text-violet-400 transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-bold text-white">للتواصل</h4>
            <ul className="space-y-3 text-sm text-surface">
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="text-violet-400 shrink-0" />
                <span dir="ltr">{profile?.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="text-violet-400 shrink-0" />
                <span dir="ltr">{profile?.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin size={15} className="text-violet-400 shrink-0" />
                <span>{profile?.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/[0.06]">
          <p className="text-sm text-surface">
            © {year} {profile?.full_name ?? 'محمد العريقي'}. جميع الحقوق محفوظة.
          </p>
          <p className="text-xs text-surface/60">
            صُمم وبُرمج بشغف في صنعاء
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            data-hover
            className="group flex items-center gap-2 text-sm font-bold text-surface hover:text-violet-400 transition-colors"
          >
            العودة للأعلى
            <span className="grid place-items-center w-9 h-9 rounded-full border border-white/[0.08] group-hover:border-violet-500 transition-colors">
              <ArrowUp size={16} className="group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
