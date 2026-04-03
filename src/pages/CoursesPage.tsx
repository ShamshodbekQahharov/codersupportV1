import React, { useState } from 'react';
import { Search, X, ChevronDown, SlidersHorizontal } from 'lucide-react';
import { CourseCard } from '../components/cards/CourseCard';
import { mockCourses } from '../data/mockData';
import { cn } from '../lib/utils';

const directions = ['Barchasi', 'Frontend', 'Backend', 'Mobile', 'Data', 'UI/UX', 'DevOps'];
const levels = ['Barchasi', 'Boshlang\'ich', 'O\'rta', 'Yuqori'];
const sortOptions = ['Mashhur', 'Reyting', 'Yangi', 'Narx (arzon)', 'Narx (qimmat)'];

interface CoursesPageProps {
  onNavigate: (path: string) => void;
}

export function CoursesPage({ onNavigate }: CoursesPageProps) {
  const [search, setSearch] = useState('');
  const [direction, setDirection] = useState('Barchasi');
  const [level, setLevel] = useState('Barchasi');
  const [freeOnly, setFreeOnly] = useState(false);
  const [sort, setSort] = useState('Mashhur');
  const [sortOpen, setSortOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  const filtered = mockCourses.filter(c => {
    if (search && !c.title.toLowerCase().includes(search.toLowerCase())) return false;
    if (direction !== 'Barchasi' && c.direction !== direction) return false;
    if (level !== 'Barchasi' && c.level !== level) return false;
    if (freeOnly && c.price !== 0) return false;
    return true;
  }).sort((a, b) => {
    if (sort === 'Reyting') return b.rating - a.rating;
    if (sort === 'Narx (arzon)') return a.price - b.price;
    if (sort === 'Narx (qimmat)') return b.price - a.price;
    if (sort === 'Mashhur') return b.studentsCount - a.studentsCount;
    return 0;
  });

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground mb-1">Kurslar va Darsliklar</h1>
        <p className="text-muted-foreground text-sm">{mockCourses.length} ta kurs mavjud</p>
      </div>

      {/* Search + filters */}
      <div className="flex flex-col md:flex-row gap-3 mb-4">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            placeholder="Kurs nomi, texnologiya..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              <X size={14} />
            </button>
          )}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className={cn(
              'flex items-center gap-2 px-4 py-2.5 border rounded-xl text-sm font-medium transition-all',
              filterOpen ? 'border-primary bg-primary/5 text-primary' : 'border-border hover:bg-muted'
            )}
          >
            <SlidersHorizontal size={15} />
            Filtr
          </button>
          <div className="relative">
            <button
              onClick={() => setSortOpen(!sortOpen)}
              className="flex items-center gap-2 px-4 py-2.5 border border-border rounded-xl text-sm hover:bg-muted transition-all"
            >
              <span className="text-primary font-medium">{sort}</span>
              <ChevronDown size={14} className={cn('transition-transform', sortOpen && 'rotate-180')} />
            </button>
            {sortOpen && (
              <div className="absolute right-0 top-full mt-1 bg-card border border-border rounded-xl shadow-lg z-20 min-w-[150px] overflow-hidden">
                {sortOptions.map(o => (
                  <button key={o} onClick={() => { setSort(o); setSortOpen(false); }}
                    className={cn('w-full px-4 py-2.5 text-sm text-left hover:bg-muted', sort === o && 'text-primary font-medium')}>
                    {o}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {filterOpen && (
        <div className="bg-card border border-border rounded-xl p-4 mb-4 animate-slide-in-left">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Yo'nalish</p>
              <div className="flex flex-wrap gap-2">
                {directions.map(d => (
                  <button key={d} onClick={() => setDirection(d)}
                    className={cn('px-3 py-1.5 rounded-lg text-xs font-medium border transition-all',
                      direction === d ? 'bg-primary text-primary-foreground border-primary' : 'border-border text-muted-foreground hover:text-foreground')}>
                    {d}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Daraja</p>
              <div className="flex flex-wrap gap-2">
                {levels.map(l => (
                  <button key={l} onClick={() => setLevel(l)}
                    className={cn('px-3 py-1.5 rounded-lg text-xs font-medium border transition-all',
                      level === l ? 'bg-primary text-primary-foreground border-primary' : 'border-border text-muted-foreground hover:text-foreground')}>
                    {l}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Narx</p>
              <label className="flex items-center gap-2 cursor-pointer">
                <div onClick={() => setFreeOnly(!freeOnly)}
                  className={cn('w-10 h-5 rounded-full relative transition-all cursor-pointer', freeOnly ? 'bg-primary' : 'bg-muted border border-border')}>
                  <div className={cn('absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all', freeOnly ? 'right-0.5' : 'left-0.5')} />
                </div>
                <span className="text-sm text-foreground">Faqat bepul kurslar</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Direction pills */}
      <div className="flex gap-2 overflow-x-auto pb-1 mb-5">
        {directions.map(d => (
          <button key={d} onClick={() => setDirection(d)}
            className={cn('flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap',
              direction === d ? 'bg-primary text-primary-foreground' : 'bg-card border border-border text-muted-foreground hover:text-foreground')}>
            {d}
          </button>
        ))}
      </div>

      <p className="text-sm text-muted-foreground mb-4">
        <span className="font-semibold text-foreground">{filtered.length}</span> ta kurs
      </p>

      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">📚</div>
          <h3 className="text-lg font-semibold mb-2">Hech narsa topilmadi</h3>
          <button onClick={() => { setSearch(''); setDirection('Barchasi'); setLevel('Barchasi'); setFreeOnly(false); }}
            className="px-6 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium">
            Filtrni tozalash
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 stagger-children">
          {filtered.map(c => <CourseCard key={c.id} course={c} />)}
        </div>
      )}
    </div>
  );
}
