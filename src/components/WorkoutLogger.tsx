import { useState, useEffect } from 'react';
import type { ScheduledWorkoutDay, DailyLog, SetLog, ExerciseLog } from '../types';
import { getExercise } from '../data';
import {
  Check,
  CheckCircle2,
  RotateCcw,
  Flame,
  Heart,
  Minus,
  Plus,
  Clipboard,
  Info,
  Dumbbell,
  PlayCircle,
  ExternalLink,
} from 'lucide-react';

interface WorkoutLoggerProps {
  scheduledDay: ScheduledWorkoutDay;
  log: DailyLog | undefined;
  onSaveLog: (dayNum: number, logPayload: DailyLog) => void;
}

// Map high-contrast fitness images for rich exercise illustration
export function getExerciseImage(exerciseName: string): string {
  const name = exerciseName.toLowerCase();
  const hash = Array.from(name).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

  const cardioImages = [
    'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=1200&h=800&auto=format&fit=crop&q=90',
    'https://images.unsplash.com/photo-1532384748853-8f54a8f476e2?w=1200&h=800&auto=format&fit=crop&q=90',
    'https://images.unsplash.com/photo-1483721310020-03333e577078?w=1200&h=800&auto=format&fit=crop&q=90',
  ];
  const legsImages = [
    'https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=1200&h=800&auto=format&fit=crop&q=90',
    'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=1200&h=800&auto=format&fit=crop&q=90',
    'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1200&h=800&auto=format&fit=crop&q=90',
  ];
  const pushImages = [
    'https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?w=1200&h=800&auto=format&fit=crop&q=90',
    'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=1200&h=800&auto=format&fit=crop&q=90',
    'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1200&h=800&auto=format&fit=crop&q=90',
  ];
  const pullImages = [
    'https://images.unsplash.com/photo-1532384748853-8f54a8f476e2?w=1200&h=800&auto=format&fit=crop&q=90',
    'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=1200&h=800&auto=format&fit=crop&q=90',
    'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&h=800&auto=format&fit=crop&q=90',
  ];
  const absImages = [
    'https://images.unsplash.com/photo-1616803689943-5601631c7fec?w=1200&h=800&auto=format&fit=crop&q=90',
    'https://images.unsplash.com/photo-1554344058-9f17d59e4e95?w=1200&h=800&auto=format&fit=crop&q=90',
    'https://images.unsplash.com/photo-1434608519344-49d77a699e1d?w=1200&h=800&auto=format&fit=crop&q=90',
  ];

  if (name.includes('cardio') || name.includes('eliptical') || name.includes('trainer')) {
    return cardioImages[hash % cardioImages.length];
  }
  if (
    name.includes('squat') ||
    name.includes('leg press') ||
    name.includes('lunges') ||
    name.includes('calf') ||
    name.includes('extension') ||
    name.includes('leg curl')
  ) {
    return legsImages[hash % legsImages.length];
  }
  if (
    name.includes('bench') ||
    name.includes('press') ||
    name.includes('fly') ||
    name.includes('push down') ||
    name.includes('tricep') ||
    name.includes('dip') ||
    name.includes('butterfly') ||
    name.includes('military') ||
    name.includes('raises')
  ) {
    return pushImages[hash % pushImages.length];
  }
  if (
    name.includes('curl') ||
    name.includes('row') ||
    name.includes('pull up') ||
    name.includes('pulldown') ||
    name.includes('deadlift') ||
    name.includes('hyper-extension')
  ) {
    return pullImages[hash % pullImages.length];
  }
  if (
    name.includes('crunch') ||
    name.includes('raise') ||
    name.includes('abs') ||
    name.includes('leg raises') ||
    name.includes('abdominal')
  ) {
    return absImages[hash % absImages.length];
  }
  return pushImages[hash % pushImages.length];
}

export function getExerciseVideoLink(exerciseName: string): string {
  const query = encodeURIComponent(`${exerciseName} proper form tutorial`);
  return `https://www.youtube.com/results?search_query=${query}`;
}

export default function WorkoutLogger({ scheduledDay, log, onSaveLog }: WorkoutLoggerProps) {
  const [exercisesList, setExercisesList] = useState<ExerciseLog[]>([]);
  const [cardioMinutes, setCardioMinutes] = useState<number>(30);
  const [notes, setNotes] = useState<string>('');
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const isCardioDay = scheduledDay.focus === 'Cardio';

  const createTemplateExercise = (sched: ScheduledWorkoutDay, exName: string): ExerciseLog => {
    const name = exName.toLowerCase();
    const isCardio =
      sched.focus === 'Cardio' || name.includes('cardio') || name.includes('eliptical') || name.includes('trainer');

    const initialSets: SetLog[] = isCardio
      ? [{ id: '1', type: 'working', weight: 0, reps: 30, completed: false }]
      : [
          { id: '1', type: 'warmup', weight: 45, reps: 12, completed: false },
          { id: '2', type: 'working', weight: 100, reps: 10, completed: false },
          { id: '3', type: 'working', weight: 100, reps: 8, completed: false },
        ];

    return { exerciseName: exName, sets: initialSets };
  };

  const buildTemplate = (sched: ScheduledWorkoutDay): ExerciseLog[] =>
    sched.exercises.map((exName) => createTemplateExercise(sched, exName));

  const reconcileLogWithSchedule = (sched: ScheduledWorkoutDay, savedExercises: ExerciseLog[] = []): ExerciseLog[] => {
    const byName = new Map(savedExercises.map((ex) => [ex.exerciseName.toLowerCase().trim(), ex]));
    return sched.exercises.map((exName) => {
      const saved = byName.get(exName.toLowerCase().trim());
      return saved ? saved : createTemplateExercise(sched, exName);
    });
  };

  useEffect(() => {
    if (log) {
      setExercisesList(reconcileLogWithSchedule(scheduledDay, log.exercises));
      setCardioMinutes(log.cardioMinutes || 30);
      setNotes(log.notes || '');
      setIsCompleted(log.completed || false);
    } else {
      setExercisesList(buildTemplate(scheduledDay));
      setCardioMinutes(30);
      setNotes('');
      setIsCompleted(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scheduledDay, log]);

  const handleSaveWorkout = () => {
    const payload: DailyLog = {
      dayNumber: scheduledDay.dayNumber,
      date: log?.date || new Date().toISOString().split('T')[0],
      completed: true,
      cardioMinutes: isCardioDay ? cardioMinutes : 0,
      notes,
      exercises: exercisesList,
    };
    onSaveLog(scheduledDay.dayNumber, payload);
    setIsCompleted(true);
  };

  const handleResetWorkout = () => {
    if (confirm('Reset this session? All logged sets for this day will be cleared.')) {
      setExercisesList(buildTemplate(scheduledDay));
      setCardioMinutes(30);
      setNotes('');
      setIsCompleted(false);

      const payload: DailyLog = {
        dayNumber: scheduledDay.dayNumber,
        date: new Date().toISOString().split('T')[0],
        completed: false,
        exercises: [],
      };
      onSaveLog(scheduledDay.dayNumber, payload);
    }
  };

  const isExerciseDone = (exLog: ExerciseLog) => {
    if (!exLog?.sets?.length) return false;
    return exLog.sets.every((s) => s.completed);
  };

  // Toggle a single set's completion
  const toggleSet = (exIndex: number, setId: string) => {
    setExercisesList((prev) => {
      const updated = [...prev];
      const ex = updated[exIndex];
      if (!ex) return prev;
      updated[exIndex] = {
        ...ex,
        sets: ex.sets.map((s) => (s.id === setId ? { ...s, completed: !s.completed } : s)),
      };
      return updated;
    });
  };

  // Toggle all sets for an exercise on/off
  const toggleExercise = (exIndex: number) => {
    setExercisesList((prev) => {
      const updated = [...prev];
      const ex = updated[exIndex];
      if (!ex) return prev;
      const makeDone = !isExerciseDone(ex);
      updated[exIndex] = {
        ...ex,
        sets: ex.sets.map((s) => ({ ...s, completed: makeDone })),
      };
      return updated;
    });
  };

  const getWorkingWeight = (exLog: ExerciseLog) => {
    const workingSet = exLog.sets.find((s) => s.type === 'working');
    return workingSet ? workingSet.weight : exLog.sets[0]?.weight ?? 0;
  };

  const getWorkingReps = (exLog: ExerciseLog) => {
    const workingSet = exLog.sets.find((s) => s.type === 'working');
    return workingSet ? workingSet.reps : exLog.sets[0]?.reps ?? 10;
  };

  const updateWeight = (exIndex: number, newWeight: number) => {
    const adjusted = Math.max(0, newWeight);
    setExercisesList((prev) => {
      const updated = [...prev];
      const ex = updated[exIndex];
      if (!ex) return prev;
      updated[exIndex] = {
        ...ex,
        sets: ex.sets.map((s) =>
          s.type === 'warmup' ? { ...s, weight: Math.round(adjusted * 0.5) } : { ...s, weight: adjusted }
        ),
      };
      return updated;
    });
  };

  const updateReps = (exIndex: number, newReps: number) => {
    const adjusted = Math.max(1, newReps);
    setExercisesList((prev) => {
      const updated = [...prev];
      const ex = updated[exIndex];
      if (!ex) return prev;
      updated[exIndex] = {
        ...ex,
        sets: ex.sets.map((s) => (s.type === 'warmup' ? { ...s, reps: 12 } : { ...s, reps: adjusted })),
      };
      return updated;
    });
  };

  // Live session stats
  let totalVolume = 0;
  let totalSetsDone = 0;
  exercisesList.forEach((ex) => {
    ex.sets.forEach((set) => {
      if (set.completed) {
        totalSetsDone++;
        if (set.type === 'working') totalVolume += set.weight * set.reps;
      }
    });
  });

  const doneCount = exercisesList.filter(isExerciseDone).length;
  const totalExercises = exercisesList.length;
  const progressPct = totalExercises ? Math.round((doneCount / totalExercises) * 100) : 0;

  return (
    <div className="space-y-4" id="workout-logger">
      {/* Session summary */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-4 sm:p-5 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="text-[10px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider font-mono">
              Day {scheduledDay.dayNumber} · Week {scheduledDay.weekNumber}
            </span>
            <h2 className="text-lg sm:text-2xl font-black text-white mt-2 tracking-tight leading-tight">
              {scheduledDay.focusDetail}
            </h2>
            <p className="text-zinc-500 text-xs mt-0.5 font-medium uppercase tracking-wide">
              {scheduledDay.focus} Focus
            </p>
          </div>
          <div className="shrink-0 text-right">
            <span className="block text-[9px] text-zinc-500 uppercase font-black tracking-widest">
              {isCardioDay ? 'Duration' : 'Volume'}
            </span>
            <span className="text-base sm:text-lg font-black text-blue-400 font-mono leading-none mt-1 block">
              {isCardioDay ? `${cardioMinutes}m` : `${totalVolume.toLocaleString()}`}
            </span>
            {!isCardioDay && <span className="text-[9px] text-zinc-600 font-mono">lbs lifted</span>}
          </div>
        </div>

        {/* Progress bar */}
        {!isCardioDay && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-zinc-500 font-bold uppercase tracking-wider">
                {doneCount} / {totalExercises} exercises
              </span>
              <span className="flex items-center gap-1 text-emerald-400 font-bold">
                {totalSetsDone > 0 && <Flame className="w-3.5 h-3.5" />}
                {totalSetsDone} sets logged
              </span>
            </div>
            <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* CARDIO DAY */}
      {isCardioDay ? (
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 text-center space-y-4">
          <div className="w-16 h-16 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full flex items-center justify-center mx-auto">
            <Heart className="w-8 h-8 animate-pulse" />
          </div>
          <div className="max-w-md mx-auto space-y-1">
            <h3 className="text-lg font-black text-white">Fat-Burning Cardio</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Perform 20–30 minutes of aerobic exercise. The elliptical or a fast walk preserves hard-earned
              muscle while driving fat loss.
            </p>
          </div>

          <div className="inline-flex items-center gap-3 bg-zinc-950 px-5 py-3 rounded-2xl border border-zinc-800">
            <button
              type="button"
              onClick={() => setCardioMinutes((m) => Math.max(1, m - 5))}
              className="w-10 h-10 rounded-full border border-zinc-800 bg-zinc-900 text-white hover:text-blue-400 hover:bg-zinc-800 flex items-center justify-center active:scale-90 transition"
            >
              <Minus className="w-4 h-4" />
            </button>
            <div className="w-20">
              <span className="text-2xl font-black text-blue-400 font-mono">{cardioMinutes}</span>
              <span className="text-[10px] block font-mono text-zinc-500 uppercase tracking-wider">minutes</span>
            </div>
            <button
              type="button"
              onClick={() => setCardioMinutes((m) => m + 5)}
              className="w-10 h-10 rounded-full border border-zinc-800 bg-zinc-900 text-white hover:text-blue-400 hover:bg-zinc-800 flex items-center justify-center active:scale-90 transition"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* EXERCISE LIST — every exercise for the day is shown */
        <div className="space-y-3">
          {exercisesList.map((exLog, index) => {
            const info = getExercise(exLog.exerciseName);
            const done = isExerciseDone(exLog);
            const weight = getWorkingWeight(exLog);
            const reps = getWorkingReps(exLog);

            return (
              <div
                key={`${exLog.exerciseName}-${index}`}
                className={`rounded-3xl border overflow-hidden transition-colors ${
                  done ? 'border-emerald-500/60 bg-emerald-950/10' : 'border-zinc-800 bg-zinc-900'
                }`}
              >
                {/* Card header */}
                <div className="flex items-center gap-3 p-3.5">
                  <div
                    className="w-14 h-14 rounded-2xl bg-cover bg-center shrink-0 border border-zinc-700 relative overflow-hidden"
                    style={{ backgroundImage: `url(${getExerciseImage(exLog.exerciseName)})` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-black/40" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-mono font-black text-zinc-500">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[9px] uppercase font-black tracking-widest text-blue-400/80 font-mono">
                        {info.category}
                      </span>
                    </div>
                    <h3 className="font-bold text-white text-sm leading-tight truncate">{exLog.exerciseName}</h3>
                    <p className="text-[11px] text-zinc-500 truncate">{info.targetMuscles.join(' · ')}</p>
                    <a
                      href={getExerciseVideoLink(exLog.exerciseName)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 mt-1 text-[10px] font-bold text-blue-400 hover:text-blue-300 transition"
                    >
                      <PlayCircle className="w-3.5 h-3.5" />
                      <span>Watch demo</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  {/* Big done toggle */}
                  <button
                    type="button"
                    onClick={() => toggleExercise(index)}
                    className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 border transition active:scale-90 ${
                      done
                        ? 'bg-emerald-500 border-emerald-400 text-white'
                        : 'bg-zinc-950 border-zinc-700 text-zinc-500 hover:border-emerald-500/50 hover:text-emerald-400'
                    }`}
                    aria-label={done ? 'Mark exercise incomplete' : 'Mark exercise complete'}
                  >
                    <Check className="w-5 h-5 stroke-[3]" />
                  </button>
                </div>

                {/* Instruction */}
                {info.instructions && (
                  <div className="px-3.5 pb-3 -mt-1">
                    <p className="text-[11px] text-zinc-500 leading-relaxed flex items-start gap-1.5">
                      <Info className="w-3.5 h-3.5 text-blue-400/70 shrink-0 mt-px" />
                      <span>{info.instructions}</span>
                    </p>
                  </div>
                )}

                {/* Weight + reps steppers */}
                <div className="grid grid-cols-2 gap-2 px-3.5 pb-3">
                  <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-2.5">
                    <span className="text-[9px] text-zinc-500 uppercase font-black tracking-widest font-mono flex items-center gap-1 mb-1.5">
                      <Dumbbell className="w-3 h-3" /> Weight
                    </span>
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => updateWeight(index, weight - 5)}
                        className="w-8 h-8 rounded-full border border-zinc-800 bg-zinc-900 text-white hover:text-blue-400 hover:bg-zinc-800 flex items-center justify-center active:scale-90 transition"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-black text-white font-mono text-base">
                        {weight}
                        <span className="text-[9px] text-zinc-500 ml-0.5">lb</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => updateWeight(index, weight + 5)}
                        className="w-8 h-8 rounded-full border border-zinc-800 bg-zinc-900 text-white hover:text-blue-400 hover:bg-zinc-800 flex items-center justify-center active:scale-90 transition"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-2.5">
                    <span className="text-[9px] text-zinc-500 uppercase font-black tracking-widest font-mono flex items-center gap-1 mb-1.5">
                      <Check className="w-3 h-3" /> Reps
                    </span>
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => updateReps(index, reps - 1)}
                        className="w-8 h-8 rounded-full border border-zinc-800 bg-zinc-900 text-white hover:text-blue-400 hover:bg-zinc-800 flex items-center justify-center active:scale-90 transition"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-black text-white font-mono text-base">{reps}</span>
                      <button
                        type="button"
                        onClick={() => updateReps(index, reps + 1)}
                        className="w-8 h-8 rounded-full border border-zinc-800 bg-zinc-900 text-white hover:text-blue-400 hover:bg-zinc-800 flex items-center justify-center active:scale-90 transition"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Set chips — tap to mark each set complete */}
                <div className="px-3.5 pb-3.5 flex flex-wrap gap-2">
                  {exLog.sets.map((set, sIdx) => {
                    const label =
                      set.type === 'warmup'
                        ? 'Warm-up'
                        : `Set ${exLog.sets.slice(0, sIdx).filter((s) => s.type === 'working').length + 1}`;
                    return (
                      <button
                        key={set.id}
                        type="button"
                        onClick={() => toggleSet(index, set.id)}
                        className={`flex items-center gap-1.5 pl-2 pr-3 py-1.5 rounded-full border text-[11px] font-bold font-mono transition active:scale-95 ${
                          set.completed
                            ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300'
                            : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-3.5 h-3.5 ${set.completed ? 'text-emerald-400' : 'text-zinc-600'}`}
                        />
                        <span className="text-zinc-500">{label}</span>
                        <span className={set.completed ? 'text-emerald-200' : 'text-zinc-300'}>
                          {set.weight > 0 ? `${set.weight}×${set.reps}` : `${set.reps}m`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Session Notes */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-4 space-y-2">
        <label className="text-[11px] font-bold text-zinc-400 uppercase flex items-center gap-1.5 font-mono tracking-widest">
          <Clipboard className="w-3.5 h-3.5 text-blue-500" />
          <span>Session Notes</span>
        </label>
        <textarea
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="How did it feel? Note your pump, form cues, or PRs…"
          className="w-full text-zinc-200 text-sm bg-zinc-950 border border-zinc-800 rounded-2xl p-3.5 focus:outline-none focus:border-blue-500 placeholder-zinc-600"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleResetWorkout}
          className="px-4 py-3.5 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-xs text-zinc-400 hover:text-zinc-200 font-bold rounded-2xl transition flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
          aria-label="Reset session"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        <button
          onClick={handleSaveWorkout}
          className={`flex-1 px-6 py-3.5 rounded-2xl font-black text-sm uppercase tracking-wide flex items-center justify-center gap-2 transition cursor-pointer active:scale-[0.99] ${
            isCompleted
              ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
              : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20'
          }`}
        >
          <CheckCircle2 className="w-5 h-5" />
          <span>{isCompleted ? 'Workout Saved' : 'Complete Workout'}</span>
        </button>
      </div>
    </div>
  );
}
