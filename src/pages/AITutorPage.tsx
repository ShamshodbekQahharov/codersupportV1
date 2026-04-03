import React, { useState, useRef, useEffect } from 'react';
import {
  Send, Plus, Search, Zap, ChevronRight, Copy,
  ThumbsUp, ThumbsDown, RotateCcw, BookOpen, Brain, Target
} from 'lucide-react';
import { cn } from '../lib/utils';
import type { Message } from '../types';

const suggestedQuestions = [
  "React'da useCallback nima va qachon ishlatish kerak?",
  'JavaScript closure nima?',
  'SQL JOIN turlari qanday farqlanadi?',
  'REST va GraphQL farqi nima?',
  'Docker container nima?',
  'Python list comprehension qanday ishlaydi?',
];

const sampleConversations = [
  { id: '1', title: 'React Hooks chuqur tahlil', date: 'Bugun' },
  { id: '2', title: 'Node.js async/await tushuntirish', date: 'Kecha' },
  { id: '3', title: 'CSS Grid vs Flexbox', date: '3 kun oldin' },
];

const knowledgeProfile = [
  { skill: 'JavaScript', level: 72, color: 'bg-yellow-500' },
  { skill: 'React', level: 58, color: 'bg-blue-500' },
  { skill: 'CSS/HTML', level: 85, color: 'bg-pink-500' },
  { skill: 'Node.js', level: 35, color: 'bg-green-500' },
  { skill: 'SQL', level: 45, color: 'bg-orange-500' },
];

const weakAreas = ['Closures', 'Promises/Async', 'Database design', 'Testing'];

const CALLBACK_ANSWER = `**useCallback** — bu funksiyani memoizatsiya qiluvchi React hook.

\`\`\`javascript
// Har rendarda yangi funksiya (yomon)
const handleClick = () => console.log(count);

// Faqat [count] ozgarganda yangilanadi (yaxshi)
const handleClick = useCallback(() => {
  console.log(count);
}, [count]);
\`\`\`

**Qachon ishlatish kerak?**
- Child komponentga props sifatida funksiya uzatayotganda
- useEffect dependencysida funksiya bolganda
- Katta royxatlar yoki performance-critical komponentlarda

**Diqqat:** Har joydagi useCallback performanceni yaxshilamaydi. Faqat zarur joylarda ishlating.

Sizning profilingiz: Bu mavzuda 35% bilim darajasida. Amaliyot uchun topshiriqni sinab ko'ring!`;

const DEFAULT_ANSWER_PARTS = [
  '**{topic}** haqida tushuntiraman:',
  '',
  'Bu juda muhim mavzu! Asosiy tushunchalardan boshlaylik:',
  '',
  '1. **Asosiy tarif** — ...',
  '2. **Qanday ishlaydi** — ...',
  '3. **Amaliy misol** — ',
  '',
  '```javascript',
  '// Misol kodi',
  'const example = () => {',
  '  return "Buni sinab ko\'ring";',
  '};',
  '```',
  '',
  'AI Tavsiya: Bu mavzuni toliq organish uchun JavaScript Fundamentals kursida 3-bolimni ko\'ring.',
];

const initialMessages: Message[] = [
  {
    id: '0',
    role: 'assistant',
    content: "Salom, Azizbek! Men CoderSupport AI Tutoriman.\n\nMen sizning **bilimingizni** tahlil qilib, zaif joylaringizni aniqlayman.\n\nHozir sizning profil tahlilim asosida **Promises va Async/Await** mavzusida savol berishingizni tavsiya qilaman. Boshlaylikmi?",
    timestamp: new Date().toISOString(),
  }
];

export function AITutorPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sidebarSearch, setSidebarSearch] = useState('');
  const [showProfile, setShowProfile] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (text?: string) => {
    const msg = text ?? input.trim();
    if (!msg || loading) return;
    setInput('');

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: msg,
      timestamp: new Date().toISOString(),
    };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    const aiResponse = await generateAIResponse(msg);
    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: aiResponse,
      timestamp: new Date().toISOString(),
    };
    setMessages(prev => [...prev, aiMsg]);
    setLoading(false);
  };

  const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const generateAIResponse = async (question: string): Promise<string> => {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent`,
      {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'X-goog-api-key': API_KEY
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `Sen CoderSupport AI Tutor - O'zbek tilida javob beradigan IT mentor. 
Quyidagi savolga To'liq va tushunarli javob ber, kod misollari bilan. Savol: ${question}`
            }]
          }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 2048,
          }
        })
      }
    );
    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || 'Kechirasman, javob olishda xatolik yuz berdi.';
  } catch (error) {
    console.error('Gemini API error:', error);
    const q = question.toLowerCase();
    if (q.includes('closure') || q.includes('usecallback') || q.includes('callback')) {
      return CALLBACK_ANSWER;
    }
    return DEFAULT_ANSWER_PARTS.join('\n').replace('{topic}', question.slice(0, 30));
  }
};

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatContent = (content: string) => {
    const parts = content.split(/(```[\s\S]*?```)/g);
    return parts.map((part, i) => {
      if (part.startsWith('```')) {
        const lines = part.slice(3, -3).split('\n');
        const lang = lines[0];
        const code = lines.slice(1).join('\n');
        return (
          <div key={i} className="my-3 rounded-xl overflow-hidden border border-border">
            <div className="flex items-center justify-between px-3 py-1.5 bg-foreground/5 border-b border-border">
              <span className="text-xs font-mono text-muted-foreground">{lang || 'code'}</span>
              <button className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1">
                <Copy size={12} /> Nusxalash
              </button>
            </div>
            <pre className="p-3 overflow-x-auto text-sm font-mono bg-muted text-foreground">
              <code>{code}</code>
            </pre>
          </div>
        );
      }
      return (
        <p key={i} className="text-sm leading-relaxed whitespace-pre-wrap">
          {part.split(/(\*\*.*?\*\*)/g).map((t, j) => {
            if (t.startsWith('**') && t.endsWith('**')) {
              return <strong key={j} className="font-semibold text-foreground">{t.slice(2, -2)}</strong>;
            }
            return t;
          })}
        </p>
      );
    });
  };

  return (
    <div className="flex h-[calc(100vh-64px)] bg-background">
      {/* Left sidebar: chat history */}
      <div className="hidden md:flex w-64 flex-col border-r border-border bg-sidebar">
        <div className="p-3 border-b border-border">
          <button className="w-full flex items-center gap-2 px-3 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:opacity-90 transition-all">
            <Plus size={16} />
            Yangi suhbat
          </button>
        </div>
        <div className="p-2 border-b border-border">
          <div className="relative">
            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder="Qidirish..."
              value={sidebarSearch}
              onChange={e => setSidebarSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-2 bg-muted rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-2">
          {sampleConversations.map(conv => (
            <button key={conv.id} className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-muted transition-colors group">
              <p className="text-xs font-medium text-foreground truncate group-hover:text-primary transition-colors">{conv.title}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">{conv.date}</p>
            </button>
          ))}
        </div>

        <div className="p-3 border-t border-border">
          <div className="text-xs text-muted-foreground mb-1.5">Kunlik limit</div>
          <div className="h-1.5 bg-muted rounded-full mb-1">
            <div className="h-full w-[30%] bg-primary rounded-full" />
          </div>
          <div className="text-xs text-muted-foreground">3 / 10 so'rov (Bepul)</div>
          <button className="w-full mt-2 py-1.5 bg-primary/10 text-primary rounded-lg text-xs font-medium hover:bg-primary/20 transition-colors">
            Unlimited Premium
          </button>
        </div>
      </div>

      {/* Main chat */}
      <div className="flex-1 flex flex-col">
        {/* Chat header */}
        <div className="h-14 border-b border-border px-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
              <Zap size={16} className="text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold">CoderSupport AI Tutor</p>
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                <span className="text-xs text-muted-foreground">Faol · GPT-4o asosida</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowProfile(!showProfile)}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors',
                showProfile ? 'bg-primary/10 text-primary' : 'hover:bg-muted text-muted-foreground'
              )}
            >
              <Brain size={14} />
              Bilim profili
            </button>
          </div>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {messages.length === 1 && (
              <div className="text-center py-4">
                <div className="text-4xl mb-3">🤖</div>
                <p className="text-sm text-muted-foreground mb-4">Quyidagi savollardan birini bosing yoki o'zingiz yozing:</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {suggestedQuestions.map(q => (
                    <button
                      key={q}
                      onClick={() => handleSend(q)}
                      className="px-3 py-2 bg-muted border border-border rounded-xl text-xs text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-primary/5 transition-all text-left"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map(msg => (
              <div key={msg.id} className={cn('flex gap-3', msg.role === 'user' && 'flex-row-reverse')}>
                <div className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm',
                  msg.role === 'assistant'
                    ? 'bg-gradient-to-br from-primary to-accent text-white'
                    : 'bg-muted border border-border'
                )}>
                  {msg.role === 'assistant' ? '🤖' : '👤'}
                </div>

                <div className={cn('max-w-[80%] space-y-1', msg.role === 'user' && 'items-end flex flex-col')}>
                  <div className={cn(
                    'rounded-2xl px-4 py-3',
                    msg.role === 'user'
                      ? 'bg-primary text-primary-foreground rounded-tr-sm'
                      : 'bg-card border border-border rounded-tl-sm'
                  )}>
                    {msg.role === 'assistant' ? formatContent(msg.content) : (
                      <p className="text-sm">{msg.content}</p>
                    )}
                  </div>
                  {msg.role === 'assistant' && (
                    <div className="flex items-center gap-2 pl-1">
                      <button className="p-1 rounded text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                        <ThumbsUp size={13} />
                      </button>
                      <button className="p-1 rounded text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                        <ThumbsDown size={13} />
                      </button>
                      <button className="p-1 rounded text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                        <Copy size={13} />
                      </button>
                      <button className="p-1 rounded text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                        <RotateCcw size={13} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm flex-shrink-0">🤖</div>
                <div className="bg-card border border-border rounded-2xl rounded-tl-sm px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    {[0, 1, 2].map(i => (
                      <div
                        key={i}
                        className="w-2 h-2 bg-primary rounded-full animate-bounce"
                        style={{ animationDelay: `${i * 0.2}s` }}
                      />
                    ))}
                    <span className="text-xs text-muted-foreground ml-2">AI o'ylayapti...</span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Knowledge profile panel */}
          {showProfile && (
            <div className="hidden lg:flex w-72 flex-col border-l border-border bg-sidebar p-4 overflow-y-auto">
              <h3 className="font-semibold text-sm mb-4">Bilim Profili</h3>

              <div className="mb-5">
                <p className="text-xs font-medium text-muted-foreground mb-3">Bilim darajasi</p>
                <div className="space-y-3">
                  {knowledgeProfile.map(item => (
                    <div key={item.skill}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-foreground font-medium">{item.skill}</span>
                        <span className="text-muted-foreground">{item.level}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full">
                        <div className={cn('h-full rounded-full transition-all', item.color)} style={{ width: `${item.level}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-5">
                <p className="text-xs font-medium text-muted-foreground mb-2">Zaif joylar</p>
                <div className="space-y-1.5">
                  {weakAreas.map(area => (
                    <div key={area} className="flex items-center gap-2 p-2 bg-red-500/5 border border-red-500/10 rounded-lg">
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0" />
                      <span className="text-xs text-foreground">{area}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-muted-foreground mb-2">Tavsiyalar</p>
                <div className="space-y-2">
                  {[
                    { icon: BookOpen, text: 'Async/Await kursini boshlash' },
                    { icon: Target, text: 'Amaliy loyiha qilish' },
                    { icon: Brain, text: 'Closures quizzini topshirish' },
                  ].map(({ icon: Icon, text }) => (
                    <button key={text} className="w-full flex items-center gap-2 p-2.5 bg-muted/50 hover:bg-muted rounded-lg transition-colors text-left">
                      <Icon size={14} className="text-primary flex-shrink-0" />
                      <span className="text-xs text-foreground">{text}</span>
                      <ChevronRight size={12} className="ml-auto text-muted-foreground" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="border-t border-border px-4 py-3">
          <div className="flex gap-3 items-end max-w-4xl mx-auto">
            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Savol bering... (Enter — yuborish, Shift+Enter — yangi qator)"
                className="w-full px-4 py-3 pr-12 bg-muted border border-border rounded-xl text-sm resize-none focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all min-h-[52px] max-h-32"
                rows={1}
              />
            </div>
            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || loading}
              className="w-11 h-11 bg-primary text-primary-foreground rounded-xl flex items-center justify-center hover:opacity-90 transition-all active:scale-95 disabled:opacity-40 flex-shrink-0"
            >
              <Send size={16} />
            </button>
          </div>
          <p className="text-center text-xs text-muted-foreground mt-2">
            AI ma'lumot beradi, lekin tibbiy/huquqiy maslahat emas.
          </p>
        </div>
      </div>
    </div>
  );
}
