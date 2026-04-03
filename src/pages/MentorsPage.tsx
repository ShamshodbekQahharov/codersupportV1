import React, { useState } from 'react';
import { Search, Filter, X, ChevronDown, SlidersHorizontal } from 'lucide-react';
import { MentorCard } from '../components/cards/MentorCard';
import { mockMentors } from '../data/mockData';
import { cn } from '../lib/utils';

const directions = ['Barchasi', 'Frontend', 'Backend', 'Mobile', 'Data Science', 'UI/UX', 'DevOps'];
const levels = ['Barchasi', 'Probation', 'Beginner', 'Junior', 'Expert'];
const sortOptions = ['Reyting', 'Talabalar soni', 'Narx (arzon)', 'Narx (qimmat)', 'Yangi'];

interface MentorsPageProps {
  onNavigate: (path: string) => void;
}

export function MentorsPage({ onNavigate }: MentorsPageProps) {
  const [search, setSearch] = useState('');
  const [direction, setDirection] = useState('Barchasi');
  const [level, setLevel] = useState('Barchasi');
  const [onlineOnly, setOnlineOnly] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sort, setSort] = useState('Reyting');
  const [sortOpen, setSortOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  const filtered = mockMentors.filter(m => {
    if (search && !m.name.toLowerCase().includes(search.toLowerCase()) &&
        !m.direction.toLowerCase().includes(search.toLowerCase()) &&
        !m.skills.some(s => s.toLowerCase().includes(search.toLowerCase()))) return false;
    if (direction !== 'Barchasi' && m.direction !== direction) return false;
    if (level !== 'Barchasi' && m.level !== level) return false;
    if (onlineOnly && !m.isOnline) return false;
    if (verifiedOnly && !m.verified) return false;
    return true;
  }).sort((a, b) => {
    if (sort === 'Reyting') return b.rating - a.rating;
    if (sort === 'Talabalar soni') return b.studentsCount - a.studentsCount;
    if (sort === 'Narx (arzon)') return a.slotPrice - b.slotPrice;
    if (sort === 'Narx (qimmat)') return b.slotPrice - a.slotPrice;
    return 0;
  });

  const activeFilters = [
    direction !== 'Barchasi' && direction,
    level !== 'Barchasi' && level,
    onlineOnly && 'Online',
    verifiedOnly && 'Tasdiqlangan',
  ].filter(Boolean) as string[];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Page header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground mb-1">Mentorlar Katalogi</h1>
        <p className="text-muted-foreground text-sm">{mockMentors.length} ta tajribali mentor mavjud</p>
      </div>

      {/* Search + filter bar */}
      <div className="flex flex-col md:flex-row gap-3 mb-4 sticky top-16 z-10 bg-background py-2">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Mentor ismi, yo'nalish, ko'nikma..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
              <X size={14} />
            </button>
          )}
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className={cn(
              'flex items-center gap-2 px-4 py-2.5 border rounded-xl text-sm font-medium transition-all',
              filterOpen || activeFilters.length > 0
                ? 'border-primary bg-primary/5 text-primary'
                : 'border-border hover:bg-muted text-foreground'
            )}
          >
            <SlidersHorizontal size={15} />
            Filtr
            {activeFilters.length > 0 && (
              <span className="w-5 h-5 bg-primary text-primary-foreground rounded-full text-xs flex items-center justify-center">
                {activeFilters.length}
              </span>
            )}
          </button>

          <div className="relative">
            <button
              onClick={() => setSortOpen(!sortOpen)}
              className="flex items-center gap-2 px-4 py-2.5 border border-border rounded-xl text-sm font-medium hover:bg-muted transition-all"
            >
              <span className="hidden sm:inline">Saralash:</span>
              <span className="text-primary">{sort}</span>
              <ChevronDown size={14} className={cn('transition-transform', sortOpen && 'rotate-180')} />
            </button>
            {sortOpen && (
              <div className="absolute right-0 top-full mt-1 bg-card border border-border rounded-xl shadow-lg z-20 min-w-[160px] overflow-hidden animate-scale-in">
                {sortOptions.map(o => (
                  <button
                    key={o}
                    onClick={() => { setSort(o); setSortOpen(false); }}
                    className={cn(
                      'w-full px-4 py-2.5 text-sm text-left hover:bg-muted transition-colors',
                      sort === o && 'text-primary font-medium bg-primary/5'
                    )}
                  >
                    {o}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Filter panel */}
      {filterOpen && (
        <div className="bg-card border border-border rounded-xl p-4 mb-4 animate-slide-in-left">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Yo'nalish</p>
              <div className="flex flex-wrap gap-2">
                {directions.map(d => (
                  <button
                    key={d}
                    onClick={() => setDirection(d)}
                    className={cn(
                      'px-3 py-1.5 rounded-lg text-xs font-medium transition-all border',
                      direction === d
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'border-border hover:border-primary/50 text-muted-foreground hover:text-foreground'
                    )}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Daraja</p>
              <div className="flex flex-wrap gap-2">
                {levels.map(l => (
                  <button
                    key={l}
                    onClick={() => setLevel(l)}
                    className={cn(
                      'px-3 py-1.5 rounded-lg text-xs font-medium transition-all border',
                      level === l
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'border-border hover:border-primary/50 text-muted-foreground hover:text-foreground'
                    )}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Qo'shimcha</p>
              <div className="space-y-2">
                {[
                  { label: 'Faqat online mentorlar', value: onlineOnly, set: setOnlineOnly },
                  { label: 'Faqat tasdiqlangan', value: verifiedOnly, set: setVerifiedOnly },
                ].map(({ label, value, set }) => (
                  <label key={label} className="flex items-center gap-2 cursor-pointer">
                    <div
                      onClick={() => set(!value)}
                      className={cn(
                        'w-10 h-5 rounded-full relative transition-all cursor-pointer',
                        value ? 'bg-primary' : 'bg-muted border border-border'
                      )}
                    >
                      <div className={cn(
                        'absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all',
                        value ? 'right-0.5' : 'left-0.5'
                      )} />
                    </div>
                    <span className="text-sm text-foreground">{label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {activeFilters.length > 0 && (
            <div className="flex items-center gap-2 mt-4 pt-3 border-t border-border">
              <span className="text-xs text-muted-foreground">Faol:</span>
              {activeFilters.map(f => (
                <span key={f} className="flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded-full text-xs">
                  {f}
                  <button onClick={() => {
                    if (f === direction) setDirection('Barchasi');
                    if (f === level) setLevel('Barchasi');
                    if (f === 'Online') setOnlineOnly(false);
                    if (f === 'Tasdiqlangan') setVerifiedOnly(false);
                  }}>
                    <X size={10} />
                  </button>
                </span>
              ))}
              <button
                onClick={() => { setDirection('Barchasi'); setLevel('Barchasi'); setOnlineOnly(false); setVerifiedOnly(false); }}
                className="text-xs text-muted-foreground hover:text-foreground ml-1"
              >
                Hammasini tozalash
              </button>
            </div>
          )}
        </div>
      )}

      {/* Direction pills (quick filter) */}
      <div className="flex gap-2 overflow-x-auto pb-1 mb-5 scrollbar-hide">
        {directions.map(d => (
          <button
            key={d}
            onClick={() => setDirection(d)}
            className={cn(
              'flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap',
              direction === d
                ? 'bg-primary text-primary-foreground shadow-colored'
                : 'bg-card border border-border hover:border-primary/50 text-muted-foreground hover:text-foreground'
            )}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Results info */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{filtered.length}</span> ta mentor topildi
        </p>
      </div>

      {/* Mentor grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-lg font-semibold text-foreground mb-2">Hech narsa topilmadi</h3>
          <p className="text-muted-foreground mb-4">Filtrni o'zgartirib ko'ring</p>
          <button
            onClick={() => { setSearch(''); setDirection('Barchasi'); setLevel('Barchasi'); setOnlineOnly(false); }}
            className="px-6 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:opacity-90"
          >
            Filtrni tozalash
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 stagger-children">
          {filtered.map(mentor => (
            <MentorCard
              key={mentor.id}
              mentor={mentor}
              onViewProfile={() => {}}
              onBookSlot={() => {}}
            />
          ))}
        </div>
      )}
    </div>
  );
}
