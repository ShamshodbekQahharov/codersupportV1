import React, { useState } from 'react';
import {
  User, Shield, Bell, CreditCard, Lock, Monitor,
  Camera, Eye, EyeOff, Smartphone, Globe, CheckCircle2,
  Plus, Trash2, Save
} from 'lucide-react';
import { cn } from '../lib/utils';

const NAV_TABS = [
  { id: 'profile', label: "Profil ma'lumotlari", icon: User },
  { id: 'security', label: "Xavfsizlik", icon: Shield },
  { id: 'notifications', label: "Bildirishnomalar", icon: Bell },
  { id: 'payment', label: "To'lov va hamyon", icon: CreditCard },
  { id: 'privacy', label: "Maxfiylik", icon: Lock },
  { id: 'appearance', label: "Ko'rinish", icon: Monitor },
];

const sessions = [
  { device: "Chrome · Windows 11", location: "Toshkent, O'zbekiston", time: "Hozir faol", current: true },
  { device: "Safari · iPhone 14", location: "Toshkent, O'zbekiston", time: "2 soat oldin", current: false },
  { device: "Firefox · MacOS", location: "Samarqand", time: "Kecha 18:45", current: false },
];

const notifToggles = [
  { label: "Email bildirishnomalar", desc: "Muhim yangiliklar email orqali", key: "email" },
  { label: "SMS xabarnomalar", desc: "Slot va to'lov SMS'lari", key: "sms" },
  { label: "Slot eslatmalar", desc: "Sessiyadan 1 soat oldin", key: "slot" },
  { label: "Yangi kurs xabarlari", desc: "Yo'nalishingizdagi yangi kurslar", key: "course" },
  { label: "Ish tavsiyalari", desc: "AI tomonidan tanlangan vakansiyalar", key: "job" },
  { label: "Yutuq erishish", desc: "Yangi badge olganingizda", key: "achievement" },
];

const paymentHistory = [
  { date: "15 Fev 2024", desc: "React + TypeScript kursi", amount: "199,000 so'm", status: "completed" },
  { date: "10 Fev 2024", desc: "Bobur Toshmatov — slot", amount: "35,000 so'm", status: "completed" },
  { date: "05 Fev 2024", desc: "Hamyonga to'ldirish", amount: "500,000 so'm", status: "pending" },
];

function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className={cn(
        "relative w-10 h-5.5 rounded-full transition-all duration-200 flex-shrink-0",
        checked ? "bg-primary" : "bg-muted border border-border"
      )}
      style={{ height: '22px', width: '40px' }}
    >
      <span className={cn(
        "absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-200",
        checked ? "left-5" : "left-0.5"
      )} />
    </button>
  );
}

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [showPw, setShowPw] = useState(false);
  const [twoFA, setTwoFA] = useState(true);
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('system');
  const [lang, setLang] = useState('uz');
  const [fontSize, setFontSize] = useState<'small' | 'medium' | 'large'>('medium');
  const [notifs, setNotifs] = useState<Record<string, boolean>>(
    Object.fromEntries(notifToggles.map(n => [n.key, true]))
  );

  return (
    <div className="p-6 max-w-5xl mx-auto animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Sozlamalar</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Profil va xavfsizlik sozlamalarini boshqaring</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Nav */}
        <div className="lg:w-44 flex-shrink-0">
          <nav className="bg-card border border-border rounded-xl p-2 flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-visible">
            {NAV_TABS.map(tab => {
              const Icon = tab.icon;
              return (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap w-full text-left",
                    activeTab === tab.id
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}>
                  <Icon size={15} className="flex-shrink-0" />
                  <span className="hidden lg:block">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right Content */}
        <div className="flex-1 min-w-0">
          {/* PROFILE */}
          {activeTab === 'profile' && (
            <div className="bg-card border border-border rounded-xl p-6 space-y-6 animate-scale-in">
              <h2 className="font-bold text-foreground">Profil ma'lumotlari</h2>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Azizbek" alt="Avatar" className="w-16 h-16 rounded-2xl" />
                  <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center hover:opacity-90 transition-all">
                    <Camera size={12} className="text-primary-foreground" />
                  </button>
                </div>
                <div>
                  <button className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline">
                    <Plus size={12} /> Rasm yuklash
                  </button>
                  <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-red-500 transition-colors mt-1.5">
                    <Trash2 size={12} /> O'chirish
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: "Ism", value: "Azizbek", placeholder: "Ismingiz" },
                  { label: "Familiya", value: "Karimov", placeholder: "Familiyangiz" },
                  { label: "Email", value: "azizbek@gmail.com", type: "email" },
                  { label: "Telefon", value: "+998 90 123 45 67", type: "tel" },
                ].map(f => (
                  <div key={f.label}>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">{f.label}</label>
                    <input defaultValue={f.value} type={f.type ?? 'text'}
                      className="w-full px-3 py-2.5 bg-background border border-border rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" />
                  </div>
                ))}
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1.5">Yo'nalish</label>
                  <select className="w-full px-3 py-2.5 bg-background border border-border rounded-xl text-sm text-foreground focus:outline-none focus:border-primary cursor-pointer">
                    {["Frontend", "Backend", "Mobile", "Data Science", "UI/UX", "DevOps"].map(d => (
                      <option key={d} selected={d === "Frontend"}>{d}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-foreground mb-1.5">Bio</label>
                  <textarea rows={3} defaultValue="React va TypeScript bilan ishlovchi frontend dasturchi. 2 yillik tajriba."
                    className="w-full px-3 py-2.5 bg-background border border-border rounded-xl text-sm resize-none focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" />
                </div>
              </div>
              <button className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:opacity-90 transition-all active:scale-95">
                <Save size={15} /> O'zgarishlarni saqlash
              </button>
            </div>
          )}

          {/* SECURITY */}
          {activeTab === 'security' && (
            <div className="space-y-5 animate-scale-in">
              <div className="bg-card border border-border rounded-xl p-6">
                <h2 className="font-bold text-foreground mb-4">Parolni o'zgartirish</h2>
                <div className="space-y-3 max-w-sm">
                  {["Hozirgi parol", "Yangi parol", "Tasdiqlash"].map((label, i) => (
                    <div key={label}>
                      <label className="block text-xs font-semibold text-foreground mb-1.5">{label}</label>
                      <div className="relative">
                        <input type={showPw ? "text" : "password"} placeholder="••••••••"
                          className="w-full px-3 py-2.5 pr-10 bg-background border border-border rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" />
                        {i === 0 && (
                          <button onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                            {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:opacity-90 transition-all">
                    <Shield size={14} /> Parolni yangilash
                  </button>
                </div>
              </div>
              <div className="bg-card border border-border rounded-xl p-6">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h2 className="font-bold text-foreground">Ikki bosqichli himoya (2FA)</h2>
                    <p className="text-xs text-muted-foreground mt-1">SMS orqali ikki bosqichli himoya</p>
                  </div>
                  <Toggle checked={twoFA} onChange={() => setTwoFA(!twoFA)} />
                </div>
                {twoFA && (
                  <div className="flex items-center gap-2 p-3 bg-emerald-500/10 rounded-xl">
                    <CheckCircle2 size={15} className="text-emerald-600" />
                    <p className="text-xs text-emerald-600 font-medium">2FA yoqilgan — hisobingiz himoyalangan</p>
                  </div>
                )}
              </div>
              <div className="bg-card border border-border rounded-xl p-6">
                <h2 className="font-bold text-foreground mb-4">Faol sessiyalar</h2>
                <div className="space-y-3">
                  {sessions.map((s, i) => (
                    <div key={i} className="flex items-center justify-between gap-3 p-3 border border-border rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center">
                          <Smartphone size={15} className="text-muted-foreground" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{s.device}</p>
                          <p className="text-xs text-muted-foreground">{s.location} · {s.time}</p>
                        </div>
                      </div>
                      {s.current
                        ? <span className="text-[10px] bg-emerald-500/10 text-emerald-600 px-2 py-0.5 rounded-full font-semibold flex-shrink-0">Joriy</span>
                        : <button className="text-xs text-red-500 hover:underline font-medium flex-shrink-0">Chiqarish</button>
                      }
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* NOTIFICATIONS */}
          {activeTab === 'notifications' && (
            <div className="bg-card border border-border rounded-xl p-6 animate-scale-in">
              <h2 className="font-bold text-foreground mb-5">Bildirishnomalar</h2>
              <div className="space-y-4">
                {notifToggles.map(n => (
                  <div key={n.key} className="flex items-center justify-between gap-4 py-3 border-b border-border last:border-0">
                    <div>
                      <p className="text-sm font-medium text-foreground">{n.label}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{n.desc}</p>
                    </div>
                    <Toggle checked={notifs[n.key]} onChange={() => setNotifs(prev => ({ ...prev, [n.key]: !prev[n.key] }))} />
                  </div>
                ))}
              </div>
              <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:opacity-90 transition-all mt-5">
                <Save size={14} /> Saqlash
              </button>
            </div>
          )}

          {/* PAYMENT */}
          {activeTab === 'payment' && (
            <div className="space-y-5 animate-scale-in">
              <div className="bg-gradient-to-r from-primary to-accent rounded-xl p-6 text-white">
                <p className="text-white/75 text-xs mb-1">Hamyon balansi</p>
                <div className="text-3xl font-bold mb-4">45,000 so'm</div>
                <button className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-xl text-sm font-semibold hover:bg-white/30 transition-colors">
                  <Plus size={15} /> To'ldirish
                </button>
              </div>
              <div className="bg-card border border-border rounded-xl p-6">
                <h2 className="font-bold text-foreground mb-4">To'lov tarixi</h2>
                <div className="space-y-3">
                  {paymentHistory.map((p, i) => (
                    <div key={i} className="flex items-center justify-between gap-3 py-2.5 border-b border-border last:border-0">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">{p.desc}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{p.date}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-sm font-semibold text-foreground">{p.amount}</p>
                        <span className={cn("text-[10px] font-medium px-2 py-0.5 rounded-full",
                          p.status === 'completed' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-amber-500/10 text-amber-600')}>
                          {p.status === 'completed' ? "Yakunlangan" : "Kutmoqda"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-card border border-border rounded-xl p-6">
                <h2 className="font-bold text-foreground mb-4">To'lov tizimlari</h2>
                <div className="space-y-3">
                  {[
                    { name: "Payme", color: "bg-blue-600", letter: "P" },
                    { name: "Click", color: "bg-amber-500", letter: "C" },
                  ].map(pay => (
                    <div key={pay.name} className="flex items-center justify-between p-3.5 border border-border rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-sm", pay.color)}>
                          {pay.letter}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-foreground">{pay.name}</p>
                          <p className="text-xs text-muted-foreground">Ulashilmagan</p>
                        </div>
                      </div>
                      <button className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline">
                        <Plus size={12} /> Ulash
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* PRIVACY */}
          {activeTab === 'privacy' && (
            <div className="bg-card border border-border rounded-xl p-6 animate-scale-in space-y-5">
              <h2 className="font-bold text-foreground">Maxfiylik sozlamalari</h2>
              {[
                { label: "Profilni ommaga ko'rsatish", desc: "Boshqa foydalanuvchilar profilingizni ko'ra oladi" },
                { label: "Faolligingizni ko'rsatish", desc: "Online holatingiz ko'rinadi" },
                { label: "Ma'lumotlarni tahlil uchun ulashish", desc: "AI va platform takomillashtirishga yordam beradi" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between gap-4 py-3 border-b border-border last:border-0">
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                  </div>
                  <Toggle checked={i !== 2} onChange={() => {}} />
                </div>
              ))}
              <div className="pt-2">
                <button className="text-xs text-red-500 hover:underline font-medium flex items-center gap-1">
                  <Trash2 size={12} /> Hisobni o'chirish
                </button>
              </div>
            </div>
          )}

          {/* APPEARANCE */}
          {activeTab === 'appearance' && (
            <div className="bg-card border border-border rounded-xl p-6 space-y-6 animate-scale-in">
              <h2 className="font-bold text-foreground">Ko'rinish sozlamalari</h2>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">Mavzu</label>
                <div className="grid grid-cols-3 gap-3">
                  {([['light', '☀️', 'Yorug\''], ['dark', '🌙', "To'q"], ['system', '💻', 'Tizim']] as const).map(([val, emoji, label]) => (
                    <button key={val} onClick={() => setTheme(val as typeof theme)}
                      className={cn("flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all",
                        theme === val ? "border-primary bg-primary/5" : "border-border hover:border-primary/40")}>
                      <span className="text-2xl">{emoji}</span>
                      <span className={cn("text-xs font-semibold", theme === val ? "text-primary" : "text-muted-foreground")}>{label}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">Til</label>
                <div className="flex gap-2 flex-wrap">
                  {[["uz", "O'zbek", "🇺🇿"], ["ru", "Русский", "🇷🇺"], ["en", "English", "🇬🇧"]].map(([val, label, flag]) => (
                    <button key={val} onClick={() => setLang(val)}
                      className={cn("flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all",
                        lang === val ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:text-foreground")}>
                      <span>{flag}</span> {label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">Shrift o'lchami</label>
                <div className="flex gap-2">
                  {([['small', 'Kichik', 'text-xs'], ['medium', "O'rta", 'text-sm'], ['large', 'Katta', 'text-base']] as const).map(([val, label, cls]) => (
                    <button key={val} onClick={() => setFontSize(val)}
                      className={cn("flex-1 py-2.5 rounded-xl border text-sm font-medium transition-all", cls,
                        fontSize === val ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:text-foreground")}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:opacity-90 transition-all active:scale-95">
                <Save size={14} /> Saqlash
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
