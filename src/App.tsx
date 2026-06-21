import { useState, useEffect } from 'react';
import { getScheduled90DaysProgram } from './data';
import type { ProgramProgress, DailyLog, ScheduledWorkoutDay } from './types';
import DashboardOverview from './components/DashboardOverview';
import WorkoutLogger from './components/WorkoutLogger';
import ProgressCharts from './components/ProgressCharts';
import CoachAssistant from './components/CoachAssistant';
import {
  Home,
  Dumbbell,
  TrendingUp,
  MessageSquare,
  Flame,
  Sparkles,
  RotateCcw,
  Sun,
  Moon,
} from 'lucide-react';

const LOCAL_STORAGE_KEY = 'forge_90day_fitness_v1';
const THEME_STORAGE_KEY = 'forge_theme_v1';

// Seed Initial Completed Logs so progress tracking is active out-of-the-box.
const initialSeedLogs: Record<number, DailyLog> = {
  1: {
    dayNumber: 1,
    date: '2026-06-18',
    completed: true,
    cardioMinutes: 0,
    notes: 'Completed the first day. Intense lats and bi contraction!',
    exercises: [
      {
        exerciseName: 'Bent Over Dumbell Row',
        sets: [
          { id: '1', type: 'warmup', weight: 35, reps: 12, completed: true },
          { id: '2', type: 'working', weight: 55, reps: 10, completed: true },
          { id: '3', type: 'working', weight: 60, reps: 8, completed: true },
        ],
      },
      {
        exerciseName: 'Pull Up',
        sets: [
          { id: '1', type: 'working', weight: 0, reps: 10, completed: true },
          { id: '2', type: 'working', weight: 0, reps: 8, completed: true },
        ],
      },
      {
        exerciseName: 'Wide Grip Standing barbell Curl',
        sets: [
          { id: '1', type: 'warmup', weight: 30, reps: 12, completed: true },
          { id: '2', type: 'working', weight: 50, reps: 10, completed: true },
        ],
      },
      {
        exerciseName: 'Alternating Dumbell Curl',
        sets: [
          { id: '1', type: 'working', weight: 20, reps: 12, completed: true },
          { id: '2', type: 'working', weight: 25, reps: 10, completed: true },
        ],
      },
      {
        exerciseName: 'Eliptical Trainer',
        sets: [{ id: '1', type: 'working', weight: 0, reps: 25, completed: true }],
      },
    ],
  },
  2: {
    dayNumber: 2,
    date: '2026-06-19',
    completed: true,
    cardioMinutes: 0,
    notes: 'Incline press felt heavy, got solid positive failure on second working set.',
    exercises: [
      {
        exerciseName: 'Barbell Incline Bench Press',
        sets: [
          { id: '1', type: 'warmup', weight: 45, reps: 12, completed: true },
          { id: '2', type: 'working', weight: 95, reps: 10, completed: true },
          { id: '3', type: 'working', weight: 115, reps: 8, completed: true },
        ],
      },
      {
        exerciseName: 'Incline Dumbell Fly',
        sets: [
          { id: '1', type: 'warmup', weight: 15, reps: 12, completed: true },
          { id: '2', type: 'working', weight: 25, reps: 10, completed: true },
        ],
      },
      {
        exerciseName: 'Dumbell Shoulder Press',
        sets: [
          { id: '1', type: 'working', weight: 30, reps: 10, completed: true },
          { id: '2', type: 'working', weight: 35, reps: 8, completed: true },
        ],
      },
    ],
  },
  3: {
    dayNumber: 3,
    date: '2026-06-20',
    completed: true,
    cardioMinutes: 25,
    notes: 'Steady-state elliptical. Fast walk interval conditioning.',
    exercises: [
      {
        exerciseName: 'Eliptical Trainer',
        sets: [{ id: '1', type: 'working', weight: 0, reps: 25, completed: true }],
      },
    ],
  },
  4: {
    dayNumber: 4,
    date: '2026-06-21',
    completed: true,
    cardioMinutes: 0,
    notes: 'Squats pump was legendary. Hamstrings stiff stretch was good.',
    exercises: [
      {
        exerciseName: 'Barbell Squat',
        sets: [
          { id: '1', type: 'warmup', weight: 95, reps: 12, completed: true },
          { id: '2', type: 'working', weight: 135, reps: 10, completed: true },
          { id: '3', type: 'working', weight: 155, reps: 8, completed: true },
        ],
      },
      {
        exerciseName: 'Dumbell Lunges',
        sets: [
          { id: '1', type: 'working', weight: 20, reps: 10, completed: true },
          { id: '2', type: 'working', weight: 25, reps: 8, completed: true },
        ],
      },
    ],
  },
};

type TabId = 'dashboard' | 'logger' | 'charts' | 'chat';

const TABS: { id: TabId; label: string; icon: typeof Home }[] = [
  { id: 'dashboard', label: 'Home', icon: Home },
  { id: 'logger', label: 'Workout', icon: Dumbbell },
  { id: 'charts', label: 'Stats', icon: TrendingUp },
  { id: 'chat', label: 'Coach', icon: MessageSquare },
];

export default function App() {
  const [schedule] = useState<ScheduledWorkoutDay[]>(() => getScheduled90DaysProgram());
  const [selectedDayNumber, setSelectedDayNumber] = useState<number>(5);
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (e) {
      console.warn('Could not load theme from local storage', e);
    }
    return 'dark';
  });

  const [progress, setProgress] = useState<ProgramProgress>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Could not load local storage progress', e);
    }
    return { logs: initialSeedLogs, currentDay: 5, userWeight: 178 };
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    const root = document.documentElement;
    root.classList.toggle('theme-light', theme === 'light');
  }, [theme]);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleSelectDay = (dayNum: number) => {
    setSelectedDayNumber(dayNum);
    setActiveTab('logger');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    triggerToast(`Loaded Day ${dayNum} into your workout`);
  };

  const handleSaveLog = (dayNum: number, logPayload: DailyLog) => {
    setProgress((prev) => {
      const updatedLogs = { ...prev.logs, [dayNum]: logPayload };
      let nextFocusDay = prev.currentDay;
      if (dayNum === prev.currentDay && logPayload.completed) {
        nextFocusDay = Math.min(90, dayNum + 1);
      }
      return { ...prev, logs: updatedLogs, currentDay: nextFocusDay };
    });
    triggerToast(`Saved workout for Day ${dayNum}`);
  };

  const handleUserWeightChange = (weight: number) => {
    setProgress((prev) => ({ ...prev, userWeight: weight }));
  };

  const handleResetAllData = () => {
    if (confirm('Reset all progress? This clears every logged workout.')) {
      setProgress({ logs: initialSeedLogs, currentDay: 5, userWeight: 178 });
      setSelectedDayNumber(5);
      setActiveTab('dashboard');
      triggerToast('Progress has been reset');
    }
  };

  const currentScheduledDay = schedule.find((s) => s.dayNumber === selectedDayNumber) || schedule[0];

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans flex flex-col antialiased">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-zinc-900 border border-zinc-800 text-white px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2 text-xs font-bold animate-slide-in max-w-[90vw]">
          <Sparkles className="w-4 h-4 text-blue-400 fill-blue-400 shrink-0" />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}

      {/* Compact header */}
      <header className="bg-zinc-950/85 border-b border-zinc-900 sticky top-0 z-40 backdrop-blur-md safe-top">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="bg-blue-600 text-white rounded-xl w-9 h-9 flex items-center justify-center shadow-md shadow-blue-500/20">
              <Flame className="w-5 h-5" />
            </div>
            <div className="leading-none">
              <h1 className="text-base font-black text-white tracking-tight">
                FORGE<span className="text-blue-500">.</span>
              </h1>
              <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest mt-0.5">
                90-Day Program
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono font-bold text-zinc-400 bg-zinc-900 border border-zinc-800 px-2.5 py-1.5 rounded-xl">
              Day <span className="text-blue-400">{progress.currentDay}</span>
              <span className="text-zinc-600">/90</span>
            </span>
            <button
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              className="w-9 h-9 flex items-center justify-center text-zinc-400 hover:text-blue-400 bg-zinc-900 hover:bg-zinc-800 rounded-xl border border-zinc-800 transition cursor-pointer"
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={handleResetAllData}
              className="w-9 h-9 flex items-center justify-center text-rose-400 hover:text-rose-300 bg-rose-950/20 hover:bg-rose-950/40 rounded-xl border border-rose-900/30 transition cursor-pointer"
              title="Reset progress"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 w-full max-w-2xl mx-auto px-4 py-5 pb-safe-nav">
        <div key={activeTab} className="animate-fade-up">
          {activeTab === 'dashboard' && (
            <DashboardOverview
              progress={progress}
              schedule={schedule}
              selectedDay={selectedDayNumber}
              onSelectDay={handleSelectDay}
              onUserWeightChange={handleUserWeightChange}
            />
          )}

          {activeTab === 'logger' && (
            <WorkoutLogger
              scheduledDay={currentScheduledDay}
              log={progress.logs[selectedDayNumber]}
              onSaveLog={handleSaveLog}
            />
          )}

          {activeTab === 'charts' && <ProgressCharts progress={progress} schedule={schedule} />}

          {activeTab === 'chat' && <CoachAssistant />}
        </div>
      </main>

      {/* Bottom navigation */}
      <nav className="fixed bottom-0 inset-x-0 z-40 bg-zinc-950/90 backdrop-blur-lg border-t border-zinc-900 safe-bottom">
        <div className="max-w-lg mx-auto grid grid-cols-4">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="relative flex flex-col items-center justify-center gap-1 py-2.5 cursor-pointer group"
                aria-label={tab.label}
              >
                {active && (
                  <span className="absolute top-0 w-10 h-0.5 rounded-full bg-blue-500" />
                )}
                <Icon
                  className={`w-5 h-5 transition ${
                    active ? 'text-blue-400' : 'text-zinc-500 group-hover:text-zinc-300'
                  }`}
                  strokeWidth={active ? 2.5 : 2}
                />
                <span
                  className={`text-[10px] font-bold tracking-wide transition ${
                    active ? 'text-blue-400' : 'text-zinc-500 group-hover:text-zinc-300'
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
