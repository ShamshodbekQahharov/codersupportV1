import React, { useState } from 'react';
import {
  Bell, Search, Moon, Sun, Menu, X, ChevronDown,
  User, Settings, LogOut, BookOpen, Briefcase, Star
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { mockNotifications } from '../../data/mockData';

interface TopbarProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  darkMode: boolean;
  onToggleDark: () => void;
  onNavigate: (path: string) => void;
  currentPath: string;
}

export function Topbar({ sidebarOpen, onToggleSidebar, darkMode, onToggleDark, onNavigate, currentPath }: TopbarProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const unread = mockNotifications.filter(n => !n.isRead).length;

  const notifIcons: Record<string, string> = {
    slot: '📅',
    achievement: '🏆',
    job: '💼',
    message: '💬',
    course: '📚',
    payment: '💳',
  };

  return (
    <header className="h-16 border-b border-border bg-card/90 backdrop-blur-sm sticky top-0 z-[200] flex items-center px-4 gap-3">
      {/* Mobile menu toggle */}
      <button
        onClick={onToggleSidebar}
        className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
        aria-label="Menyu"
      >
        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Logo (mobile) */}
      <div className="lg:hidden flex items-center gap-2 font-bold text-foreground">
        <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
          <span className="text-white text-xs font-black">CS</span>
        </div>
        <span className="text-sm">CoderSupport</span>
      </div>

      {/* Search */}
      <div className={cn(
        'hidden md:flex flex-1 max-w-xl items-center gap-2 px-3 py-2 bg-muted rounded-xl border transition-all duration-200',
        searchFocused ? 'border-primary ring-2 ring-primary/20 bg-background' : 'border-transparent hover:border-border'
      )}>
        <Search size={16} className="text-muted-foreground flex-shrink-0" />
        <input
          type="text"
          placeholder="Kurs, Mentor, Ish izlash... (Ctrl+K)"
          className="flex-1 bg-transparent text-sm outline-none text-foreground placeholder:text-muted-foreground"
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
        />
        <kbd className="text-xs text-muted-foreground bg-muted-foreground/10 px-1.5 py-0.5 rounded hidden lg:block">⌘K</kbd>
      </div>

      <div className="ml-auto flex items-center gap-2">
        {/* Dark/Light toggle */}
        <button
          onClick={onToggleDark}
          className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          aria-label="Tema almashtirish"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => { setNotifOpen(!notifOpen); setUserOpen(false); }}
            className="relative p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
            aria-label="Bildirishnomalar"
          >
            <Bell size={18} />
            {unread > 0 && (
              <span className="absolute top-1 right-1 min-w-[16px] h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-0.5">
                {unread}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-card border border-border rounded-xl shadow-2xl z-[300] overflow-hidden animate-scale-in">
              <div className="p-3 border-b border-border flex items-center justify-between">
                <span className="font-semibold text-sm">Bildirishnomalar</span>
                <button className="text-xs text-primary hover:underline">Barchasini o'qilgan</button>
              </div>
              <div className="max-h-72 overflow-y-auto">
                {mockNotifications.map(notif => (
                  <button
                    key={notif.id}
                    onClick={() => { setNotifOpen(false); notif.actionUrl && onNavigate(notif.actionUrl); }}
                    className={cn(
                      'w-full flex gap-3 p-3 hover:bg-muted transition-colors text-left',
                      !notif.isRead && 'bg-primary/5'
                    )}
                  >
                    <span className="text-lg flex-shrink-0">{notifIcons[notif.type] || '🔔'}</span>
                    <div className="flex-1 min-w-0">
                      <p className={cn('text-xs font-medium truncate', !notif.isRead && 'text-foreground')}>{notif.title}</p>
                      <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">{notif.description}</p>
                    </div>
                    {!notif.isRead && <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-1" />}
                  </button>
                ))}
              </div>
              <div className="p-2 border-t border-border">
                <button className="w-full text-xs text-center text-primary hover:underline py-1">
                  Barcha bildirishnomalar →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* User menu */}
        <div className="relative">
          <button
            onClick={() => { setUserOpen(!userOpen); setNotifOpen(false); }}
            className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl hover:bg-muted transition-colors"
          >
            <div className="relative">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Student"
                alt="Profil"
                className="w-8 h-8 rounded-full border-2 border-border"
              />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-card" />
            </div>
            <div className="hidden md:block text-left">
              <p className="text-xs font-semibold text-foreground leading-tight">Azizbek Karimov</p>
              <p className="text-[10px] text-muted-foreground leading-tight">Student · 1,240 XP</p>
            </div>
            <ChevronDown size={14} className="text-muted-foreground hidden md:block" />
          </button>

          {userOpen && (
            <div className="absolute right-0 top-full mt-2 w-52 bg-card border border-border rounded-xl shadow-2xl z-[300] overflow-hidden animate-scale-in">
              <div className="p-3 border-b border-border">
                <p className="text-sm font-semibold">Azizbek Karimov</p>
                <p className="text-xs text-muted-foreground">azizbek@gmail.com</p>
              </div>
              {[
                { icon: User, label: 'Profilim', path: '/profile' },
                { icon: BookOpen, label: 'Mening kurslarim', path: '/my-courses' },
                { icon: Star, label: 'Yutuqlarim', path: '/achievements' },
                { icon: Briefcase, label: 'Arizalarim', path: '/applications' },
                { icon: Settings, label: 'Sozlamalar', path: '/settings' },
              ].map(({ icon: Icon, label, path }) => (
                <button
                  key={path}
                  onClick={() => { setUserOpen(false); onNavigate(path); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors text-left"
                >
                  <Icon size={15} />
                  {label}
                </button>
              ))}
              <div className="border-t border-border">
                <button
                  onClick={() => { setUserOpen(false); onNavigate('/'); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                >
                  <LogOut size={15} />
                  Chiqish
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
