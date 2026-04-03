import React, { useState } from 'react';
import { Search, X, MapPin, Filter, ChevronDown } from 'lucide-react';
import { JobCard } from '../components/cards/JobCard';
import { mockJobs } from '../data/mockData';
import { cn } from '../lib/utils';

const formats = ['Barchasi', 'Remote', 'Office', 'Hybrid'];
const levels = ['Barchasi', 'Junior', 'Middle', 'Senior'];
const stacks = ['React', 'Node.js', 'Python', 'Flutter', 'TypeScript', 'PostgreSQL', 'Docker', 'Figma'];

interface JobsPageProps {
  onNavigate: (path: string) => void;
}

export function JobsPage({ onNavigate }: JobsPageProps) {
  const [search, setSearch] = useState('');
  const [format, setFormat] = useState('Barchasi');
  const [level, setLevel] = useState('Barchasi');
  const [selectedStack, setSelectedStack] = useState<string[]>([]);
  const [filterOpen, setFilterOpen] = useState(false);

  const filtered = mockJobs.filter(j => {
    if (search && !j.position.toLowerCase().includes(search.toLowerCase()) &&
        !j.company.toLowerCase().includes(search.toLowerCase())) return false;
    if (format !== 'Barchasi' && j.format !== format) return false;
    if (level !== 'Barchasi' && j.level !== level) return false;
    if (selectedStack.length > 0 && !selectedStack.some(s => j.stack.includes(s))) return false;
    return true;
  });

  const toggleStack = (s: string) => {
    setSelectedStack(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground mb-1">Ish E'lonlari</h1>
        <p className="text-muted-foreground text-sm">Amaliy ko'rsatkichlar asosida ideal ish toping</p>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { value: mockJobs.length.toString(), label: 'Faol e\'lonlar', color: 'text-primary' },
          { value: '3', label: 'Remote lavozimlar', color: 'text-emerald-600' },
          { value: '$800–$4K', label: 'Maosh diapazoni', color: 'text-amber-600' },
          { value: '92%', label: "Sizga mos ko'rsatkich", color: 'text-violet-600' },
        ].map(s => (
          <div key={s.label} className="bg-card border border-border rounded-xl px-4 py-3 text-center">
            <div className={cn('text-xl font-bold', s.color)}>{s.value}</div>
            <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Search + filter */}
      <div className="flex flex-col md:flex-row gap-3 mb-4">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            placeholder="Lavozim yoki kompaniya..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <button
          onClick={() => setFilterOpen(!filterOpen)}
          className={cn(
            'flex items-center gap-2 px-4 py-2.5 border rounded-xl text-sm font-medium',
            filterOpen ? 'border-primary bg-primary/5 text-primary' : 'border-border hover:bg-muted'
          )}
        >
          <Filter size={15} />
          Filtr
          {(format !== 'Barchasi' || level !== 'Barchasi' || selectedStack.length > 0) && (
            <span className="w-4 h-4 bg-primary text-primary-foreground rounded-full text-[10px] flex items-center justify-center">
              {[format !== 'Barchasi', level !== 'Barchasi', selectedStack.length > 0].filter(Boolean).length}
            </span>
          )}
        </button>
      </div>

      {filterOpen && (
        <div className="bg-card border border-border rounded-xl p-5 mb-5 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Format</p>
              <div className="flex flex-wrap gap-2">
                {formats.map(f => (
                  <button key={f} onClick={() => setFormat(f)}
                    className={cn('px-3 py-1.5 rounded-lg text-xs font-medium border transition-all',
                      format === f ? 'bg-primary text-primary-foreground border-primary' : 'border-border text-muted-foreground hover:text-foreground')}>
                    {f}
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
              <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Texnologiya</p>
              <div className="flex flex-wrap gap-2">
                {stacks.map(s => (
                  <button key={s} onClick={() => toggleStack(s)}
                    className={cn('px-3 py-1.5 rounded-lg text-xs font-medium border transition-all',
                      selectedStack.includes(s) ? 'bg-primary text-primary-foreground border-primary' : 'border-border text-muted-foreground hover:text-foreground')}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick format tabs */}
      <div className="flex gap-2 mb-5">
        {formats.map(f => (
          <button key={f} onClick={() => setFormat(f)}
            className={cn('px-4 py-2 rounded-full text-sm font-medium transition-all border',
              format === f ? 'bg-primary text-primary-foreground border-primary' : 'bg-card border-border text-muted-foreground hover:text-foreground')}>
            {f}
          </button>
        ))}
      </div>

      <p className="text-sm text-muted-foreground mb-4">
        <span className="font-semibold text-foreground">{filtered.length}</span> ta e'lon topildi
      </p>

      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">💼</div>
          <h3 className="text-lg font-semibold mb-2">Hech narsa topilmadi</h3>
          <button onClick={() => { setSearch(''); setFormat('Barchasi'); setLevel('Barchasi'); setSelectedStack([]); }}
            className="px-6 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm">
            Filtrni tozalash
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 stagger-children">
          {filtered.map(job => <JobCard key={job.id} job={job} />)}
        </div>
      )}
    </div>
  );
}
