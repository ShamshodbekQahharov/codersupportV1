import { useState, useEffect } from 'react'

// Layout
import { Sidebar } from './components/layout/Sidebar'
import { Topbar } from './components/layout/Topbar'

// Public pages
import { LandingPage } from './pages/LandingPage'
import { AuthPage } from './pages/AuthPage'

// Authenticated pages
import { StudentDashboard } from './pages/StudentDashboard'
import { MentorDashboard } from './pages/MentorDashboard'
import { AITutorPage } from './pages/AITutorPage'
import { MentorsPage } from './pages/MentorsPage'
import { CoursesPage } from './pages/CoursesPage'
import { JobsPage } from './pages/JobsPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { CourseDetailPage } from './pages/CourseDetailPage'
import { SettingsPage } from './pages/SettingsPage'

// ─── Placeholder stub for pages not yet built ─────────────────────────────────
function PlaceholderPage({
  title,
  emoji,
  onNavigate,
}: {
  title: string
  emoji: string
  onNavigate: (path: string) => void
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-6 text-center">
      <div className="text-6xl mb-4">{emoji}</div>
      <h2 className="text-2xl font-bold text-foreground mb-2">{title}</h2>
      <p className="text-sm text-muted-foreground mb-6 max-w-md">
        Bu sahifa tez orada ishga tushadi. Hozircha asosiy sahifalarga o'ting.
      </p>
      <button
        onClick={() => onNavigate('/dashboard')}
        className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:opacity-90 transition-all"
      >
        ← Dashboard
      </button>
    </div>
  )
}

// ─── Route helpers ─────────────────────────────────────────────────────────────
const PUBLIC_PATHS = ['/', '/login', '/register']

function isPublicPath(p: string): boolean {
  return PUBLIC_PATHS.includes(p)
}

// ─── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [path, setPath]                         = useState('/')
  const [isAuthenticated, setIsAuthenticated]   = useState(false)
  const [role, setRole]                         = useState<'student' | 'mentor' | 'employer'>('student')
  const [collapsed, setCollapsed]               = useState(false)
  const [mobileOpen, setMobileOpen]             = useState(false)
  const [darkMode, setDarkMode]                 = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('darkMode')
      if (saved !== null) return JSON.parse(saved)
    }
    return false
  })

  // ── Dark mode ──────────────────────────────────────────────────────────────
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
  }, [darkMode])

  // ── Role sync on path change ───────────────────────────────────────────────
  useEffect(() => {
    if (path === '/mentor/dashboard' || path.startsWith('/mentor/')) {
      setRole('mentor')
    } else if (path === '/dashboard') {
      setRole('student')
    }
  }, [path])

  // ── Navigation ────────────────────────────────────────────────────────────
  const navigate = (newPath: string) => {
    // Mark as authenticated when navigating to any dashboard
    if (newPath === '/dashboard' || newPath === '/mentor/dashboard') {
      setIsAuthenticated(true)
    }
    setPath(newPath)
    setMobileOpen(false)
    window.scrollTo(0, 0)
  }

  // ── Public pages (no shell) ───────────────────────────────────────────────
  if (isPublicPath(path)) {
    if (path === '/') return <LandingPage onNavigate={navigate} darkMode={darkMode} onToggleDark={() => setDarkMode(!darkMode)} />
    return <AuthPage onNavigate={navigate} darkMode={darkMode} onToggleDark={() => setDarkMode(!darkMode)} />
  }

  // ── Authenticated shell ───────────────────────────────────────────────────
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <Sidebar
        collapsed={collapsed}
        onCollapse={setCollapsed}
        currentPath={path}
        onNavigate={navigate}
        role={role}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      {/* Main column */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar
          sidebarOpen={mobileOpen}
          onToggleSidebar={() => setMobileOpen(!mobileOpen)}
          darkMode={darkMode}
          onToggleDark={() => setDarkMode(!darkMode)}
          onNavigate={navigate}
          currentPath={path}
        />

        <main className="flex-1 overflow-y-auto">
          <PageRouter path={path} navigate={navigate} />
        </main>
      </div>

      {/* Demo role switcher — fixed bottom-right */}
      <div className="fixed bottom-4 right-4 z-[400]">
        <div className="bg-card border border-border rounded-xl p-2 shadow-xl flex flex-col gap-1">
          <p className="text-[10px] text-muted-foreground text-center px-1 mb-1 font-medium uppercase tracking-wide">
            Demo
          </p>
          {[
            { label: '🎓 Student',    dest: '/dashboard'         },
            { label: '🧑‍🏫 Mentor',    dest: '/mentor/dashboard'  },
            { label: '🤖 AI Tutor',   dest: '/ai'                },
            { label: '📚 Kurslar',    dest: '/courses'           },
            { label: '💼 Ishlar',     dest: '/jobs'              },
          ].map(({ label, dest }) => (
            <button
              key={dest}
              onClick={() => navigate(dest)}
              className={[
                'px-3 py-1.5 rounded-lg text-xs font-medium transition-all text-left',
                path === dest
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-muted text-muted-foreground hover:text-foreground',
              ].join(' ')}
            >
              {label}
            </button>
          ))}
          <div className="border-t border-border mt-1 pt-1">
            <button
              onClick={() => { setIsAuthenticated(false); navigate('/') }}
              className="w-full px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all"
            >
              🏠 Landing
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Page router ───────────────────────────────────────────────────────────────
function PageRouter({
  path,
  navigate,
}: {
  path: string
  navigate: (p: string) => void
}) {
  // Course detail — '/courses/anything'
  if (path.startsWith('/courses/')) {
    const courseId = path.split('/')[2]
    return <CourseDetailPage courseId={courseId} onNavigate={navigate} />
  }

  switch (path) {
    // ── Core authenticated pages ──────────────────────────────────────────
    case '/dashboard':
      return <StudentDashboard onNavigate={navigate} />

    case '/mentor/dashboard':
      return <MentorDashboard onNavigate={navigate} />

    case '/ai':
      return <AITutorPage />

    case '/courses':
      return <CoursesPage onNavigate={navigate} />

    case '/mentors':
      return <MentorsPage onNavigate={navigate} />

    case '/jobs':
      return <JobsPage onNavigate={navigate} />

    case '/projects':
      return <ProjectsPage onNavigate={navigate} />

    case '/settings':
      return <SettingsPage />

    // ── Student sub-pages (stubs) ─────────────────────────────────────────
    case '/my-path':
      return <PlaceholderPage title="Ta'lim Yo'lim"       emoji="🗺️"  onNavigate={navigate} />
    case '/my-courses':
      return <PlaceholderPage title="Mening Kurslarim"    emoji="📚"  onNavigate={navigate} />
    case '/schedule':
      return <PlaceholderPage title="Dars Jadvali"        emoji="📅"  onNavigate={navigate} />
    case '/portfolio':
      return <PlaceholderPage title="Portfoliom"          emoji="💼"  onNavigate={navigate} />
    case '/certificates':
      return <PlaceholderPage title="Sertifikatlarim"     emoji="🎓"  onNavigate={navigate} />
    case '/achievements':
      return <PlaceholderPage title="Yutuqlarim"          emoji="🏆"  onNavigate={navigate} />
    case '/wallet':
      return <PlaceholderPage title="Hamyonim"            emoji="💳"  onNavigate={navigate} />
    case '/messages':
      return <PlaceholderPage title="Xabarlar"            emoji="💬"  onNavigate={navigate} />
    case '/profile':
      return <PlaceholderPage title="Profilim"            emoji="👤"  onNavigate={navigate} />
    case '/applications':
      return <PlaceholderPage title="Arizalarim"          emoji="📋"  onNavigate={navigate} />

    // ── Mentor sub-pages (stubs) ──────────────────────────────────────────
    case '/mentor/slots':
      return <PlaceholderPage title="Slot Boshqaruv"      emoji="📆"  onNavigate={navigate} />
    case '/mentor/earnings':
      return <PlaceholderPage title="Daromad"             emoji="💰"  onNavigate={navigate} />
    case '/mentor/analytics':
      return <PlaceholderPage title="Analytics"           emoji="📊"  onNavigate={navigate} />
    case '/mentor/students':
      return <PlaceholderPage title="O'quvchilarim"       emoji="👥"  onNavigate={navigate} />
    case '/mentor/studio':
      return <PlaceholderPage title="O'quv Studio"        emoji="🎬"  onNavigate={navigate} />
    case '/mentor/followers':
      return <PlaceholderPage title="Obunachilar"         emoji="⭐"  onNavigate={navigate} />

    // ── Fallback ──────────────────────────────────────────────────────────
    default:
      return <StudentDashboard onNavigate={navigate} />
  }
}
