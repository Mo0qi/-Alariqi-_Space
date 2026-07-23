import { useState, type FormEvent } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { useProfile } from '@/lib/data';
import { supabase } from '@/lib/supabase';
import { Reveal } from './Reveal';

type Status = 'idle' | 'sending' | 'success' | 'error';

export function Contact() {
  const { data: profile } = useProfile();
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus('sending');
    const { error } = await supabase.from('contact_messages').insert({
      name: form.name,
      email: form.email,
      subject: form.subject,
      message: form.message,
    });
    if (error) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus('idle'), 5000);
  };

  const contactInfo = [
    { icon: Mail, label: 'البريد الإلكتروني', value: profile?.email ?? 'mohammed@alareqi.dev' },
    { icon: Phone, label: 'الهاتف', value: profile?.phone ?? '+967 776 459 714' },
    { icon: MapPin, label: 'الموقع', value: profile?.location ?? 'صنعاء، اليمن' },
  ];

  const socials: { key: string; label: string }[] = [
    { key: 'github', label: 'GitHub' },
    { key: 'linkedin', label: 'LinkedIn' },
    { key: 'twitter', label: 'Twitter' },
    { key: 'dribbble', label: 'Dribbble' },
    { key: 'behance', label: 'Behance' },
  ];

  return (
    <section id="contact" className="section-pad relative overflow-hidden">
      {/* Section glow */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[400px] opacity-15 pointer-events-none -z-10" style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.15), transparent 70%)', filter: 'blur(70px)' }} />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_100%,rgba(124,58,237,0.08),transparent_50%)]" />
      <div className="container-lux">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <Reveal>
            <span className="eyebrow justify-center">
              <span className="w-8 h-px bg-violet-500" />
              تواصل معي
              <span className="w-8 h-px bg-amber-500" />
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="heading-lg text-white">
              لنصنع شيئاً <span className="text-gradient">استثنائياً</span> معاً
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="text-lg text-surface">
              لديك مشروع في ذهنك؟ أنا متاح للنقاش والتعاون. راسلني وسأرد عليك في أقرب وقت.
            </p>
          </Reveal>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Info side */}
          <div className="lg:col-span-2 space-y-6">
            {contactInfo.map((info, i) => {
              const Icon = info.icon;
              return (
                <Reveal key={info.label} delay={i * 80} from="right">
                  <div className="flex items-center gap-4 p-5 glass-card card-lift" data-hover>
                    <span className="grid place-items-center w-12 h-12 rounded-xl bg-violet-500/10 text-violet-400 border border-violet-500/20">
                      <Icon size={20} />
                    </span>
                    <div>
                      <div className="text-xs text-surface mb-0.5">{info.label}</div>
                      <div className="font-bold text-white text-sm" dir="ltr">{info.value}</div>
                    </div>
                  </div>
                </Reveal>
              );
            })}

            <Reveal delay={240} from="right">
              <div className="p-6 glass-card card-lift">
                <div className="text-sm font-bold text-surface mb-4">تابعني على</div>
                <div className="flex flex-wrap gap-3">
                  {socials
                    .filter((s) => profile?.social_links?.[s.key])
                    .map((s) => (
                      <a
                        key={s.key}
                        href={profile!.social_links[s.key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-hover
                        className="px-4 py-2 rounded-full border border-white/[0.08] text-sm font-bold text-surface hover:border-violet-500/50 hover:text-white hover:bg-violet-500/10 transition-all duration-300"
                      >
                        {s.label}
                      </a>
                    ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Form side */}
          <Reveal delay={120} from="left" className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="p-8 glass-card !rounded-3xl space-y-5" data-hover>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-surface mb-2">الاسم *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="input-glass"
                    placeholder="اسمك الكامل"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-surface mb-2">البريد الإلكتروني *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="input-glass"
                    placeholder="email@example.com"
                    dir="ltr"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-surface mb-2">الموضوع</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="input-glass"
                  placeholder="موضوع الرسالة"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-surface mb-2">الرسالة *</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="input-glass resize-none"
                  placeholder="اكتب رسالتك هنا..."
                />
              </div>

              {status === 'success' && (
                <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                  <CheckCircle2 size={20} />
                  <span className="text-sm font-bold">تم إرسال رسالتك بنجاح! سأرد عليك قريباً.</span>
                </div>
              )}
              {status === 'error' && (
                <div className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300">
                  <AlertCircle size={20} />
                  <span className="text-sm font-bold">حدث خطأ أثناء الإرسال. حاول مرة أخرى لاحقاً.</span>
                </div>
              )}

              <button type="submit" disabled={status === 'sending'} data-hover className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed">
                <span className="flex items-center gap-2.5">
                  {status === 'sending' ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      جاري الإرسال...
                    </>
                  ) : (
                    <>
                      إرسال الرسالة
                      <Send size={18} />
                    </>
                  )}
                </span>
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
