import React, { useEffect, useState } from 'react';
import {
  BadgePercent,
  BookOpen,
  FileCheck2,
  GraduationCap,
  Home,
  Phone,
  Settings,
} from 'lucide-react';
import { ACADEMY_INFO, COURSES, type Course } from './data/academyData';
import { UI_COPY, type Language } from './data/i18n';
import { APPLY_DRAFT_STORAGE_KEY, ApplyScreen } from './components/ApplyScreen';
import { ChatbotWidget } from './components/ChatbotWidget';
import { CourseBottomSheet } from './components/CourseBottomSheet';
import { CoursesScreen } from './components/CoursesScreen';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FeesScreen } from './components/FeesScreen';
import { HomeScreen } from './components/HomeScreen';
import { SettingsScreen, type ThemeMode } from './components/SettingsScreen';

type TabId = 'home' | 'courses' | 'fees' | 'apply' | 'settings';

const SETTINGS_STORAGE_KEY = 'risingstar_settings_v1';

interface PersistedSettings {
  themeMode: ThemeMode;
  language: Language;
  classUpdates: boolean;
  isPro: boolean;
}

const DEFAULT_SETTINGS: PersistedSettings = {
  themeMode: 'auto',
  language: 'en',
  classUpdates: true,
  isPro: false,
};

function loadSettings(): PersistedSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<PersistedSettings>;
    return {
      themeMode:
        parsed.themeMode === 'light' || parsed.themeMode === 'dark' || parsed.themeMode === 'auto'
          ? parsed.themeMode
          : 'auto',
      language: parsed.language === 'ur' ? 'ur' : 'en',
      classUpdates: typeof parsed.classUpdates === 'boolean' ? parsed.classUpdates : true,
      isPro: typeof parsed.isPro === 'boolean' ? parsed.isPro : false,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export default function App() {
  const [settings, setSettings] = useState<PersistedSettings>(loadSettings);
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [preselectedCourseId, setPreselectedCourseId] = useState<string>(COURSES[0].id);
  const [applyResetSignal, setApplyResetSignal] = useState(0);

  // Persist settings to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage failures
    }
  }, [settings]);

  // Apply Dark / Light / Auto theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const syncTheme = () => {
      const shouldDark =
        settings.themeMode === 'dark' ||
        (settings.themeMode === 'auto' && media.matches);
      root.classList.toggle('dark', shouldDark);
    };

    syncTheme();
    media.addEventListener('change', syncTheme);
    return () => media.removeEventListener('change', syncTheme);
  }, [settings.themeMode]);

  // Apply English / Urdu RTL direction & lang attribute
  useEffect(() => {
    const root = document.documentElement;
    root.dir = settings.language === 'ur' ? 'rtl' : 'ltr';
    root.lang = settings.language;
  }, [settings.language]);

  const t = UI_COPY[settings.language];
  const isUrdu = settings.language === 'ur';

  const navItems: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: t.nav.home, icon: <Home className="w-5 h-5" aria-hidden="true" /> },
    {
      id: 'courses',
      label: t.nav.courses,
      icon: <BookOpen className="w-5 h-5" aria-hidden="true" />,
    },
    {
      id: 'fees',
      label: t.nav.fees,
      icon: <BadgePercent className="w-5 h-5" aria-hidden="true" />,
    },
    {
      id: 'apply',
      label: t.nav.apply,
      icon: <FileCheck2 className="w-5 h-5" aria-hidden="true" />,
    },
    {
      id: 'settings',
      label: t.nav.settings,
      icon: <Settings className="w-5 h-5" aria-hidden="true" />,
    },
  ];

  const handleNavigate = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApplyForCourse = (courseId: string) => {
    setPreselectedCourseId(courseId);
    setSelectedCourse(null);
    handleNavigate('apply');
  };

  const handleClearData = () => {
    try {
      localStorage.removeItem(SETTINGS_STORAGE_KEY);
      localStorage.removeItem(APPLY_DRAFT_STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
    setSettings(DEFAULT_SETTINGS);
    setPreselectedCourseId(COURSES[0].id);
    setApplyResetSignal((n) => n + 1);
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#F6F5FB] dark:bg-[#0C0D24] text-[#14163A] dark:text-slate-100 flex flex-col min-[900px]:flex-row">
        {/* Desktop Left Sidebar Nav (>= 900px) */}
        <aside
          aria-label="Main navigation"
          className="hidden min-[900px]:flex min-[900px]:flex-col min-[900px]:w-64 min-[900px]:shrink-0 min-[900px]:sticky min-[900px]:top-0 min-[900px]:h-screen bg-[#14163A] text-white p-5 justify-between border-e border-white/10"
        >
          <div className="space-y-8">
            <button
              type="button"
              onClick={() => handleNavigate('home')}
              className="w-full text-start flex items-center gap-3 rounded-xl p-1.5 hover:bg-white/5 transition"
            >
              <div className="w-10 h-10 rounded-xl bg-[#F5B700] text-[#14163A] flex items-center justify-center shrink-0">
                <GraduationCap className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <span className="block text-sm font-extrabold leading-tight truncate">
                  {isUrdu ? ACADEMY_INFO.nameUr : 'Rising Star'}
                </span>
                <span className="block text-[11px] text-[#F5B700] font-medium truncate">
                  {isUrdu ? 'کمپیوٹر اکیڈمی' : 'Computer Academy'}
                </span>
              </div>
            </button>

            <nav className="space-y-1.5">
              {navItems.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-3 transition whitespace-nowrap ${
                      active
                        ? 'bg-[#2B2F8F] text-white shadow-sm ring-1 ring-[#F5B700]/45'
                        : 'text-white/80 hover:bg-white/8 hover:text-white'
                    }`}
                  >
                    <span className={active ? 'text-[#F5B700]' : 'text-white/75'}>
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="rounded-2xl bg-white/8 p-4 space-y-2.5 border border-white/10">
            <p className="text-xs font-bold text-[#F5B700]">
              {isUrdu ? ACADEMY_INFO.admissionsStatusUr : ACADEMY_INFO.admissionsStatus}
            </p>
            <p className="text-xs text-white/80 leading-relaxed">
              {isUrdu ? ACADEMY_INFO.addressUr : ACADEMY_INFO.addressShort}
            </p>
            <a
              href={`tel:${ACADEMY_INFO.primaryPhone}`}
              className="min-h-[40px] w-full rounded-xl bg-[#F5B700] text-[#14163A] font-bold text-xs flex items-center justify-center gap-1.5 hover:brightness-95 transition tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span dir="ltr">{ACADEMY_INFO.primaryPhone}</span>
            </a>
          </div>
        </aside>

        {/* Mobile Compact Top Header (< 900px) */}
        <header className="min-[900px]:hidden sticky top-0 z-30 h-14 px-4 bg-[#14163A]/95 backdrop-blur-md text-white flex items-center justify-between gap-3 border-b border-white/10">
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-2.5 min-w-0 min-h-[44px]"
          >
            <div className="w-8 h-8 rounded-lg bg-[#F5B700] text-[#14163A] flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" aria-hidden="true" />
            </div>
            <span className="text-sm font-bold truncate">
              {isUrdu ? ACADEMY_INFO.nameUr : ACADEMY_INFO.name}
            </span>
          </button>

          <a
            href={`tel:${ACADEMY_INFO.primaryPhone}`}
            aria-label={`Call ${ACADEMY_INFO.primaryPhone}`}
            className="min-h-[40px] px-3 rounded-lg bg-[#F5B700] text-[#14163A] text-xs font-bold inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.sections.callNow}</span>
          </a>
        </header>

        {/* Main Content Container (max-w 1200px) */}
        <main className="flex-1 min-w-0 px-4 py-5 min-[900px]:px-8 min-[900px]:py-8 pb-24 min-[900px]:pb-10">
          <div className="max-w-[1200px] mx-auto">
            {activeTab === 'home' && (
              <HomeScreen
                language={settings.language}
                isPro={settings.isPro}
                onNavigate={handleNavigate}
                onSelectCourse={setSelectedCourse}
              />
            )}

            {activeTab === 'courses' && (
              <CoursesScreen
                language={settings.language}
                isPro={settings.isPro}
                onSelectCourse={setSelectedCourse}
              />
            )}

            {activeTab === 'fees' && (
              <FeesScreen
                language={settings.language}
                isPro={settings.isPro}
                onTogglePro={(next) => setSettings((s) => ({ ...s, isPro: next }))}
                onSelectCourse={setSelectedCourse}
              />
            )}

            {activeTab === 'apply' && (
              <ApplyScreen
                language={settings.language}
                isPro={settings.isPro}
                preselectedCourseId={preselectedCourseId}
                resetSignal={applyResetSignal}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsScreen
                themeMode={settings.themeMode}
                onChangeTheme={(mode) => setSettings((s) => ({ ...s, themeMode: mode }))}
                language={settings.language}
                onChangeLanguage={(lang) => setSettings((s) => ({ ...s, language: lang }))}
                classUpdates={settings.classUpdates}
                onToggleClassUpdates={(next) =>
                  setSettings((s) => ({ ...s, classUpdates: next }))
                }
                isPro={settings.isPro}
                onTogglePro={(next) => setSettings((s) => ({ ...s, isPro: next }))}
                onClearData={handleClearData}
              />
            )}
          </div>
        </main>

        {/* Mobile Fixed Bottom Tab Bar (< 900px) */}
        <nav
          aria-label="Mobile navigation"
          className="min-[900px]:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-[#16183A]/95 backdrop-blur-md border-t border-[#14163A]/10 dark:border-white/10 grid grid-cols-5 h-16"
        >
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition ${
                  active
                    ? 'text-[#2B2F8F] dark:text-[#F5B700]'
                    : 'text-[#14163A]/65 dark:text-slate-400'
                }`}
              >
                {item.icon}
                <span className="truncate max-w-[68px]">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Course Detail Bottom Sheet */}
        <CourseBottomSheet
          course={selectedCourse}
          isPro={settings.isPro}
          language={settings.language}
          onClose={() => setSelectedCourse(null)}
          onApplyCourse={handleApplyForCourse}
        />

        {/* Floating Gemini Admissions Advisor */}
        <ChatbotWidget
          language={settings.language}
          isPro={settings.isPro}
          onOpenApply={() => handleNavigate('apply')}
        />
      </div>
    </ErrorBoundary>
  );
}
