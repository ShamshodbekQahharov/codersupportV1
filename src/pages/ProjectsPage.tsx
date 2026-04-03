import React, { useState } from 'react';
import {
  Shield, DollarSign, Clock, Users, ChevronRight,
  Search, Zap, CheckCircle2, ArrowRight, Package, Filter
} from 'lucide-react';
import { mockProjects } from '../data/mockData';
import { cn } from '../lib/utils';

interface ProjectsPageProps {
  onNavigate: (path: string) => void;
}

const STACKS = ['Barchasi', 'React', 'Node.js', 'Python', 'Flutter', 'TypeScript', 'Figma'];
const BUDGETS = ['Barchasi', '<$500', '$500–$2K', '>$2K'];

const escrowSteps = [
  { icon: Package, step: '01', title: "Loyiha e'lonlash", desc: "Mijoz loyihani to'liq tavsiflaydi va escrowga pul qo'yadi" },
  { icon: Users, step: '02', title: "Freelancer tanlash", desc: "Arizachilar orasidan eng mos mutaxassisni tanlaysiz" },
  { icon: Shield, step: '03', title: "Escrow to'lov", desc: "Ish qabul qilinganida pul avtomatik o'tkaziladi" },
];

const projectStats = [
  { icon: Package, label: "Faol loyihalar", value: "4", sub: "hozir ochiq", color: "bg-blue-500/10 text-blue-600" },
  { icon: DollarSign, label: "Jami to'lov hajmi", value: "$125K+", sub: "escrowda kafolatlangan", color: "bg-emerald-500/10 text-emerald-600" },
  { icon: Zap, label: "O'rtacha budget", value: "$1,500", sub: "loyiha uchun", color: "bg-violet-500/10 text-violet-600" },
  { icon: ArrowRight, label: "So'nggi hafta", value: "+12", sub: "yangi loyiha", color: "bg-amber-500/10 text-amber-600" },
];

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [search, setSearch] = useState('');
  const [selectedStack, setSelectedStack] = useState('Barchasi');
  const [selectedBudget, setSelectedBudget] = useState('Barchasi');

  const filtered = mockProjects.filter(p => {
    if (search && !p.title.toLowerCase().includes(search.toLowerCase())) return false;
    if (selectedStack !== 'Barchasi' && !p.stack.includes(selectedStack)) return false;
    return true;
  });

  const statusConfig = {
    open: { label: "Ochiq", cls: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" },
    in_progress: { label: "Jarayonda", cls: "bg-blue-500/10 text-blue-600 border-blue-500/20" },
    completed: { label: "Tugagan", cls: "bg-muted text-muted-foreground border-border" },
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-1">Loyiha Bozori</h1>
          <p className="text-muted-foreground text-sm">Escrow to'lov bilan kafolatlangan freelance loyihalar</p>
        </div>
        <button
          onClick={() => onNavigate('/projects/new')}
          className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:opacity-90 transition-all active:scale-95 hover:shadow-colored self-start"
        >
          <Zap size={16} />
          Loyiha e'lon qilish
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 stagger-children">
        {projectStats.map(s => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-card border border-border rounded-xl p-4 card-hover">
              <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center mb-3', s.color)}>
                <Icon size={18} />
              </div>
              <div className="text-xl font-bold text-foreground mb-0.5">{s.value}</div>
              <div className="text-xs font-medium text-foreground">{s.label}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{s.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder="Loyiha qidirish..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-muted-foreground" />
            <select
              value={selectedBudget}
              onChange={e => setSelectedBudget(e.target.value)}
              className="px-3 py-2.5 bg-card border border-border rounded-xl text-sm text-foreground focus:outline-none focus:border-primary cursor-pointer"
            >
              {BUDGETS.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {STACKS.map(s => (
            <button key={s} onClick={() => setSelectedStack(s)}
              className={cn(
                'flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium border transition-all',
                selectedStack === s
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-card border-border text-muted-foreground hover:text-foreground hover:border-primary/40'
              )}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Escrow Info Banner */}
      <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Shield size={18} className="text-emerald-600" />
          <h3 className="font-bold text-foreground text-sm">Escrow qanday ishlaydi?</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {escrowSteps.map(step => {
            const Icon = step.icon;
            return (
              <div key={step.step} className="flex items-start gap-3">
                <div className="w-8 h-8 bg-emerald-500/15 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon size={16} className="text-emerald-600" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="text-[10px] font-bold text-emerald-600">{step.step}</span>
                    <span className="text-sm font-semibold text-foreground">{step.title}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Projects Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-card border border-border rounded-xl">
          <Package size={40} className="mx-auto text-muted-foreground mb-3" />
          <p className="font-semibold text-foreground">Loyihalar topilmadi</p>
          <p className="text-sm text-muted-foreground mt-1">Qidiruv yoki filterni o'zgartiring</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 stagger-children">
          {filtered.map(project => {
            const status = statusConfig[project.status];
            const clientSeed = project.clientName.replace(/\s/g, '');
            return (
              <div key={project.id} className="bg-card border border-border rounded-xl p-5 card-hover flex flex-col gap-3">
                {/* Top: client + badges */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={`https://api.dicebear.com/7.x/initials/svg?seed=${clientSeed}&backgroundColor=3b82f6`}
                      alt={project.clientName}
                      className="w-8 h-8 rounded-full"
                    />
                    <div>
                      <p className="text-xs font-medium text-foreground">{project.clientName}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <CheckCircle2 size={10} className="text-emerald-500" />
                        <span className="text-[10px] text-emerald-600 font-medium">Tekshirilgan</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full border", status.cls)}>
                      {status.label}
                    </span>
                  </div>
                </div>

                {/* Title & desc */}
                <div>
                  <h3 className="font-semibold text-foreground text-sm leading-snug mb-1.5">{project.title}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{project.description}</p>
                </div>

                {/* Meta badges */}
                <div className="flex gap-2">
                  <span className="flex items-center gap-1 text-xs bg-emerald-500/10 text-emerald-600 px-2.5 py-1 rounded-full font-medium">
                    <DollarSign size={11} />{project.budget.split('–')[0]}+
                  </span>
                  <span className="flex items-center gap-1 text-xs bg-amber-500/10 text-amber-600 px-2.5 py-1 rounded-full font-medium">
                    <Clock size={11} />{project.deadline}
                  </span>
                  <span className="flex items-center gap-1 text-xs bg-muted text-muted-foreground px-2.5 py-1 rounded-full">
                    <Users size={11} />{project.bidsCount} ariza
                  </span>
                </div>

                {/* Stack */}
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map(tech => (
                    <span key={tech} className="text-[10px] bg-muted text-muted-foreground px-2 py-0.5 rounded-md font-medium">{tech}</span>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-border mt-auto">
                  <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-medium">
                    <Shield size={13} />
                    <span>Escrow himoyali</span>
                  </div>
                  <button className="flex items-center gap-1.5 px-3.5 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs font-semibold hover:opacity-90 transition-all active:scale-95">
                    Ariza berish <ChevronRight size={12} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Bottom CTA */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-accent p-8 text-center">
        <div className="absolute inset-0 hero-grid opacity-30" />
        <div className="relative z-10">
          <h2 className="text-xl font-bold text-white mb-2">Loyiha e'lon qiling</h2>
          <p className="text-white/75 text-sm mb-5 max-w-md mx-auto">
            O'z loyihangizni escrow himoyasi bilan e'lon qiling va O'zbekistonning eng yaxshi freelancerlarini toping
          </p>
          <button
            onClick={() => onNavigate('/projects/new')}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-white text-primary rounded-xl text-sm font-bold hover:bg-white/90 transition-all active:scale-95"
          >
            Bepul e'lon qilish <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
