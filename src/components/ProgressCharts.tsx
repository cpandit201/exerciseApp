import { useState } from 'react';
import type { ProgramProgress, ScheduledWorkoutDay } from '../types';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
} from 'recharts';
import { TrendingUp, Activity, PieChart } from 'lucide-react';

interface ProgressChartsProps {
  progress: ProgramProgress;
  schedule: ScheduledWorkoutDay[];
}

export default function ProgressCharts({ progress, schedule }: ProgressChartsProps) {
  const [selectedLift, setSelectedLift] = useState<string>('Barbell Incline Bench Press');

  // Filter completed logs and sort by day number
  const completedSessions = Object.values(progress.logs)
    .filter((log) => log.completed)
    .sort((a, b) => a.dayNumber - b.dayNumber);

  // 1. Data for Lift Max History Chart
  const liftDataPoints = completedSessions
    .map((session) => {
      const exerciseLog = session.exercises.find((ex) => ex.exerciseName === selectedLift);
      if (!exerciseLog) return null;

      const workingSets = exerciseLog.sets.filter((s) => s.completed && s.type === 'working');
      if (!workingSets.length) return null;

      const maxWeight = Math.max(...workingSets.map((s) => s.weight));
      return {
        day: `Day ${session.dayNumber}`,
        weight: maxWeight,
        reps: workingSets.find((s) => s.weight === maxWeight)?.reps || 10,
      };
    })
    .filter((pt): pt is { day: string; weight: number; reps: number } => pt !== null);

  // 2. Data for Workout Volume History Chart
  const volumeDataPoints = completedSessions.map((session) => {
    let sessionVolume = 0;
    session.exercises.forEach((ex) => {
      ex.sets.forEach((set) => {
        if (set.completed && set.type === 'working') {
          sessionVolume += set.weight * set.reps;
        }
      });
    });

    const sDay = schedule.find((s) => s.dayNumber === session.dayNumber);
    return {
      day: `Day ${session.dayNumber}`,
      volume: sessionVolume,
      focus: sDay ? sDay.focus : 'Workout',
    };
  });

  // 3. Muscle Split Distribution
  const splitCount: Record<string, number> = { Push: 0, Pull: 0, Legs: 0, Cardio: 0 };
  completedSessions.forEach((session) => {
    const sDay = schedule.find((s) => s.dayNumber === session.dayNumber);
    if (sDay) {
      splitCount[sDay.focus] = (splitCount[sDay.focus] || 0) + 1;
    }
  });

  const splitDataPoints = Object.entries(splitCount).map(([name, value]) => ({
    name,
    value,
    color:
      name === 'Push'
        ? '#3b82f6'
        : name === 'Pull'
          ? '#60a5fa'
          : name === 'Legs'
            ? '#1d4ed8'
            : '#06b6d4',
  }));

  // Compounded Lifts library to track
  const trackingLifts = [
    'Barbell Incline Bench Press',
    'Barbell Squat',
    'Bent Over Dumbell Row',
    'Barbell Deadlift',
    'Leg Press',
  ];

  return (
    <div className="space-y-6" id="progress-charts">
      {/* Lift Progression Card */}
      <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-blue-500" />
            <h3 className="text-lg font-bold text-white uppercase italic">Lift Strength Progress</h3>
          </div>

          {/* Select dropdown */}
          <div className="flex items-center space-x-2">
            <span className="text-xs text-zinc-500 font-bold uppercase">Exercise:</span>
            <select
              value={selectedLift}
              onChange={(e) => setSelectedLift(e.target.value)}
              className="text-xs bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-1.5 font-bold text-zinc-300 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              {trackingLifts.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {liftDataPoints.length === 0 ? (
          <div className="py-12 text-center text-zinc-500 font-medium border border-dashed border-zinc-800 rounded-2xl">
            No completed working sets tracked for{' '}
            <span className="font-bold text-zinc-400">{selectedLift}</span> yet.
            <br />
            <span className="text-xs font-normal">
              Check some exercises as done on training days to populate your chart!
            </span>
          </div>
        ) : (
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={liftDataPoints} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="day" stroke="#71717a" fontSize={11} />
                <YAxis stroke="#71717a" fontSize={11} unit=" lb" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#09090b',
                    borderRadius: '16px',
                    border: '1px solid #27272a',
                    color: '#fff',
                  }}
                  labelStyle={{ fontWeight: 'bold', color: '#cbd5e1' }}
                />
                <Legend />
                <Line
                  name="Max Heavy Weight (lbs)"
                  type="monotone"
                  dataKey="weight"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  activeDot={{ r: 8 }}
                  dot={{ r: 4, strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Two-Column Chart Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Work Volume History */}
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl space-y-4">
          <div className="flex items-center space-x-2 border-b border-zinc-800/80 pb-3">
            <Activity className="w-5 h-5 text-blue-500" />
            <h3 className="text-base font-bold text-white uppercase italic">Training Weight Volume</h3>
          </div>

          {volumeDataPoints.length === 0 ? (
            <div className="py-12 text-center text-zinc-500 font-medium">
              No logged training volume detected.
              <br />
              <span className="text-xs font-normal">
                Complete and save workouts to record volume output!
              </span>
            </div>
          ) : (
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={volumeDataPoints} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                  <XAxis dataKey="day" stroke="#71717a" fontSize={10} />
                  <YAxis stroke="#71717a" fontSize={10} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#09090b',
                      borderRadius: '16px',
                      border: '1px solid #27272a',
                      color: '#fff',
                    }}
                    formatter={(value) => [`${Number(value).toLocaleString()} lbs`, 'Total Volume']}
                  />
                  <Area
                    type="monotone"
                    dataKey="volume"
                    stroke="#2563eb"
                    fillOpacity={1}
                    fill="url(#colorVolume)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Workout Split Breakdown */}
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl space-y-4">
          <div className="flex items-center space-x-2 border-b border-zinc-800/80 pb-3">
            <PieChart className="w-5 h-5 text-blue-500" />
            <h3 className="text-base font-bold text-white uppercase italic">Routine Split Distribution</h3>
          </div>

          {completedSessions.length === 0 ? (
            <div className="py-12 text-center text-zinc-500 font-medium">No sessions parsed yet.</div>
          ) : (
            <div className="flex flex-col items-center justify-center h-56 space-y-4">
              <div className="h-40 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={splitDataPoints} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                    <XAxis dataKey="name" stroke="#71717a" fontSize={11} />
                    <YAxis stroke="#71717a" fontSize={11} allowDecimals={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#09090b',
                        borderRadius: '16px',
                        border: '1px solid #27272a',
                        color: '#fff',
                      }}
                    />
                    <Bar dataKey="value" name="Sessions Tracked" fill="#3b82f6" radius={[4, 4, 0, 0]}>
                      {splitDataPoints.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Legend with custom labels */}
              <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-bold text-zinc-400 font-mono">
                {splitDataPoints.map((item) => (
                  <span key={item.name} className="flex items-center space-x-1">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span>
                      {item.name}: {item.value}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
