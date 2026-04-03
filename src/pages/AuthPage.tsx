import React, { useState } from 'react';
import {
  Eye, EyeOff, ArrowRight, ArrowLeft, CheckCircle2,
  GitBranch, MonitorSmartphone, IdCard, Mail, Lock, User, Phone,
  Moon, Sun
} from 'lucide-react';
import { cn } from '../lib/utils';

type AuthMode = 'login' | 'register';
type RegisterStep = 1 | 2 | 3 | 4 | 5;
type UserRole = 'student' | 'mentor' | 'employer' | 'client';

const onboardingQuestions = [
  {
    id: 1,
    question: 'Maqsadingiz nima?',
    options: ['Ish topmoqchiman', 'Freelance qilmoqchiman', 'Bilimni chuqurlashtirmoqchiman', 'Hali aniq emas'],
  },
  {
    id: 2,
    question: 'Hozirgi darajangiz?',
    options: ['Boshlang\'ich', 'O\'rta', 'Yuqori'],
  },
  {
    id: 3,
    question: 'Qaysi yo\'nalish qiziqroq?',
    options: ['Frontend', 'Backend', 'Mobile', 'Data Science', 'UI/UX', 'DevOps'],
  },
  {
    id: 4,
    question: 'Kuniga qancha vaqt ajrata olasiz?',
    options: ['30 daqiqa', '1 soat', '2 soat', '2 soatdan ko\'p'],
  },
  {
    id: 5,
    question: 'Qanday o\'rganasiz?',
    options: ['Video ko\'rib', 'O\'qib', 'Amaliyot bilan', 'Ustoz bilan'],
  },
];

interface AuthPageProps {
  onNavigate: (path: string) => void;
  darkMode: boolean;
  onToggleDark: () => void;
}

export function AuthPage({ onNavigate, darkMode, onToggleDark }: AuthPageProps) {
  const [mode, setMode] = useState<AuthMode>('login');
  const [step, setStep] = useState<RegisterStep>(1);
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [showPass, setShowPass] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const roleCards = [
    { id: 'student' as UserRole, icon: '🎓', title: 'Student', desc: 'O\'rganaman va rivojlanaman', color: 'border-blue-500/40 bg-blue-500/5 hover:border-blue-500' },
    { id: 'mentor' as UserRole, icon: '👨‍🏫', title: 'Mentor', desc: 'O\'qitaman va daromad topaman', color: 'border-violet-500/40 bg-violet-500/5 hover:border-violet-500' },
    { id: 'employer' as UserRole, icon: '🏢', title: 'Ish beruvchi', desc: 'Kadr qidiraman', color: 'border-emerald-500/40 bg-emerald-500/5 hover:border-emerald-500' },
    { id: 'client' as UserRole, icon: '💼', title: 'Loyiha mijozi', desc: 'Loyiha bajartiraman', color: 'border-amber-500/40 bg-amber-500/5 hover:border-amber-500' },
  ];

  const handleOtpChange = (idx: number, val: string) => {
    if (val.length > 1) return;
    const newOtp = [...otp];
    newOtp[idx] = val;
    setOtp(newOtp);
    if (val && idx < 5) {
      document.getElementById(`otp-${idx + 1}`)?.focus();
    }
  };

  const handleGeneratePath = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
      setTimeout(() => onNavigate('/dashboard'), 1500);
    }, 2500);
  };

  const progressPct = mode === 'register' ? ((step - 1) / 4) * 100 : 0;

  return (
    <div className="min-h-screen flex">
      {/* Left brand panel */}
      <div className={cn("hidden lg:flex flex-1 flex-col justify-between p-12 relative overflow-hidden", darkMode ? "hero-gradient hero-grid" : "hero-gradient-light bg-muted/30")}>
        <div>
          <button onClick={() => onNavigate('/')} className="flex items-center gap-2.5">
            <img src="/CoderSupport-Icon.svg" alt="CoderSupport" className="w-9 h-9" />
            <span className={cn("font-bold text-lg", darkMode ? "text-white" : "text-foreground")}>CoderSupport</span>
          </button>
          <button
            onClick={onToggleDark}
            className={cn("absolute top-6 right-6 p-2 rounded-lg transition-colors", 
              darkMode ? "bg-white/10 hover:bg-white/20 text-white" : "bg-primary/10 hover:bg-primary/20 text-primary"
            )}
            aria-label="Tema almashtirish"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        <div className={darkMode ? "text-white" : "text-foreground"}>
          <h2 className="text-4xl font-extrabold mb-4 leading-tight">
            O'zbekiston IT<br />
            <span className={cn("gradient-text", !darkMode && "text-primary")}>Ekotizimiga</span><br />
            Xush Kelibsiz
          </h2>
          <p className={cn("text-lg leading-relaxed mb-8", darkMode ? "text-white/70" : "text-muted-foreground")}>
            O'rganish, isbotlash, daromad topish va ish topish — hammasi bitta platformada.
          </p>

          <div className="space-y-4">
            {[
              { emoji: '🤖', text: 'AI Tutor sizning bilimingizni tahlil qiladi' },
              { emoji: '👨‍🏫', text: '500+ tajribali Mentor bilan ishlang' },
              { emoji: '🎓', text: 'Blockchain tekshiriladigan sertifikat oling' },
              { emoji: '💰', text: 'Escrow tizimi bilan xavfsiz freelance qiling' },
            ].map(item => (
              <div key={item.text} className="flex items-center gap-3">
                <span className="text-xl">{item.emoji}</span>
                <span className={cn("text-sm", darkMode ? "text-white/80" : "text-muted-foreground")}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Floating stats card */}
        <div className={cn("glass rounded-2xl p-5 animate-float", darkMode ? "bg-white/5" : "bg-primary/5")}>
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: '10,000+', label: 'Faol talaba' },
              { value: '4.8 ⭐', label: 'O\'rtacha reyting' },
              { value: '500+', label: 'Mentor' },
              { value: '3,200+', label: 'Bitiruvchi' },
            ].map(s => (
              <div key={s.label}>
                <div className={cn("text-xl font-bold", darkMode ? "text-white" : "text-foreground")}>{s.value}</div>
                <div className={cn("text-xs", darkMode ? "text-white/60" : "text-muted-foreground")}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative circles */}
        <div className={cn("absolute rounded-full", darkMode ? "bg-primary/10" : "bg-primary/5")} style={{ top: '50%', right: 0, width: '20rem', height: '20rem', transform: 'translateY(-50%) translateX(50%)' }} />
        <div className={cn("absolute rounded-full", darkMode ? "bg-accent/10" : "bg-accent/5")} style={{ bottom: '5rem', left: '25%', width: '10rem', height: '10rem' }} />
      </div>

      {/* Right form panel */}
      <div className="flex-1 lg:max-w-md flex flex-col bg-background">
        {/* Mobile logo */}
        <div className="lg:hidden px-6 pt-6 pb-4 flex items-center gap-2">
          <button onClick={() => onNavigate('/')} className="flex items-center gap-2">
            <img src="/CoderSupport-Icon.svg" alt="CoderSupport" className="w-8 h-8" />
            <span className="font-bold text-foreground">CoderSupport</span>
          </button>
        </div>

        {/* Progress bar (register only) */}
        {mode === 'register' && (
          <div className="h-1 bg-muted">
            <div
              className="h-full bg-primary transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        )}

        <div className="flex-1 flex flex-col justify-center px-6 lg:px-10 py-8 overflow-y-auto">
          {/* LOGIN */}
          {mode === 'login' && (
            <div className="animate-fade-in">
              <h1 className="text-2xl font-bold text-foreground mb-1">Xush kelibsiz</h1>
              <p className="text-muted-foreground mb-8 text-sm">Hisobingizga kiring</p>

              <div className="space-y-4">
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="email"
                    placeholder="Email manzilingiz"
                    className="w-full pl-10 pr-4 py-3 bg-muted border border-border rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    placeholder="Parolingiz"
                    className="w-full pl-10 pr-10 py-3 bg-muted border border-border rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                  <button onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                <div className="flex justify-end">
                  <button className="text-xs text-primary hover:underline">Parolni unutdim?</button>
                </div>
                <button
                  onClick={() => onNavigate('/dashboard')}
                  className="w-full py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:opacity-90 transition-all active:scale-98 hover:shadow-colored flex items-center justify-center gap-2"
                >
                  Kirish <ArrowRight size={16} />
                </button>
              </div>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
                <div className="relative text-center text-xs text-muted-foreground bg-background px-3 w-fit mx-auto">yoki</div>
              </div>

              <div className="space-y-3">
                {[
                  { icon: IdCard, label: 'One ID bilan kirish', color: 'text-emerald-600' },
                  { icon: MonitorSmartphone, label: 'Google bilan kirish', color: 'text-blue-600' },
                  { icon: GitBranch, label: 'GitHub bilan kirish', color: 'text-foreground' },
                ].map(({ icon: Icon, label, color }) => (
                  <button
                    key={label}
                    onClick={() => onNavigate('/dashboard')}
                    className="w-full py-2.5 border border-border rounded-xl text-sm font-medium hover:bg-muted transition-colors flex items-center justify-center gap-2.5"
                  >
                    <Icon size={17} className={color} />
                    {label}
                  </button>
                ))}
              </div>

              <p className="text-center text-sm text-muted-foreground mt-6">
                Hisobingiz yo'qmi?{' '}
                <button onClick={() => setMode('register')} className="text-primary font-semibold hover:underline">
                  Ro'yxatdan o'ting
                </button>
              </p>
            </div>
          )}

          {/* REGISTER STEPS */}
          {mode === 'register' && (
            <div className="animate-fade-in">
              {/* Step 1: Role selection */}
              {step === 1 && (
                <div>
                  <h1 className="text-2xl font-bold text-foreground mb-1">Rolni tanlang</h1>
                  <p className="text-muted-foreground mb-6 text-sm">1-qadam: Platformadan qanday foydalanasiz?</p>
                  <div className="grid grid-cols-2 gap-3">
                    {roleCards.map(role => (
                      <button
                        key={role.id}
                        onClick={() => setSelectedRole(role.id)}
                        className={cn(
                          'p-4 border-2 rounded-xl text-left transition-all',
                          selectedRole === role.id ? 'border-primary bg-primary/5 shadow-colored' : role.color
                        )}
                      >
                        <div className="text-2xl mb-2">{role.icon}</div>
                        <div className="font-semibold text-foreground text-sm">{role.title}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">{role.desc}</div>
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => selectedRole && setStep(2)}
                    disabled={!selectedRole}
                    className="w-full mt-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:opacity-90 transition-all active:scale-98 disabled:opacity-40 flex items-center justify-center gap-2"
                  >
                    Keyingi <ArrowRight size={16} />
                  </button>
                  <p className="text-center text-sm text-muted-foreground mt-4">
                    Hisobingiz bormi?{' '}
                    <button onClick={() => setMode('login')} className="text-primary font-semibold hover:underline">Kirish</button>
                  </p>
                </div>
              )}

              {/* Step 2: Basic info */}
              {step === 2 && (
                <div>
                  <button onClick={() => setStep(1)} className="flex items-center gap-1 text-muted-foreground hover:text-foreground text-sm mb-4">
                    <ArrowLeft size={16} /> Orqaga
                  </button>
                  <h1 className="text-2xl font-bold text-foreground mb-1">Asosiy ma'lumotlar</h1>
                  <p className="text-muted-foreground mb-6 text-sm">2-qadam: Hisob ma'lumotlaringizni kiriting</p>
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="relative">
                        <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                        <input placeholder="Ismingiz" className="w-full pl-9 pr-3 py-2.5 bg-muted border border-border rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                      </div>
                      <div className="relative">
                        <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                        <input placeholder="Familiyangiz" className="w-full pl-9 pr-3 py-2.5 bg-muted border border-border rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                      </div>
                    </div>
                    <div className="relative">
                      <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <input type="email" placeholder="Email manzilingiz" className="w-full pl-9 pr-3 py-2.5 bg-muted border border-border rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                    </div>
                    <div className="relative">
                      <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <input type="tel" placeholder="+998 __ ___ __ __" className="w-full pl-9 pr-3 py-2.5 bg-muted border border-border rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                    </div>
                    <div className="relative">
                      <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <input type={showPass ? 'text' : 'password'} placeholder="Parol (min. 8 belgi)" className="w-full pl-9 pr-9 py-2.5 bg-muted border border-border rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                      <button onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                        {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                    </div>
                  </div>
                  <button onClick={() => setStep(3)} className="w-full mt-4 py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:opacity-90 transition-all active:scale-98 flex items-center justify-center gap-2">
                    Keyingi <ArrowRight size={16} />
                  </button>
                </div>
              )}

              {/* Step 3: Onboarding Quiz */}
              {step === 3 && (
                <div>
                  <button onClick={() => setStep(2)} className="flex items-center gap-1 text-muted-foreground hover:text-foreground text-sm mb-4">
                    <ArrowLeft size={16} /> Orqaga
                  </button>
                  <h1 className="text-2xl font-bold text-foreground mb-1">Sizni tahlil qilaylik</h1>
                  <p className="text-muted-foreground mb-6 text-sm">3-qadam: AI shaxsiy ta'lim yo'li tuzadi (5 ta savol)</p>
                  <div className="space-y-5">
                    {onboardingQuestions.map(q => (
                      <div key={q.id}>
                        <p className="text-sm font-semibold text-foreground mb-2">{q.id}. {q.question}</p>
                        <div className="grid grid-cols-2 gap-2">
                          {q.options.map(opt => (
                            <button
                              key={opt}
                              onClick={() => setQuizAnswers(prev => ({ ...prev, [q.id]: opt }))}
                              className={cn(
                                'px-3 py-2 rounded-lg border text-xs font-medium text-left transition-all',
                                quizAnswers[q.id] === opt
                                  ? 'border-primary bg-primary/10 text-primary'
                                  : 'border-border hover:border-primary/50 hover:bg-muted text-muted-foreground'
                              )}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => Object.keys(quizAnswers).length >= 5 && setStep(4)}
                    disabled={Object.keys(quizAnswers).length < 5}
                    className="w-full mt-4 py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:opacity-90 transition-all active:scale-98 disabled:opacity-40 flex items-center justify-center gap-2"
                  >
                    Keyingi <ArrowRight size={16} />
                  </button>
                </div>
              )}

              {/* Step 4: Email verification */}
              {step === 4 && (
                <div>
                  <button onClick={() => setStep(3)} className="flex items-center gap-1 text-muted-foreground hover:text-foreground text-sm mb-4">
                    <ArrowLeft size={16} /> Orqaga
                  </button>
                  <div className="text-center mb-6">
                    <div className="text-5xl mb-3">📧</div>
                    <h1 className="text-2xl font-bold text-foreground mb-1">Email tasdiqlang</h1>
                    <p className="text-muted-foreground text-sm">4-qadam: Email manzilingizga 6 ta raqam yuborildi</p>
                    <p className="text-primary text-sm font-medium mt-1">example@gmail.com</p>
                  </div>
                  <div className="flex gap-2 justify-center mb-6">
                    {otp.map((v, i) => (
                      <input
                        key={i}
                        id={`otp-${i}`}
                        type="text"
                        maxLength={1}
                        value={v}
                        onChange={e => handleOtpChange(i, e.target.value)}
                        className="w-11 h-12 text-center text-lg font-bold bg-muted border-2 border-border rounded-xl focus:outline-none focus:border-primary transition-colors"
                      />
                    ))}
                  </div>
                  <button
                    onClick={() => setStep(5)}
                    className="w-full py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:opacity-90 transition-all active:scale-98 flex items-center justify-center gap-2"
                  >
                    Tasdiqlash <ArrowRight size={16} />
                  </button>
                  <p className="text-center text-xs text-muted-foreground mt-4">
                    Kelmadimi?{' '}
                    <button className="text-primary font-medium hover:underline">Qayta yuborish (60s)</button>
                  </p>
                </div>
              )}

              {/* Step 5: AI Path generation */}
              {step === 5 && (
                <div className="text-center">
                  <div className="text-6xl mb-4">🤖</div>
                  <h1 className="text-2xl font-bold text-foreground mb-2">Shaxsiy Ta'lim Yo'li</h1>
                  <p className="text-muted-foreground mb-6 text-sm">
                    AI sizning javoblaringiz asosida shaxsiy yo'l xaritasi tayyorlamoqda
                  </p>

                  {!generating && !generated && (
                    <div className="bg-muted rounded-xl p-4 text-left mb-6 space-y-2">
                      {Object.entries(quizAnswers).map(([q, a]) => (
                        <div key={q} className="flex gap-2 text-sm">
                          <CheckCircle2 size={15} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{onboardingQuestions[parseInt(q) - 1]?.question}: <strong className="text-foreground">{a}</strong></span>
                        </div>
                      ))}
                    </div>
                  )}

                  {generating && (
                    <div className="space-y-3 mb-6">
                      {['Bilim profili tahlil qilinmoqda...', 'Mos mentorlar aniqlanmoqda...', 'Ta\'lim yo\'li generatsiya qilinmoqda...'].map((text, i) => (
                        <div key={text} className="flex items-center gap-3 bg-muted rounded-lg px-4 py-2.5">
                          <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{text}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {generated && (
                    <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 mb-6 animate-scale-in">
                      <CheckCircle2 size={32} className="text-emerald-500 mx-auto mb-2" />
                      <p className="text-emerald-700 dark:text-emerald-400 font-semibold">Ta'lim yo'li tayyor!</p>
                      <p className="text-sm text-muted-foreground mt-1">Dashboard'ga yo'naltirilmoqda...</p>
                    </div>
                  )}

                  {!generating && !generated && (
                    <button
                      onClick={handleGeneratePath}
                      className="w-full py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:opacity-90 transition-all active:scale-98 flex items-center justify-center gap-2 hover:shadow-colored"
                    >
                      🚀 AI Yo'l Generatsiya Qil
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
