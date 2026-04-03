import React from 'react';
import {
  Home, BookOpen, Users, Briefcase, MessageSquare, Settings,
  Bell, Trophy, Wallet, Code2, BarChart3, GraduationCap,
  FolderKanban, UserCheck, ChevronLeft, ChevronRight,
  Zap, Calendar, FileText
} from 'lucide-react';
import { cn } from '../../lib/utils';

interface NavItem {
  icon: React.ElementType;
  label: string;
  path: string;
  badge?: number;
  section?: string;
}

const studentNav: NavItem[] = [
  { icon: Home, label: 'Dashboard', path: '/dashboard', section: 'Asosiy' },
  { icon: Zap, label: 'AI Tutor', path: '/ai', badge: 3, section: 'Asosiy' },
  { icon: BookOpen, label: 'Kurslar', path: '/courses', section: 'O\'rganish' },
  { icon: Users, label: 'Mentorlar', path: '/mentors', section: 'O\'rganish' },
  { icon: Calendar, label: 'Jadvalim', path: '/schedule', section: 'O\'rganish' },
  { icon: GraduationCap, label: 'Ta\'lim yo\'li', path: '/my-path', section: 'Mening' },
  { icon: Code2, label: 'Portfoliom', path: '/portfolio', section: 'Mening' },
  { icon: FileText, label: 'Sertifikatlar', path: '/certificates', section: 'Mening' },
  { icon: Trophy, label: 'Yutuqlar', path: '/achievements', section: 'Mening' },
  { icon: Briefcase, label: 'Ish e\'lonlari', path: '/jobs', section: 'Ish' },
  { icon: FolderKanban, label: 'Loyihalar', path: '/projects', section: 'Ish' },
  { icon: MessageSquare, label: 'Xabarlar', path: '/messages', badge: 2, section: 'Boshqa' },
  { icon: Wallet, label: 'Hamyon', path: '/wallet', section: 'Boshqa' },
  { icon: Settings, label: 'Sozlamalar', path: '/settings', section: 'Boshqa' },
];

const mentorNav: NavItem[] = [
  { icon: Home, label: 'Dashboard', path: '/mentor/dashboard', section: 'Asosiy' },
  { icon: BarChart3, label: 'Analytics', path: '/mentor/analytics', section: 'Asosiy' },
  { icon: Calendar, label: 'Slotlar', path: '/mentor/slots', section: 'Ta\'lim' },
  { icon: Users, label: 'O\'quvchilarim', path: '/mentor/students', section: 'Ta\'lim' },
  { icon: BookOpen, label: 'Studio', path: '/mentor/studio', section: 'Ta\'lim' },
  { icon: Wallet, label: 'Daromad', path: '/mentor/earnings', section: 'Moliya' },
  { icon: UserCheck, label: 'Obunachilar', path: '/mentor/followers', section: 'Moliya' },
  { icon: MessageSquare, label: 'Xabarlar', path: '/messages', badge: 5, section: 'Boshqa' },
  { icon: Settings, label: 'Sozlamalar', path: '/settings', section: 'Boshqa' },
];

interface SidebarProps {
  collapsed: boolean;
  onCollapse: (v: boolean) => void;
  currentPath: string;
  onNavigate: (path: string) => void;
  role: 'student' | 'mentor' | 'employer';
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export function Sidebar({ collapsed, onCollapse, currentPath, onNavigate, role, mobileOpen, onMobileClose }: SidebarProps) {
  const nav = role === 'mentor' ? mentorNav : studentNav;

  // Group nav by section
  const sections = nav.reduce<Record<string, NavItem[]>>((acc, item) => {
    const sec = item.section || 'Boshqa';
    if (!acc[sec]) acc[sec] = [];
    acc[sec].push(item);
    return acc;
  }, {});

  const NavContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={cn(
        'h-16 flex items-center border-b border-border flex-shrink-0 transition-all duration-200',
        collapsed ? 'px-4 justify-center' : 'px-5 gap-3'
      )}>
        <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
          <span className="text-white text-xs font-black">CS</span>
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <p className="font-bold text-foreground text-sm leading-tight">CoderSupport</p>
            <p className="text-[10px] text-muted-foreground capitalize">{role} rejimi</p>
          </div>
        )}
      </div>

      {/* Role tabs */}
      {!collapsed && (
        <div className="px-3 pt-3 pb-0">
          <div className="flex bg-muted rounded-lg p-0.5">
            {(['student', 'mentor'] as const).map(r => (
              <button
                key={r}
                className={cn(
                  'flex-1 text-xs py-1.5 rounded-md font-medium transition-all capitalize',
                  role === r
                    ? 'bg-card text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {r === 'student' ? 'Student' : 'Mentor'}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2">
        {Object.entries(sections).map(([section, items]) => (
          <div key={section} className="mb-1">
            {!collapsed && (
              <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-3 py-1.5">
                {section}
              </p>
            )}
            {items.map(item => {
              const Icon = item.icon;
              const isActive = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => { onNavigate(item.path); onMobileClose(); }}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 group text-left mb-0.5',
                    isActive
                      ? 'bg-primary/10 text-primary font-semibold border-l-[3px] border-primary pl-[9px]'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted',
                    collapsed && 'justify-center'
                  )}
                >
                  <Icon size={18} className={cn('flex-shrink-0', isActive && 'text-primary')} />
                  {!collapsed && (
                    <>
                      <span className="flex-1 text-sm truncate">{item.label}</span>
                      {item.badge !== undefined && (
                        <span className="min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                  {collapsed && item.badge !== undefined && (
                    <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-500 rounded-full" />
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* User + Collapse */}
      <div className="border-t border-border p-3 flex-shrink-0">
        {!collapsed ? (
          <div className="flex items-center gap-2.5">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Student"
              alt="User"
              className="w-8 h-8 rounded-full border border-border flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold truncate">Azizbek Karimov</p>
              <p className="text-[10px] text-muted-foreground">1,240 XP</p>
            </div>
            <button
              onClick={() => onCollapse(true)}
              className="p-1 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
              aria-label="Yig'ish"
            >
              <ChevronLeft size={16} />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Student"
              alt="User"
              className="w-8 h-8 rounded-full border border-border"
            />
            <button
              onClick={() => onCollapse(false)}
              className="p-1 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
              aria-label="Kengaytirish"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[290] lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Mobile sidebar */}
      <aside className={cn(
        'fixed left-0 top-0 h-screen w-64 bg-sidebar border-r border-border z-[295] transition-transform duration-300 lg:hidden',
        mobileOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        <NavContent />
      </aside>

      {/* Desktop sidebar */}
      <aside className={cn(
        'hidden lg:flex flex-col h-screen bg-sidebar border-r border-border flex-shrink-0 transition-all duration-300',
        collapsed ? 'w-16' : 'w-60'
      )}>
        <NavContent />
      </aside>
    </>
  );
}
