import { useState, useEffect } from 'react';
import { getScheduled90DaysProgram } from './data';
import type { ProgramProgress, DailyLog, ScheduledWorkoutDay } from './types';
import DashboardOverview from './components/DashboardOverview';
import WorkoutLogger from './components/WorkoutLogger';
import ProgressCharts from './components/ProgressCharts';
import CoachAssistant from './components/CoachAssistant';
import {
  Trophy,
  Calendar,
  Dumbbell,
  TrendingUp,
  MessageSquare,
  Activity,
  Sparkles,
  RefreshCw,
  Download,
} from 'lucide-react';

const LOCAL_STORAGE_KEY = 'labrada_90day_fitness_v1';

// Seed Initial Completed Logs to directly show automatic progress tracking out-of-the-box!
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
    notes: 'Aerobic cardio ellipical exercise. Fast walk interval conditioning.',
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

export default function App() {
  const [schedule] = useState<ScheduledWorkoutDay[]>(() => getScheduled90DaysProgram());
  const [selectedDayNumber, setSelectedDayNumber] = useState<number>(5); // Default to today/next focus Day 5
  const [activeTab, setActiveTab] = useState<'dashboard' | 'logger' | 'charts' | 'chat'>('dashboard');

  // App-level state
  const [progress, setProgress] = useState<ProgramProgress>(() => {
    // Attempt local storage parse
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Could not load local storage progress', e);
    }

    // Default fallback - populated with Day 1-4 seed logs for instantly active charts and metrics!
    return {
      logs: initialSeedLogs,
      currentDay: 5,
      userWeight: 178,
    };
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Auto-sync state to local storage when changed
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  // Show dynamic banner hints to users
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Handle selecting a day from the dashboard bento calendar
  const handleSelectDay = (dayNum: number) => {
    setSelectedDayNumber(dayNum);
    setActiveTab('logger'); // Shift view to the logger immediately
    triggerToast(`Loaded Day ${dayNum} plan into the Workout Tracker!`);
  };

  // Handle saving exercise log payload
  const handleSaveLog = (dayNum: number, logPayload: DailyLog) => {
    setProgress((prev) => {
      const updatedLogs = { ...prev.logs, [dayNum]: logPayload };

      // Auto advance currentDay if completing the current focus day
      let nextFocusDay = prev.currentDay;
      if (dayNum === prev.currentDay && logPayload.completed) {
        nextFocusDay = Math.min(90, dayNum + 1);
      }

      return {
        ...prev,
        logs: updatedLogs,
        currentDay: nextFocusDay,
      };
    });

    triggerToast(`Saved workout data for Day ${dayNum}!`);
  };

  // Handle weight stats updates
  const handleUserWeightChange = (weight: number) => {
    setProgress((prev) => ({
      ...prev,
      userWeight: weight,
    }));
  };

  // Clear data functionality
  const handleResetAllData = () => {
    if (
      confirm(
        'Are you sure you want to completely reset your progress? This deletes all custom workout sets logs.',
      )
    ) {
      const freshProgress: ProgramProgress = {
        logs: initialSeedLogs, // restart with seed logs to prevent complete visual emptiness
        currentDay: 5,
        userWeight: 178,
      };
      setProgress(freshProgress);
      setSelectedDayNumber(5);
      setActiveTab('dashboard');
      triggerToast('Fitness stats and calendar have been reset successfully.');
    }
  };

  // Export as file
  const handleExportDataJson = () => {
    const dataStr =
      'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(progress, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', 'Lee_Labrada_90Day_Progress.json');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    triggerToast('JSON progress file downloaded successfully.');
  };

  // Quick lookup of current day scheduled details
  const currentScheduledDay = schedule.find((s) => s.dayNumber === selectedDayNumber) || schedule[0];

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans flex flex-col antialiased">
      {/* Toast Notification Bar */}
      {toastMessage && (
        <div className="fixed top-4 right-4 z-50 bg-zinc-900 border border-zinc-800 text-white px-5 py-3 rounded-2xl shadow-xl flex items-center space-x-2 text-xs font-bold animate-slide-in">
          <Sparkles className="w-4 h-4 text-blue-400 fill-blue-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Header Brand Row */}
      <header
        className="bg-zinc-950/80 border-b border-zinc-900 py-4 px-6 sticky top-0 z-40 backdrop-blur-md"
        id="main-header"
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 text-white rounded-2xl w-11 h-11 flex items-center justify-center shadow-md shadow-blue-500/20">
              <Dumbbell className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-black text-white uppercase tracking-tight">
                  Lean Body <span className="text-blue-500">PRO</span>
                </h1>
                <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[10px] font-black uppercase px-2 py-0.5 rounded-full">
                  90-Day Labrada
                </span>
              </div>
              <p className="text-xs text-zinc-500 font-medium uppercase tracking-widest mt-0.5">
                90-Day Labrada Protocol
              </p>
            </div>
          </div>

          {/* Quick Stats Banner / Dashboard selectors */}
          <div className="flex items-center flex-wrap gap-2 md:gap-4 font-bold text-xs text-zinc-400">
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4 text-blue-500" />
              <span>
                Schedules: <span className="text-blue-400 font-mono">Day {progress.currentDay} / 90</span>
              </span>
            </div>
            <span className="hidden md:inline bg-zinc-800 w-px h-4"></span>

            <button
              onClick={handleExportDataJson}
              className="flex items-center space-x-1.5 text-zinc-300 hover:text-blue-400 bg-zinc-900 hover:bg-zinc-800 px-3 py-1.5 rounded-xl border border-zinc-800 transition cursor-pointer font-bold"
              title="Download backup profile"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export logs</span>
            </button>

            <button
              onClick={handleResetAllData}
              className="flex items-center space-x-1.5 text-rose-400 hover:text-rose-300 bg-rose-950/20 hover:bg-rose-950/40 px-3 py-1.5 rounded-xl border border-rose-900/30 transition cursor-pointer font-bold"
              title="Clear all logs"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Clear Session</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Quick Banner */}
      <section className="bg-gradient-to-r from-zinc-950 via-zinc-900 to-black text-white py-8 px-6 border-b border-zinc-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="text-2xl md:text-3xl font-black tracking-tight leading-tight italic uppercase">
              Sculpt Your <span className="text-blue-500">Ultimate</span> Lean Body
            </h2>
            <p className="text-xs md:text-sm text-zinc-400 font-normal leading-relaxed">
              Track weights, complete warmups, and take working sets to absolute positive failure. With
              cardio scheduled on every other 3rd day, spare lean mass while driving fat-loss!
            </p>
          </div>

          {/* Active Training Day Card */}
          <div
            className="bg-zinc-900/80 backdrop-blur-sm border border-zinc-800 p-4 rounded-3xl flex items-center space-x-4 shrink-0 hover:bg-zinc-800 hover:border-blue-500/30 transition cursor-pointer"
            onClick={() => handleSelectDay(progress.currentDay)}
          >
            <div className="bg-blue-600 text-white rounded-2xl p-3 flex flex-col items-center justify-center font-bold w-12 h-12 shrink-0">
              <span className="text-[9px] uppercase tracking-wider leading-none">Day</span>
              <span className="text-lg leading-tight font-mono">{progress.currentDay}</span>
            </div>
            <div>
              <span className="text-[10px] text-blue-400 font-bold uppercase tracking-wider block">
                Recommended Session
              </span>
              <h4 className="font-bold text-sm text-white">
                {schedule.find((s) => s.dayNumber === progress.currentDay)?.focusDetail || 'Cardio'}
              </h4>
              <p className="text-xs text-zinc-500 mt-0.5">Click to log sets</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Navigation Layout */}
      <nav className="bg-zinc-950 border-b border-zinc-900 sticky top-[77px] z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex space-x-6 overflow-x-auto select-none no-scrollbar">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`py-4 border-b-2 font-bold text-sm tracking-wide flex items-center space-x-2 transition cursor-pointer shrink-0 ${
                activeTab === 'dashboard'
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-zinc-500 hover:text-zinc-400'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>Program Calendar</span>
            </button>

            <button
              onClick={() => setActiveTab('logger')}
              className={`py-4 border-b-2 font-bold text-sm tracking-wide flex items-center space-x-2 transition cursor-pointer shrink-0 ${
                activeTab === 'logger'
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-zinc-500 hover:text-zinc-400'
              }`}
            >
              <Dumbbell className="w-4 h-4" />
              <span>Workout Tracker</span>
              <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[10px] px-2 py-0.5 rounded-full font-extrabold font-mono">
                Day {selectedDayNumber}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('charts')}
              className={`py-4 border-b-2 font-bold text-sm tracking-wide flex items-center space-x-2 transition cursor-pointer shrink-0 ${
                activeTab === 'charts'
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-zinc-500 hover:text-zinc-400'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>Progress Analytics</span>
            </button>

            <button
              onClick={() => setActiveTab('chat')}
              className={`py-4 border-b-2 font-bold text-sm tracking-wide flex items-center space-x-2 transition cursor-pointer shrink-0 ${
                activeTab === 'chat'
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-zinc-500 hover:text-zinc-400'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Virtual Trainer</span>
              <span className="bg-blue-500/10 text-blue-400 border border-blue-500/25 text-[9px] uppercase font-black px-1.5 py-0.5 rounded">
                AI
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Dashboard Layout Container */}
      <main className="max-w-7xl mx-auto p-4 md:p-6 flex-1 w-full relative">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Context View Area (Takes 3 columns on wide grids) */}
          <div className="lg:col-span-3 space-y-6">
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

          {/* Quick Sidebar - Program Stats Summary panel (Takes 1 column) */}
          <div className="space-y-6">
            {/* Active Training Status widget */}
            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl space-y-3.5 shadow-xl">
              <h3 className="font-extrabold text-sm text-white uppercase tracking-wider flex items-center space-x-2 border-b border-zinc-800 pb-2">
                <Activity className="w-4 h-4 text-blue-500" strokeWidth={2.5} />
                <span>Today's Target Profile</span>
              </h3>

              <div className="space-y-2">
                <div className="bg-zinc-800/40 px-3.5 py-2.5 rounded-xl border border-zinc-800">
                  <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">
                    Scheduled Target Focus
                  </span>
                  <p className="font-extrabold text-zinc-200 text-sm mt-0.5 font-mono uppercase">
                    {currentScheduledDay.focusDetail}
                  </p>
                </div>

                <div className="bg-blue-500/10 px-3.5 py-2.5 rounded-xl border border-blue-500/20">
                  <span className="text-[10px] text-blue-400 uppercase font-black tracking-wider">
                    Exercises Count
                  </span>
                  <p className="font-black text-zinc-100 text-sm mt-0.5 font-mono">
                    {currentScheduledDay.exercises.length} lifts
                  </p>
                </div>
              </div>

              {/* Day focus list */}
              <div className="space-y-2.5 pt-2">
                <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider block">
                  Exercises to Perform:
                </span>
                <ul className="space-y-1.5 text-xs text-zinc-400">
                  {currentScheduledDay.exercises.map((ex, i) => (
                    <li
                      key={i}
                      className="flex items-center space-x-2 bg-zinc-800/40 border border-zinc-800 p-2 rounded-xl font-semibold text-zinc-300"
                    >
                      <span className="w-5 h-5 bg-zinc-800 text-zinc-400 rounded-full flex items-center justify-center text-[10px] font-bold font-mono">
                        {i + 1}
                      </span>
                      <span className="truncate">{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Program Motivation Block */}
            <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 transform translate-x-4 -translate-y-4 opacity-5 pointer-events-none">
                <Trophy className="w-48 h-48" />
              </div>
              <h3 className="font-black uppercase tracking-wider text-xs text-blue-500">Golden Wisdom</h3>
              <p className="text-sm italic font-medium text-zinc-300 mt-2 leading-relaxed">
                "There is no substitute for hard work. Train with passion, squeeze the target muscle group
                at peak contraction, and watch your body remodel itself day by day!"
              </p>
              <span className="block text-right text-xs font-black uppercase text-blue-400 mt-3">
                — Lee Labrada
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* High-quality footer */}
      <footer
        className="bg-zinc-950 border-t border-zinc-900 mt-12 py-8 px-6 text-center text-xs text-zinc-600 font-semibold"
        id="app-footer"
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p>© 2026 Lee Labrada 90-Day Lean Body Tracker. Crafted for physical excellence.</p>
          <div className="flex items-center justify-center space-x-4 font-bold">
            <span className="hover:text-blue-500 cursor-pointer">Terms</span>
            <span className="bg-zinc-800 w-px h-3"></span>
            <span className="hover:text-blue-500 cursor-pointer">Privacy Plan</span>
            <span className="bg-zinc-800 w-px h-3"></span>
            <span className="hover:text-blue-500 cursor-pointer">Coach Support</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
