import type { ProgramProgress, ScheduledWorkoutDay } from '../types';
import { TRAINING_PRINCIPLES } from '../data';
import {
  Dumbbell,
  Flame,
  Calendar,
  TrendingUp,
  Trophy,
  Heart,
  Scale,
  ChevronRight,
} from 'lucide-react';

interface DashboardOverviewProps {
  progress: ProgramProgress;
  schedule: ScheduledWorkoutDay[];
  selectedDay: number;
  onSelectDay: (day: number) => void;
  onUserWeightChange: (weight: number) => void;
}

export default function DashboardOverview({
  progress,
  schedule,
  selectedDay,
  onSelectDay,
  onUserWeightChange,
}: DashboardOverviewProps) {
  const totalDays = 90;
  const completedLogs = Object.values(progress.logs).filter((log) => log.completed);
  const completedCount = completedLogs.length;
  const percentCompleted = Math.round((completedCount / totalDays) * 100);

  const completedCardio = completedLogs.filter((log) => {
    const sDay = schedule.find((s) => s.dayNumber === log.dayNumber);
    return sDay?.focus === 'Cardio' || (log.cardioMinutes && log.cardioMinutes > 0);
  }).length;

  // Streak calculation (continuous completed days up to currentDay)
  let streak = 0;
  const todayNum = progress.currentDay;
  for (let i = todayNum; i >= 1; i--) {
    if (progress.logs[i]?.completed) {
      streak++;
    } else if (i !== todayNum) {
      break;
    }
  }

  // Group schedule into weeks
  const weeks: Record<number, ScheduledWorkoutDay[]> = {};
  schedule.forEach((day) => {
    if (!weeks[day.weekNumber]) {
      weeks[day.weekNumber] = [];
    }
    weeks[day.weekNumber].push(day);
  });

  const getDayStatusColor = (dayNum: number) => {
    const log = progress.logs[dayNum];
    const isSelected = dayNum === selectedDay;

    if (log?.completed) {
      return isSelected
        ? 'bg-blue-600 text-white ring-2 ring-zinc-900 border border-blue-400 shadow-lg shadow-blue-500/25 scale-[1.02]'
        : 'bg-emerald-600 text-white hover:bg-emerald-700';
    }

    const sched = schedule.find((s) => s.dayNumber === dayNum);
    if (sched?.focus === 'Cardio') {
      return isSelected
        ? 'bg-blue-600 text-white ring-2 ring-zinc-900 border border-blue-400 shadow-lg shadow-blue-500/25 scale-[1.02]'
        : 'bg-blue-950/40 border border-blue-900/60 text-blue-400 hover:bg-blue-900/30';
    }

    return isSelected
      ? 'bg-blue-600 text-white ring-2 ring-zinc-900 border border-blue-400 shadow-lg shadow-blue-500/25 scale-[1.02]'
      : 'bg-zinc-800/60 border border-zinc-800/80 text-zinc-300 hover:bg-zinc-800';
  };

  return (
    <div className="space-y-5" id="dashboard-overview">
      {/* Today's session CTA */}
      {(() => {
        const today = schedule.find((s) => s.dayNumber === progress.currentDay) || schedule[0];
        const todayDone = progress.logs[progress.currentDay]?.completed;
        return (
          <button
            onClick={() => onSelectDay(progress.currentDay)}
            className="w-full text-left bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl p-5 relative overflow-hidden active:scale-[0.99] transition group"
          >
            <div className="absolute -right-6 -top-6 opacity-20 pointer-events-none">
              <Dumbbell className="w-32 h-32 text-white" />
            </div>
            <div className="relative">
              <span className="text-[10px] font-black uppercase tracking-widest text-blue-100/90 font-mono">
                {todayDone ? 'Today · Completed' : "Today's Session"}
              </span>
              <div className="flex items-end justify-between gap-3 mt-1">
                <div className="min-w-0">
                  <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-tight truncate">
                    {today.focusDetail}
                  </h2>
                  <p className="text-xs text-blue-100/80 font-semibold mt-0.5">
                    Day {progress.currentDay} · {today.exercises.length} {today.focus === 'Cardio' ? 'cardio' : 'exercises'}
                  </p>
                </div>
                <span className="shrink-0 flex items-center gap-1 bg-white/15 hover:bg-white/25 text-white text-xs font-bold px-3.5 py-2 rounded-full backdrop-blur-sm transition">
                  {todayDone ? 'Review' : 'Start'}
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </button>
        );
      })()}

      {/* Prime Stats Cards - Bento Style */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Progress Circle card */}
        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-3xl flex items-center gap-3">
          <div className="relative flex items-center justify-center w-14 h-14 rounded-full bg-zinc-950 shrink-0">
            <svg className="absolute w-full h-full transform -rotate-90" viewBox="0 0 56 56">
              <circle cx="28" cy="28" r="24" className="stroke-zinc-800" strokeWidth="4" fill="transparent" />
              <circle
                cx="28"
                cy="28"
                r="24"
                className="stroke-blue-500 transition-all duration-500"
                strokeWidth="4"
                strokeDasharray={2 * Math.PI * 24}
                strokeDashoffset={2 * Math.PI * 24 * (1 - Math.min(percentCompleted, 100) / 100)}
                fill="transparent"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-xs font-bold text-white font-mono">{percentCompleted}%</span>
          </div>
          <div className="min-w-0">
            <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Progress</h4>
            <p className="text-lg font-bold text-zinc-100 font-mono mt-0.5 leading-none">
              {completedCount}
              <span className="text-[11px] text-zinc-500 font-normal"> / {totalDays}</span>
            </p>
          </div>
        </div>

        {/* Streak card */}
        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-3xl flex items-center gap-3">
          <div className="p-2.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-2xl shrink-0">
            <Flame className="w-6 h-6 fill-blue-500 text-blue-500" />
          </div>
          <div className="min-w-0">
            <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Streak</h4>
            <p className="text-lg font-bold text-zinc-100 font-mono mt-0.5 leading-none">
              {streak} <span className="text-[11px] text-zinc-500 font-normal">{streak === 1 ? 'day' : 'days'}</span>
            </p>
          </div>
        </div>

        {/* Cardio Logs card */}
        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-3xl flex items-center gap-3">
          <div className="p-2.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-2xl shrink-0">
            <Heart className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Cardio</h4>
            <p className="text-lg font-bold text-zinc-100 font-mono mt-0.5 leading-none">
              {completedCardio} <span className="text-[11px] text-zinc-500 font-normal">done</span>
            </p>
          </div>
        </div>

        {/* User Body Weight Stat */}
        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-3xl flex items-center gap-3">
          <div className="p-2.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-2xl shrink-0">
            <Scale className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Weight</h4>
            <div className="flex items-baseline gap-1 mt-0.5">
              <input
                type="number"
                value={progress.userWeight || ''}
                onChange={(e) => onUserWeightChange(Number(e.target.value))}
                placeholder="180"
                className="w-12 text-lg font-bold text-white bg-transparent border-b border-dashed border-zinc-700 font-mono focus:outline-none focus:border-blue-500 leading-none"
              />
              <span className="text-[11px] text-zinc-500 font-bold font-mono">lbs</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive 90-Day Scheduler Grid */}
      <div className="bg-zinc-900 border border-zinc-800 p-4 sm:p-6 rounded-3xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-4">
          <div className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-blue-500" />
            <h3 className="text-base sm:text-lg font-bold text-white">Program Calendar</h3>
          </div>
          <div className="flex items-center flex-wrap gap-2 text-xs">
            <span className="flex items-center space-x-1">
              <span className="w-3 h-3 rounded-full bg-emerald-600 border border-emerald-700"></span>
              <span className="text-zinc-400 font-semibold text-[11px]">Completed</span>
            </span>
            <span className="flex items-center space-x-1">
              <span className="w-3 h-3 rounded-full bg-blue-950/80 border border-blue-800/40"></span>
              <span className="text-zinc-400 font-semibold text-[11px]">Cardio Day</span>
            </span>
            <span className="flex items-center space-x-1">
              <span className="w-3 h-3 rounded-full bg-zinc-800/50 border border-zinc-800"></span>
              <span className="text-zinc-400 font-semibold text-[11px]">Lift Day</span>
            </span>
            <span className="flex items-center space-x-1">
              <span className="w-3 h-3 rounded-full bg-blue-600 ring-2 ring-offset-1 ring-zinc-900"></span>
              <span className="text-zinc-400 font-semibold text-[11px]">Selected</span>
            </span>
          </div>
        </div>

        {/* Scrollable multi-week calendar list */}
        <div className="space-y-4 max-h-[460px] overflow-y-auto pr-2 custom-scrollbar">
          {Object.entries(weeks).map(([weekNum, days]) => {
            const numWeek = Number(weekNum);
            const completedInWeek = days.filter((d) => progress.logs[d.dayNumber]?.completed).length;

            return (
              <div key={weekNum} className="border border-zinc-800 rounded-2xl p-4 hover:border-zinc-700 transition">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold text-zinc-100 flex items-center space-x-1.5">
                    <span>Week {weekNum}</span>
                    <span className="text-xs bg-zinc-800 text-zinc-400 px-2.5 py-0.5 rounded-xl font-bold font-mono">
                      Cycle {Math.ceil(numWeek / 4)}
                    </span>
                  </h4>
                  <span className="text-xs font-bold text-zinc-500 font-mono">{completedInWeek} / {days.length} Completed</span>
                </div>

                <div className="grid grid-cols-7 gap-2">
                  {days.map((day) => (
                    <button
                      key={day.dayNumber}
                      onClick={() => onSelectDay(day.dayNumber)}
                      className={`flex flex-col items-center justify-center p-2 rounded-xl transition cursor-pointer text-center relative ${getDayStatusColor(
                        day.dayNumber
                      )}`}
                    >
                      <span className="text-[9px] uppercase font-bold tracking-wider opacity-60">Day</span>
                      <span className="text-base font-black font-mono leading-tight">{day.dayNumber}</span>
                      <span className="text-[8px] font-bold tracking-tight leading-none mt-1 truncate max-w-full opacity-90 uppercase block font-mono">
                        {day.focus}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Training principles */}
      <div className="bg-gradient-to-tr from-zinc-900 via-zinc-950 to-black p-5 sm:p-6 rounded-3xl text-white shadow-xl border border-zinc-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 transform translate-x-4 -translate-y-4 opacity-5 pointer-events-none">
          <Dumbbell className="w-64 h-64 text-white" />
        </div>

        <div className="flex items-center space-x-2 border-b border-zinc-800 pb-3 mb-4">
          <Trophy className="w-5 h-5 text-blue-500" />
          <h3 className="text-sm sm:text-base font-black uppercase tracking-widest text-white">Training Principles</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {TRAINING_PRINCIPLES.map((tip, idx) => (
            <div key={idx} className="bg-zinc-900/65 border border-zinc-800/80 rounded-2xl p-4 space-y-1.5">
              <h4 className="font-extrabold text-blue-400 text-sm flex items-center space-x-1.5">
                <span className="flex items-center justify-center w-5 h-5 rounded-lg bg-zinc-800 text-[10px] text-blue-400 border border-zinc-700/60 font-mono font-bold text-center">
                  {idx + 1}
                </span>
                <span>{tip.title}</span>
              </h4>
              <p className="text-xs text-zinc-400 leading-relaxed font-normal">{tip.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick summary footer row */}
      <div className="flex items-center justify-center gap-2 text-zinc-600 text-xs font-mono">
        <TrendingUp className="w-3.5 h-3.5 text-blue-500" />
        <span>Tap any day in the calendar to load it into the Workout Tracker.</span>
      </div>
    </div>
  );
}
