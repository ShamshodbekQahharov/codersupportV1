import React, { useState } from 'react';
import {
  Play, Lock, Clock, Users, Star, BookOpen, Award,
  Download, Smartphone, Repeat, ChevronDown, ChevronUp,
  ArrowLeft, CheckCircle2, BadgeCheck
} from 'lucide-react';
import { mockCourses, mockSlots, mockMentors } from '../data/mockData';
import { cn } from '../lib/utils';

interface CourseDetailPageProps {
  courseId?: string;
  onNavigate: (path: string) => void;
}

const curriculum = [
  {
    id: 1, title: "Modul 1: Kirish va muhit sozlash", lessons: [
      { title: "Kursga kirish va maqsadlar", duration: "5:20", free: true },
      { title: "Node.js va npm o'rnatish", duration: "8:45", free: true },
      { title: "VS Code extension'lar", duration: "6:10", free: false },
      { title: "Birinchi React ilovasi", duration: "12:30", free: false },
    ]
  },
  {
    id: 2, title: "Modul 2: Asosiy tushunchalar", lessons: [
      { title: "JSX sintaksisi va qoidalar", duration: "14:20", free: false },
      { title: "Props va ulardan foydalanish", duration: "18:05", free: false },
      { title: "State boshqaruvi", duration: "22:40", free: false },
    ]
  },
  {
    id: 3, title: "Modul 3: React Hooks", lessons: [
      { title: "useState — chuqur tahlil", duration: "20:15", free: false },
      { title: "useEffect — yon ta'sirlar", duration: "25:30", free: false },
      { title: "useCallback va useMemo", duration: "19:45", free: false },
      { title: "Custom Hook yaratish", duration: "28:00", free: false },
    ]
  },
];

const reviews = [
  { name: "Azizbek K.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Azizbek", rating: 5, date: "15 Fev 2024", text: "Juda ajoyib kurs! Bobur aka tushuntirish usuli — hech qayerda ko'rmagan. React Hooks endi menga tushunarsiz emas." },
  { name: "Sardor M.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sardor", rating: 5, date: "10 Fev 2024", text: "Pul ketmaydi! TypeScript + React kombinatsiyasi juda zo'r o'rgatilgan. Amaliy misollar ko'p — qo'l keladi." },
  { name: "Nilufar T.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nilufar", rating: 4, date: "5 Fev 2024", text: "Backend tomon kelayotgan uchun kurs biroz qiyin tuyuldi, lekin mentor doimiy yordam berdi. Tavsiya etaman!" },
];

const includes = [
  { icon: Clock, text: "24 soat video dars" },
  { icon: BookOpen, text: "86 ta dars va mashq" },
  { icon: Award, text: "Sertifikat beriladi" },
  { icon: Repeat, text: "Umr bo'yi kirish huquqi" },
  { icon: Smartphone, text: "Mobil qurilmada kirish" },
  { icon: Download, text: "Yuklab olinadigan materiallar" },
];

export function CourseDetailPage({ courseId = '1', onNavigate }: CourseDetailPageProps) {
  const [openModule, setOpenModule] = useState<number | null>(1);
  const course = mockCourses.find(c => c.id === courseId) ?? mockCourses[0];
  const mentor = mockMentors.find(m => m.name === course.mentor.name) ?? mockMentors[0];
  const mentorSlots = mockSlots.filter(s => s.mentorId === (mentor?.id ?? '1')).slice(0, 2);
  const discount = course.originalPrice
    ? Math.round((1 - course.price / course.originalPrice) * 100)
    : 0;

  if (!course) {
    return (
      <div className="p-6 text-center py-20">
        <p className="text-xl font-bold text-foreground mb-2">Kurs topilmadi</p>
        <button onClick={() => onNavigate('/courses')} className="text-primary hover:underline flex items-center gap-1 mx-auto">
          <ArrowLeft size={14} /> Kurslarga qaytish
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto animate-fade-in">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-5">
        <button onClick={() => onNavigate('/courses')} className="hover:text-primary transition-colors flex items-center gap-1">
          <ArrowLeft size={13} /> Kurslar
        </button>
        <span>/</span>
        <span>{course.direction}</span>
        <span>/</span>
        <span className="text-foreground font-medium truncate max-w-xs">{course.title}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Course Hero */}
          <div>
            <div className="relative rounded-xl overflow-hidden aspect-video mb-5">
              <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-5">
                <button className="flex items-center gap-2 px-5 py-2.5 bg-white/20 backdrop-blur-sm text-white rounded-xl font-semibold hover:bg-white/30 transition-colors">
                  <Play size={18} fill="currentColor" /> Namuna dars
                </button>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-xs font-semibold bg-primary/10 text-primary px-2.5 py-1 rounded-full">{course.direction}</span>
              <span className="text-xs bg-muted text-muted-foreground px-2.5 py-1 rounded-full">{course.level}</span>
            </div>
            <h1 className="text-xl font-bold text-foreground mb-3 leading-snug">{course.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
              <div className="flex items-center gap-1">
                <Star size={14} className="fill-amber-400 text-amber-400" />
                <span className="font-semibold text-foreground">{course.rating}</span>
                <span>({course.studentsCount.toLocaleString()} baho)</span>
              </div>
              <div className="flex items-center gap-1"><Users size={13} />{course.studentsCount.toLocaleString()} o'quvchi</div>
              <div className="flex items-center gap-1"><Clock size={13} />{course.duration}</div>
              <div className="flex items-center gap-1"><BookOpen size={13} />{course.lessonsCount} dars</div>
            </div>
            <div className="flex items-center gap-2.5">
              <img src={course.mentor.avatar} alt={course.mentor.name} className="w-8 h-8 rounded-full" />
              <div>
                <p className="text-xs text-muted-foreground">Mentor:</p>
                <p className="text-sm font-semibold text-foreground">{course.mentor.name}</p>
              </div>
            </div>
          </div>

          {/* About */}
          <div className="bg-card border border-border rounded-xl p-5">
            <h2 className="font-bold text-foreground mb-3">Kurs haqida</h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Ushbu kurs sizni React va TypeScript dunyosiga professional darajada olib kiradi.
              Siz zamonaviy frontend dasturlashning barcha asosiy tushunchalarini o'rganasiz — komponentlardan tortib,
              murakkab state boshqaruvigacha. Har bir mavzu amaliy loyihalar bilan mustahkamlanadi.
            </p>
            <h3 className="font-semibold text-foreground mb-2 text-sm">Nima o'rganasiz:</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {["React komponent arxitekturasi", "TypeScript type safety", "React Hooks — chuqur tahlil",
                "State management (Zustand, Redux)", "API integratsiyasi va async", "Performance optimallashtirish"].map(item => (
                <div key={item} className="flex items-start gap-2 text-sm text-foreground">
                  <CheckCircle2 size={15} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <h3 className="font-semibold text-foreground mt-4 mb-2 text-sm">Talablar:</h3>
            <ul className="space-y-1.5">
              {["HTML, CSS va JavaScript asoslarini bilish", "Kompyuter va internet mavjudligi", "O'rganishga ishtiyoq va sabr"].map(r => (
                <li key={r} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground flex-shrink-0" />
                  {r}
                </li>
              ))}
            </ul>
          </div>

          {/* Curriculum */}
          <div className="bg-card border border-border rounded-xl p-5">
            <h2 className="font-bold text-foreground mb-4">Dars rejasi</h2>
            <div className="space-y-3">
              {curriculum.map(mod => (
                <div key={mod.id} className="border border-border rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenModule(openModule === mod.id ? null : mod.id)}
                    className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
                  >
                    <div className="text-left">
                      <p className="font-semibold text-foreground text-sm">{mod.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{mod.lessons.length} ta dars</p>
                    </div>
                    {openModule === mod.id ? <ChevronUp size={16} className="text-muted-foreground flex-shrink-0" /> : <ChevronDown size={16} className="text-muted-foreground flex-shrink-0" />}
                  </button>
                  {openModule === mod.id && (
                    <div className="border-t border-border divide-y divide-border">
                      {mod.lessons.map((lesson, i) => (
                        <div key={i} className="flex items-center gap-3 px-4 py-3 hover:bg-muted/30 transition-colors">
                          <div className={cn("w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0",
                            lesson.free ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground")}>
                            {lesson.free ? <Play size={12} fill="currentColor" /> : <Lock size={12} />}
                          </div>
                          <span className="flex-1 text-sm text-foreground">{lesson.title}</span>
                          <div className="flex items-center gap-1.5">
                            {lesson.free && <span className="text-[10px] bg-emerald-500/10 text-emerald-600 px-1.5 py-0.5 rounded font-medium">BEPUL</span>}
                            <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock size={11} />{lesson.duration}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Mentor */}
          {mentor && (
            <div className="bg-card border border-border rounded-xl p-5">
              <h2 className="font-bold text-foreground mb-4">Mentor haqida</h2>
              <div className="flex items-start gap-4 mb-4">
                <img src={mentor.avatar} alt={mentor.name} className="w-14 h-14 rounded-2xl flex-shrink-0" />
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="font-bold text-foreground">{mentor.name}</h3>
                    {mentor.verified && <BadgeCheck size={16} className="text-primary" />}
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{mentor.direction} · {mentor.level}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Star size={11} className="fill-amber-400 text-amber-400" />{mentor.rating}</span>
                    <span className="flex items-center gap-1"><Users size={11} />{mentor.studentsCount.toLocaleString()} o'quvchi</span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{mentor.bio}</p>
              <div className="flex flex-wrap gap-1.5">
                {mentor.skills.map(s => <span key={s} className="text-xs bg-muted text-muted-foreground px-2.5 py-1 rounded-full">{s}</span>)}
              </div>
            </div>
          )}

          {/* Reviews */}
          <div className="bg-card border border-border rounded-xl p-5">
            <h2 className="font-bold text-foreground mb-4">Sharhlar</h2>
            <div className="space-y-4">
              {reviews.map((r, i) => (
                <div key={i} className="border-b border-border last:border-0 pb-4 last:pb-0">
                  <div className="flex items-center gap-2.5 mb-2">
                    <img src={r.avatar} alt={r.name} className="w-8 h-8 rounded-full flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-foreground">{r.name}</p>
                        <p className="text-xs text-muted-foreground">{r.date}</p>
                      </div>
                      <div className="flex gap-0.5 mt-0.5">
                        {Array.from({ length: r.rating }).map((_, j) => (
                          <Star key={j} size={11} className="fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sticky Sidebar */}
        <div className="space-y-4 lg:sticky lg:top-6 lg:self-start">
          {/* Price Card */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-md">
            <div className="mb-4">
              {course.originalPrice && course.price > 0 && (
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm text-muted-foreground line-through">{(course.originalPrice / 1000).toFixed(0)}K so'm</span>
                  <span className="text-xs font-bold bg-red-500/10 text-red-500 px-2 py-0.5 rounded-full">-{discount}%</span>
                </div>
              )}
              <div className="text-3xl font-bold text-foreground">
                {course.price === 0 ? <span className="text-emerald-600">Bepul</span> : `${(course.price / 1000).toFixed(0)}K so'm`}
              </div>
            </div>
            <button className="w-full py-3 bg-primary text-primary-foreground rounded-xl font-bold text-sm hover:opacity-90 transition-all active:scale-95 hover:shadow-colored mb-2">
              Sotib olish
            </button>
            <button className="w-full py-2.5 border border-border text-foreground rounded-xl font-semibold text-sm hover:bg-muted transition-all">
              Hamyonga qo'shish
            </button>
            <p className="text-center text-xs text-muted-foreground mt-3">30 kunlik qaytarish kafolati</p>
          </div>

          {/* Course Includes */}
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-bold text-foreground text-sm mb-3">Kurs ichida:</h3>
            <div className="space-y-2.5">
              {includes.map(item => {
                const Icon = item.icon;
                return (
                  <div key={item.text} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                    <Icon size={15} className="text-primary flex-shrink-0" />
                    {item.text}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Upcoming Slots */}
          {mentorSlots.length > 0 && (
            <div className="bg-card border border-border rounded-xl p-5">
              <h3 className="font-bold text-foreground text-sm mb-3">Bu kurs uchun slot bron qiling</h3>
              <div className="space-y-2.5">
                {mentorSlots.map(slot => (
                  <div key={slot.id} className="border border-border rounded-xl p-3 hover:border-primary/40 transition-colors">
                    <p className="text-xs font-semibold text-foreground line-clamp-1 mb-1.5">{slot.topic}</p>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><Clock size={11} />{new Date(slot.startTime).getHours()}:00</span>
                        <span className="flex items-center gap-1"><Users size={11} />{slot.bookedCount}/{slot.maxParticipants}</span>
                      </div>
                      <span className="text-xs font-bold text-primary">{(slot.price / 1000).toFixed(0)}K so'm</span>
                    </div>
                    <button className="w-full py-1.5 bg-primary/10 text-primary rounded-lg text-xs font-semibold hover:bg-primary/20 transition-colors">
                      Bron qilish
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
