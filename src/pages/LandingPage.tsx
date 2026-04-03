import React, { useState, useEffect } from 'react';
import {
  ArrowRight, CheckCircle2, Users, BookOpen, Trophy, Star,
  Brain, Code2, Briefcase, FolderKanban, Play, ChevronRight,
  Zap, Shield, TrendingUp, Menu, X, GraduationCap, BadgeCheck,
  Moon, Sun
} from 'lucide-react';
import { mockCourses, mockMentors } from '../data/mockData';
import { CourseCard } from '../components/cards/CourseCard';
import { MentorCard } from '../components/cards/MentorCard';
import { cn } from '../lib/utils';

const typewriterTexts = [
  "O'zbek IT Ekotizimi",
  'Mentor bilan O\'rganish',
  'Sertifikat Olish',
  'Ish Topish Platformasi',
];

interface LandingPageProps {
  onNavigate: (path: string) => void;
  darkMode: boolean;
  onToggleDark: () => void;
}

export function LandingPage({ onNavigate, darkMode, onToggleDark }: LandingPageProps) {
  const [typeIdx, setTypeIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const text = typewriterTexts[typeIdx];
    const timeout = setTimeout(() => {
      if (!deleting && charIdx < text.length) {
        setDisplayed(text.slice(0, charIdx + 1));
        setCharIdx(c => c + 1);
      } else if (!deleting && charIdx === text.length) {
        setTimeout(() => setDeleting(true), 2000);
      } else if (deleting && charIdx > 0) {
        setDisplayed(text.slice(0, charIdx - 1));
        setCharIdx(c => c - 1);
      } else if (deleting && charIdx === 0) {
        setDeleting(false);
        setTypeIdx(i => (i + 1) % typewriterTexts.length);
      }
    }, deleting ? 40 : 80);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, typeIdx]);

  const stats = [
    { label: "Faol talabalar", value: "10,000+", icon: Users },
    { label: "Tajribali mentorlar", value: "500+", icon: GraduationCap },
    { label: "Kurslar va darsliklar", value: "2,400+", icon: BookOpen },
    { label: "Muvaffaqiyatli bitiruvchilar", value: "3,200+", icon: Trophy },
  ];

  const features = [
    {
      icon: Brain,
      color: 'from-blue-500 to-indigo-600',
      title: 'AI Tutor — Aqlli Yordamchi',
      desc: 'Faqat kodni emas, bilimingizni tahlil qiladi. Zaif joylaringizni aniqlab, shaxsiy ta\'lim yo\'li tuzadi. ChatGPT\'dan farqli — ta\'lim kontekstida ishlaydi.',
      tag: 'AI-powered',
    },
    {
      icon: Users,
      color: 'from-violet-500 to-purple-600',
      title: 'Mentor Slot Tizimi',
      desc: '500+ tajribali mentor. Slot bronlash, jonli video dars, kod review. Har bir darsdan to\'g\'ridan-to\'g\'ri bilim oling.',
      tag: 'Live sessions',
    },
    {
      icon: Briefcase,
      color: 'from-emerald-500 to-teal-600',
      title: 'Ish Bozori + Profil',
      desc: 'Faqat CV emas — amaliy ko\'rsatkichlar, Mentor baholari, sertifikatlar asosida ideal ish toping. Kompaniyalar sizni ko\'radi.',
      tag: 'Smart matching',
    },
    {
      icon: FolderKanban,
      color: 'from-amber-500 to-orange-600',
      title: 'Freelance Loyiha Bozori',
      desc: 'Escrow to\'lov tizimi bilan kafolatlangan loyiha bozori. Ishni boshlamay pul yo\'qolmaydi — xavfsiz.',
      tag: 'Escrow protected',
    },
    {
      icon: BadgeCheck,
      color: 'from-pink-500 to-rose-600',
      title: 'Blockchain Sertifikat',
      desc: 'Har bir yakunlangan kurs uchun QR-kod va blockchain tekshiriladigan sertifikat. LinkedIn\'ga bir klik bilan qo\'shing.',
      tag: 'Verifiable',
    },
    {
      icon: TrendingUp,
      color: 'from-cyan-500 to-blue-600',
      title: 'Gamifikatsiya & XP',
      desc: 'Badge, streak, XP ball tizimi. O\'rganish qiziqarli va motivatsion. Haftalik liderlar jadvali — siz ham birinchi bo\'lishingiz mumkin.',
      tag: 'Gamified',
    },
  ];

  const personas = [
    { icon: '🎓', title: 'Student', color: 'border-blue-500/30 bg-blue-500/5', desc: 'Arzon alohida darslar, AI Tutor, shaxsiy ta\'lim yo\'li, sertifikat', badge: 'O\'rganish' },
    { icon: '👨‍🏫', title: 'Mentor', color: 'border-violet-500/30 bg-violet-500/5', desc: 'Auditoriya qurib, slot tizimi orqali barqaror daromad toping', badge: 'Daromad topish' },
    { icon: '🏢', title: 'Ish beruvchi', color: 'border-emerald-500/30 bg-emerald-500/5', desc: 'Amaliy ko\'rsatkichlar asosida iqtidorli kadr toping', badge: 'Kadr izlash' },
    { icon: '💼', title: 'Mijoz', color: 'border-amber-500/30 bg-amber-500/5', desc: 'Escrow tizimi bilan sifatli loyiha bajartiring', badge: 'Loyiha berish' },
  ];

  const pricingPlans = [
    {
      name: 'Bepul',
      price: '0',
      color: 'border-border',
      features: ['10 AI so\'rov/kun', 'Har yo\'nalishdan 3 ta bepul kurs', 'Mentorlar katalogi', 'Ish e\'lonlari', '5 ta ariza/oy'],
    },
    {
      name: 'Premium',
      price: '49,000',
      color: 'border-primary',
      popular: true,
      features: ['Cheksiz AI Tutor', 'Barcha kurslarni sotib olish', 'Slot bronlash', 'Sertifikat ($5)', 'Cheksiz arizalar', 'Progress analytics'],
    },
    {
      name: 'Pro',
      price: '149,000',
      color: 'border-accent',
      features: ['Premium\'ning hammasi', 'Oylik 2 ta bepul sertifikat', 'AI Resume tuzatish', 'Ustun ko\'rinish', 'Mentor tavsiyali yo\'l', 'B2B imkoniyatlar'],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className={cn(
        'fixed top-0 left-0 right-0 z-[200] transition-all duration-300',
        scrolled ? 'bg-card/90 backdrop-blur-md border-b border-border shadow-sm' : 'bg-transparent'
      )}>
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img src="/CoderSupport-Icon.svg" alt="CoderSupport" className="w-8 h-8" />
            <span className="font-bold text-foreground">CoderSupport</span>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm">
            {['Kurslar', 'Mentorlar', 'Ish e\'lonlari', 'Loyihalar', 'AI Tutor'].map(item => (
              <button key={item} className="text-muted-foreground hover:text-foreground transition-colors">
                {item}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={onToggleDark}
              className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
              aria-label="Tema almashtirish"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => onNavigate('/login')}
              className="px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-lg transition-colors"
            >
              Kirish
            </button>
            <button
              onClick={() => onNavigate('/register')}
              className="px-4 py-2 text-sm font-semibold bg-primary text-primary-foreground rounded-xl hover:opacity-90 transition-all active:scale-95 hover:shadow-colored"
            >
              Bepul boshlash
            </button>
          </div>

          <button
            className="md:hidden p-2 rounded-lg hover:bg-muted"
            onClick={() => { setMenuOpen(!menuOpen); }}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-card border-t border-border px-4 py-4 space-y-2">
            <button
              onClick={onToggleDark}
              className="flex items-center gap-2 w-full text-left py-2 text-sm text-muted-foreground hover:text-foreground"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              {darkMode ? 'Yorug\'tema' : 'Qorong\'u tema'}
            </button>
            {['Kurslar', 'Mentorlar', 'Ish e\'lonlari', 'Loyihalar', 'AI Tutor'].map(item => (
              <button key={item} className="block w-full text-left py-2 text-sm text-muted-foreground hover:text-foreground">
                {item}
              </button>
            ))}
            <div className="flex gap-2 pt-2">
              <button onClick={() => onNavigate('/login')} className="flex-1 py-2 border border-border rounded-lg text-sm font-medium hover:bg-muted">Kirish</button>
              <button onClick={() => onNavigate('/register')} className="flex-1 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold">Ro'yxat</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className={cn("hero-grid relative overflow-hidden pt-32 pb-20 px-4", darkMode ? "hero-gradient" : "hero-gradient-light")}>
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-primary/10 animate-float"
              style={{
                width: `${Math.random() * 80 + 20}px`,
                height: `${Math.random() * 80 + 20}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${Math.random() * 3 + 2}s`,
              }}
            />
          ))}
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6 animate-fade-in">
            <Zap size={14} className="fill-primary" />
            O'zbekistonning #1 IT Ta'lim Platformasi
          </div>

          <h1 className={cn("text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 animate-fade-in leading-tight", darkMode ? "text-white" : "text-foreground")} style={{ animationDelay: '100ms' }}>
            Zamonaviy{' '}
            <span className={cn("gradient-text", !darkMode && "text-primary")}>
              {displayed}<span className="animate-pulse">|</span>
            </span>
          </h1>

          <p className={cn("text-lg max-w-2xl mx-auto mb-8 animate-fade-in leading-relaxed", darkMode ? "text-white/70" : "text-muted-foreground")} style={{ animationDelay: '200ms' }}>
            O'rganish, isbotlash, daromad va ish topish — hammasi <strong className={darkMode ? "text-white" : "text-foreground"}>yagona platformada</strong>.
            AI Tutor, sifatli Mentorlar, Escrow bozor.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center animate-fade-in" style={{ animationDelay: '300ms' }}>
            <button
              onClick={() => onNavigate('/register')}
              className="flex items-center justify-center gap-2 px-8 py-3.5 bg-primary text-white font-semibold rounded-xl text-base hover:opacity-90 transition-all active:scale-95 hover:shadow-colored"
            >
              Bepul boshlash
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => onNavigate('/courses')}
              className={cn("flex items-center justify-center gap-2 px-8 py-3.5 font-medium rounded-xl text-base transition-all backdrop-blur-sm",
                darkMode 
                  ? "bg-white/10 border border-white/20 text-white hover:bg-white/20" 
                  : "bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20"
              )}
            >
              <Play size={16} className={darkMode ? "fill-white" : "fill-primary"} />
              Demo ko'rish
            </button>
          </div>

          {/* Social proof */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-10 animate-fade-in" style={{ animationDelay: '400ms' }}>
            {stats.map(stat => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className={cn("flex items-center gap-2", darkMode ? "text-white/80" : "text-muted-foreground")}>
                  <Icon size={16} className={darkMode ? "text-primary" : "text-primary"} />
                  <span className={cn("font-bold", darkMode ? "text-white" : "text-foreground")}>{stat.value}</span>
                  <span className="text-sm">{stat.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Floating screenshot mockup */}
        <div className="max-w-4xl mx-auto mt-16 relative z-10 animate-fade-in" style={{ animationDelay: '500ms' }}>
          <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#0f172a]">
            <div className="h-8 bg-[#1e293b] border-b border-white/10 flex items-center gap-1.5 px-3">
              {['#ef4444', '#f59e0b', '#22c55e'].map(c => (
                <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c }} />
              ))}
              <div className="flex-1 flex justify-center">
                <div className="bg-white/10 rounded-full text-white/40 text-xs px-3 py-0.5">
                  codersupport.uz/dashboard
                </div>
              </div>
            </div>
            <div className="p-6 grid grid-cols-4 gap-4">
              {[
                { label: 'Kurslar', value: '3', icon: '📚', color: 'blue' },
                { label: 'AI So\'rovlar', value: '128', icon: '🤖', color: 'violet' },
                { label: 'Reyting', value: '#24', icon: '⭐', color: 'amber' },
                { label: 'XP Ball', value: '1,240', icon: '🔥', color: 'red' },
              ].map(card => (
                <div key={card.label} className="bg-white/5 rounded-xl p-4 text-center">
                  <div className="text-2xl mb-1">{card.icon}</div>
                  <div className="text-white font-bold text-lg">{card.value}</div>
                  <div className="text-white/50 text-xs">{card.label}</div>
                </div>
              ))}
            </div>
            <div className="px-6 pb-6">
              <div className="bg-white/5 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">AI</span>
                  </div>
                  <span className="text-white/70 text-sm">CoderSupport AI Tutor</span>
                  <div className="ml-auto flex gap-1">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: `${i * 0.2}s` }} />
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="bg-primary/20 rounded-lg px-3 py-2 text-white/80 text-sm max-w-xs">
                    React hooks'da useCallback nima?
                  </div>
                  <div className="bg-white/10 rounded-lg px-3 py-2 text-white/80 text-sm ml-8">
                    useCallback — funksiyani memoizatsiya qiladi. Bu re-render vaqtida yangi funksiya yaratilishini oldini oladi...
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who is it for */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-3">Kim uchun?</h2>
            <p className="text-muted-foreground">CoderSupport 4 turdagi foydalanuvchini yagona ekotizimda birlashtiradi</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {personas.map(p => (
              <div key={p.title} className={cn('border rounded-2xl p-6 card-hover', p.color)}>
                <div className="text-4xl mb-3">{p.icon}</div>
                <div className="inline-block text-xs font-semibold bg-foreground/10 text-foreground px-2 py-0.5 rounded-full mb-2">
                  {p.badge}
                </div>
                <h3 className="font-bold text-foreground text-lg mb-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-3">Nima uchun CoderSupport?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Raqiblar faqat kontent uzatadi. Biz to'liq ekotizim quramiz.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(f => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="group p-6 bg-card border border-border rounded-2xl card-hover">
                  <div className={cn('w-11 h-11 rounded-xl bg-gradient-to-br flex items-center justify-center mb-4', f.color)}>
                    <Icon size={22} className="text-white" />
                  </div>
                  <div className="inline-block text-xs font-medium bg-primary/10 text-primary px-2 py-0.5 rounded-full mb-2">
                    {f.tag}
                  </div>
                  <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="py-20 px-4 bg-muted/20">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Mashhur kurslar</h2>
              <p className="text-muted-foreground text-sm mt-1">O'zbek tilida eng ko'p sotib olingan kurslar</p>
            </div>
            <button
              onClick={() => onNavigate('/courses')}
              className="flex items-center gap-1 text-sm text-primary font-medium hover:underline"
            >
              Barchasi <ChevronRight size={14} />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockCourses.slice(0, 3).map(course => (
              <CourseCard key={course.id} course={course} onBuy={() => onNavigate('/register')} />
            ))}
          </div>
        </div>
      </section>

      {/* Top Mentors */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Top mentorlar</h2>
              <p className="text-muted-foreground text-sm mt-1">Eng yaxshi baholangan va tajribali o'qituvchilar</p>
            </div>
            <button
              onClick={() => onNavigate('/mentors')}
              className="flex items-center gap-1 text-sm text-primary font-medium hover:underline"
            >
              Barchasi <ChevronRight size={14} />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockMentors.slice(0, 3).map(mentor => (
              <MentorCard
                key={mentor.id}
                mentor={mentor}
                onViewProfile={() => onNavigate('/mentors')}
                onBookSlot={() => onNavigate('/register')}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Stats section */}
      <section className="py-20 px-4 bg-foreground text-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: '$180M', label: 'O\'zbekiston IT bozori hajmi', sub: 'Yillik' },
              { value: '15,000+', label: 'IT mutaxassis yetishmovchiligi', sub: 'Har yil' },
              { value: '34%', label: 'EdTech bozori o\'sish sur\'ati', sub: '2021–2025' },
              { value: '$500K', label: 'Seed round maqsad', sub: '18 oylik yo\'l' },
            ].map(s => (
              <div key={s.value} className="text-center">
                <div className="text-3xl lg:text-4xl font-extrabold text-primary mb-1">{s.value}</div>
                <div className="text-sm font-medium mb-0.5">{s.label}</div>
                <div className="text-xs opacity-60">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-3">Narxlar</h2>
            <p className="text-muted-foreground">Bepul boshlab, kerak bo'lganda yuksaling</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricingPlans.map(plan => (
              <div
                key={plan.name}
                className={cn(
                  'relative bg-card rounded-2xl p-6 border-2 transition-all card-hover',
                  plan.popular ? 'border-primary shadow-colored' : plan.color
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                      ⭐ Tavsiya etiladi
                    </span>
                  </div>
                )}
                <h3 className="font-bold text-foreground text-lg mb-1">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-3xl font-extrabold text-foreground">{plan.price}</span>
                  {plan.price !== '0' && <span className="text-muted-foreground text-sm ml-1">so'm/oy</span>}
                  {plan.price === '0' && <span className="text-muted-foreground text-sm ml-1">— Bepul</span>}
                </div>
                <ul className="space-y-2.5 mb-6">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 size={15} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => onNavigate('/register')}
                  className={cn(
                    'w-full py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-95',
                    plan.popular
                      ? 'bg-primary text-primary-foreground hover:opacity-90 hover:shadow-colored'
                      : 'border-2 border-border hover:bg-muted'
                  )}
                >
                  {plan.price === '0' ? 'Bepul boshlash' : 'Tanlash'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className={cn("py-20 px-4", darkMode ? "hero-gradient" : "hero-gradient-light")}>
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-5xl mb-4">🚀</div>
          <h2 className={cn("text-3xl font-extrabold mb-4", darkMode ? "text-white" : "text-foreground")}>
            O'zbekiston IT kelajagini <span className={cn("gradient-text", !darkMode && "text-primary")}>birga quramiz</span>
          </h2>
          <p className={cn("mb-8 text-lg", darkMode ? "text-white/70" : "text-muted-foreground")}>
            10,000+ talaba allaqachon CoderSupport bilan o'rganmoqda. Siz ham bugun boshlang.
          </p>
          <button
            onClick={() => onNavigate('/register')}
            className="inline-flex items-center gap-2 px-10 py-4 bg-primary text-white font-bold rounded-2xl text-lg hover:opacity-90 transition-all active:scale-95 hover:shadow-colored"
          >
            Hoziroq boshlash
            <ArrowRight size={20} />
          </button>
          <p className={cn("text-sm mt-4", darkMode ? "text-white/50" : "text-muted-foreground")}>Kredit karta talab qilinmaydi · Bepul boshlang</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src="/CoderSupport-Icon.svg" alt="CoderSupport" className="w-8 h-8" />
                <span className="font-bold">CoderSupport</span>
              </div>
              <p className="text-sm opacity-60 leading-relaxed">
                O'zbekistonning #1 IT ta'lim va ish ekotizimi.
              </p>
            </div>
            {[
              { title: 'Platforma', links: ['Kurslar', 'Mentorlar', 'AI Tutor', 'Ish e\'lonlari', 'Loyihalar'] },
              { title: 'Kompaniya', links: ['Haqimizda', 'Blog', 'Hamkorlik', 'Investorlar', 'Press'] },
              { title: 'Yordam', links: ['FAQ', 'Qo\'llab-quvvatlash', 'Maxfiylik', 'Shartlar', 'Kontakt'] },
            ].map(col => (
              <div key={col.title}>
                <h4 className="font-semibold mb-3 text-sm">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map(l => (
                    <li key={l}><button className="text-sm opacity-60 hover:opacity-100 transition-opacity">{l}</button></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm opacity-50">
            <span>© 2027 CoderSupport. Barcha huquqlar himoyalangan.</span>
            <span>contact@codersupport.uz · Toshkent, O'zbekiston</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
