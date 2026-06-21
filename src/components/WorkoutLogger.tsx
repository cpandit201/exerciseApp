import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import type { ScheduledWorkoutDay, DailyLog, SetLog, ExerciseLog } from '../types';
import { getExercise } from '../data';
import {
  Check,
  RotateCcw,
  Flame,
  Heart,
  ChevronLeft,
  ChevronRight,
  Weight,
  Clipboard,
  Info,
} from 'lucide-react';

interface WorkoutLoggerProps {
  scheduledDay: ScheduledWorkoutDay;
  log: DailyLog | undefined;
  onSaveLog: (dayNum: number, logPayload: DailyLog) => void;
}

// Map high-contrast fitness images for rich exercise illustration
export function getExerciseImage(exerciseName: string): string {
  const name = exerciseName.toLowerCase();

  if (name.includes('cardio') || name.includes('eliptical') || name.includes('trainer')) {
    return 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=600&auto=format&fit=crop&q=80';
  }
  if (
    name.includes('squat') ||
    name.includes('leg press') ||
    name.includes('lunges') ||
    name.includes('calf') ||
    name.includes('extension') ||
    name.includes('leg curl')
  ) {
    return 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&auto=format&fit=crop&q=80';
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
    return 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&auto=format&fit=crop&q=80';
  }
  if (
    name.includes('curl') ||
    name.includes('row') ||
    name.includes('pull up') ||
    name.includes('pulldown') ||
    name.includes('deadlift') ||
    name.includes('hyper-extension')
  ) {
    return 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&auto=format&fit=crop&q=80';
  }
  if (
    name.includes('crunch') ||
    name.includes('raise') ||
    name.includes('abs') ||
    name.includes('leg raises') ||
    name.includes('abdominal')
  ) {
    return 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&auto=format&fit=crop&q=80';
  }
  return 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&auto=format&fit=crop&q=80';
}

export default function WorkoutLogger({ scheduledDay, log, onSaveLog }: WorkoutLoggerProps) {
  const [exercisesList, setExercisesList] = useState<ExerciseLog[]>([]);
  const [cardioMinutes, setCardioMinutes] = useState<number>(30);
  const [notes, setNotes] = useState<string>('');
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null);

  const buildTemplate = (sched: ScheduledWorkoutDay): ExerciseLog[] =>
    sched.exercises.map((exName) => {
      const isCardio = sched.focus === 'Cardio' || exName.toLowerCase().includes('cardio');
      const initialSets: SetLog[] = isCardio
        ? [{ id: '1', type: 'working', weight: 0, reps: 30, completed: false }]
        : [
            { id: '1', type: 'warmup', weight: 45, reps: 12, completed: false },
            { id: '2', type: 'working', weight: 100, reps: 10, completed: false },
            { id: '3', type: 'working', weight: 100, reps: 8, completed: false },
          ];
      return { exerciseName: exName, sets: initialSets };
    });

  useEffect(() => {
    if (log) {
      setExercisesList(log.exercises?.length ? log.exercises : buildTemplate(scheduledDay));
      setCardioMinutes(log.cardioMinutes || 30);
      setNotes(log.notes || '');
      setIsCompleted(log.completed || false);
      setActiveIdx(0);
    } else {
      setExercisesList(buildTemplate(scheduledDay));
      setCardioMinutes(30);
      setNotes('');
      setIsCompleted(false);
      setActiveIdx(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scheduledDay, log]);

  const handleSaveWorkout = () => {
    const payload: DailyLog = {
      dayNumber: scheduledDay.dayNumber,
      date: log?.date || new Date().toISOString().split('T')[0],
      completed: true,
      cardioMinutes: scheduledDay.focus === 'Cardio' ? cardioMinutes : 0,
      notes,
      exercises: exercisesList,
    };
    onSaveLog(scheduledDay.dayNumber, payload);
    setIsCompleted(true);
  };

  const handleResetWorkout = () => {
    if (confirm('Are you sure you want to reset this session? All logs for today will be cleared.')) {
      setExercisesList(buildTemplate(scheduledDay));
      setCardioMinutes(30);
      setNotes('');
      setIsCompleted(false);
      setActiveIdx(0);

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

  const handleCompleteExercise = (index: number) => {
    const updated = [...exercisesList];
    if (!updated[index]) return;

    const makeCompleted = !isExerciseDone(updated[index]);
    updated[index] = {
      ...updated[index],
      sets: updated[index].sets.map((s) => ({ ...s, completed: makeCompleted })),
    };
    setExercisesList(updated);

    if (makeCompleted) {
      setSwipeDirection('right');
      setTimeout(() => {
        setSwipeDirection(null);
        if (index < updated.length - 1) {
          setActiveIdx(index + 1);
        }
      }, 350);
    }
  };

  const handleResetExercise = (index: number) => {
    const updated = [...exercisesList];
    if (!updated[index]) return;

    updated[index] = {
      ...updated[index],
      sets: updated[index].sets.map((s) => ({ ...s, completed: false })),
    };
    setExercisesList(updated);

    setSwipeDirection('left');
    setTimeout(() => setSwipeDirection(null), 300);
  };

  const getExerciseWeightValue = (exLog: ExerciseLog) => {
    if (!exLog?.sets?.length) return 80;
    const workingSet = exLog.sets.find((s) => s.type === 'working');
    return workingSet ? workingSet.weight : exLog.sets[0].weight;
  };

  const getExerciseRepsValue = (exLog: ExerciseLog) => {
    if (!exLog?.sets?.length) return 10;
    const workingSet = exLog.sets.find((s) => s.type === 'working');
    return workingSet ? workingSet.reps : exLog.sets[0].reps;
  };

  const updateExerciseWeight = (index: number, newWeight: number) => {
    const adjusted = Math.max(0, newWeight);
    const updated = [...exercisesList];
    if (!updated[index]) return;
    updated[index] = {
      ...updated[index],
      sets: updated[index].sets.map((s) =>
        s.type === 'warmup' ? { ...s, weight: Math.round(adjusted * 0.5) } : { ...s, weight: adjusted }
      ),
    };
    setExercisesList(updated);
  };

  const updateExerciseReps = (index: number, newReps: number) => {
    const adjusted = Math.max(1, newReps);
    const updated = [...exercisesList];
    if (!updated[index]) return;
    updated[index] = {
      ...updated[index],
      sets: updated[index].sets.map((s) =>
        s.type === 'warmup' ? { ...s, reps: 12 } : { ...s, reps: adjusted }
      ),
    };
    setExercisesList(updated);
  };

  // Live session stats
  let totalVolume = 0;
  let totalWorkingSets = 0;
  let totalWarmupSets = 0;
  exercisesList.forEach((ex) => {
    ex.sets.forEach((set) => {
      if (set.completed) {
        if (set.type === 'working') {
          totalVolume += set.weight * set.reps;
          totalWorkingSets++;
        } else {
          totalWarmupSets++;
        }
      }
    });
  });

  const activeExLog = exercisesList[activeIdx];
  const activeExInfo = activeExLog ? getExercise(activeExLog.exerciseName) : null;
  const isCurrentDone = activeExLog ? isExerciseDone(activeExLog) : false;

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-4 sm:p-6 space-y-6" id="workout-logger">
      {/* Session Title Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-zinc-800 pb-4 gap-4">
        <div>
          <span className="text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20 px-3 py-1 rounded-full font-bold uppercase tracking-wide font-mono">
            Day {scheduledDay.dayNumber} • Week {scheduledDay.weekNumber}
          </span>
          <h2 className="text-2xl font-black text-white italic uppercase mt-1 tracking-tight">{scheduledDay.focusDetail}</h2>
          <p className="text-zinc-500 text-xs sm:text-sm mt-0.5">Focus: {scheduledDay.focus} split conditioning</p>
        </div>

        {scheduledDay.focus !== 'Cardio' && (
          <div className="flex items-center space-x-3 bg-zinc-950 p-3 rounded-2xl border border-zinc-800">
            <div className="text-center px-1.5 sm:px-2">
              <span className="block text-[9px] text-zinc-500 uppercase font-black tracking-widest leading-none">Total Volume</span>
              <span className="text-sm sm:text-base font-black text-blue-400 font-mono mt-1 block">
                {totalVolume.toLocaleString()} <span className="text-[10px] text-zinc-500">lbs</span>
              </span>
            </div>
            <div className="w-px h-8 bg-zinc-800"></div>
            <div className="text-center px-1.5 sm:px-2 flex items-center space-x-1.5">
              <div>
                <span className="block text-[9px] text-zinc-500 uppercase font-black tracking-widest leading-none">Sets Logged</span>
                <span className="text-sm sm:text-base font-black text-white font-mono mt-1 block">{totalWorkingSets + totalWarmupSets}</span>
              </div>
              {totalWorkingSets + totalWarmupSets > 0 && <Flame className="w-4 h-4 text-orange-500 animate-pulse" />}
            </div>
          </div>
        )}
      </div>

      {scheduledDay.focus === 'Cardio' ? (
        <div className="bg-blue-500/5 p-6 rounded-3xl border border-blue-500/10 text-center space-y-4">
          <div className="w-16 h-16 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full flex items-center justify-center mx-auto shadow-sm">
            <Heart className="w-8 h-8 animate-pulse text-blue-400" />
          </div>
          <div className="max-w-md mx-auto space-y-1">
            <h3 className="text-lg font-black text-white uppercase italic">Lee Labrada's Fat-Burning Cardio</h3>
            <p className="text-xs text-zinc-400 leading-relaxed font-normal">
              Perform 20 to 30 minutes of aerobic exercise. Labrada recommends the elliptical trainer or fast walking to
              preserve hard-earned muscle tissue while incinerating fat cells.
            </p>
          </div>

          <div className="inline-flex items-center space-x-3 bg-zinc-950 px-5 py-3 rounded-2xl border border-zinc-800">
            <span className="text-sm text-zinc-400 font-bold">Duration:</span>
            <input
              type="number"
              value={cardioMinutes}
              onChange={(e) => setCardioMinutes(Math.max(1, Number(e.target.value)))}
              className="w-16 text-center text-xl bg-transparent font-black text-blue-400 focus:outline-none border-b border-dashed border-zinc-700 font-mono"
            />
            <span className="text-sm text-zinc-400 font-bold">Minutes</span>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* HORIZONTAL SESSION MINIMAP RAIL */}
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-[10px] text-zinc-500 uppercase font-black tracking-widest font-mono">
                Exercise Stack ({exercisesList.length})
              </span>
              <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full font-mono">
                {exercisesList.filter(isExerciseDone).length} done
              </span>
            </div>

            <div className="flex overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none gap-2">
              {exercisesList.map((exLog, idx) => {
                const done = isExerciseDone(exLog);
                const active = idx === activeIdx;
                return (
                  <button
                    key={exLog.exerciseName}
                    onClick={() => setActiveIdx(idx)}
                    className={`flex items-center space-x-2 shrink-0 px-3 py-2 rounded-2xl border text-left transition cursor-pointer ${
                      active
                        ? 'bg-zinc-800 border-blue-500 shadow-lg text-white'
                        : done
                        ? 'bg-emerald-950/20 border-emerald-900/50 text-emerald-400'
                        : 'bg-zinc-950 border-zinc-800 hover:bg-zinc-900 text-zinc-400'
                    }`}
                  >
                    <div
                      className="w-6 h-6 rounded-lg bg-cover bg-center shrink-0 border border-zinc-800"
                      style={{ backgroundImage: `url(${getExerciseImage(exLog.exerciseName)})` }}
                    />
                    <div className="text-[11px] leading-tight max-w-[120px]">
                      <p className="truncate font-bold font-sans">{exLog.exerciseName}</p>
                      <p className="text-[9px] font-mono text-zinc-500">
                        {done ? '✅ Complete' : active ? '🎯 Current' : '⏳ Pending'}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ACTIVE EXERCISE TINDER CARD VIEW */}
          {activeExLog && activeExInfo && (
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeExLog.exerciseName}
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{
                    opacity: 0,
                    scale: 0.9,
                    x: swipeDirection === 'right' ? 240 : swipeDirection === 'left' ? -240 : 0,
                    rotate: swipeDirection === 'right' ? 6 : swipeDirection === 'left' ? -6 : 0,
                  }}
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  className={`w-full relative overflow-hidden rounded-3xl border-2 transition ${
                    isCurrentDone ? 'border-emerald-500 bg-zinc-950' : 'border-zinc-800 bg-zinc-950'
                  }`}
                  style={{ minHeight: '380px' }}
                >
                  {/* Visual hero image */}
                  <div className="h-44 sm:h-52 w-full relative overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 scale-105 hover:scale-100"
                      style={{ backgroundImage: `url(${getExerciseImage(activeExLog.exerciseName)})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/65 to-transparent" />

                    <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-1.5 items-center">
                      <span className="text-[10px] bg-blue-600 text-white font-mono uppercase font-black tracking-widest px-2 py-0.5 rounded-lg shadow-sm">
                        {activeExInfo.category} DAY
                      </span>
                      <span className="text-[10px] bg-zinc-900/90 text-zinc-300 font-mono uppercase font-bold px-2.5 py-0.5 rounded-lg border border-zinc-800">
                        {activeIdx + 1} of {exercisesList.length}
                      </span>
                    </div>

                    {isCurrentDone && (
                      <div className="absolute inset-0 bg-emerald-500/10 flex items-center justify-center z-10">
                        <motion.div
                          initial={{ scale: 0.5, rotate: -15, opacity: 0 }}
                          animate={{ scale: 1, rotate: -10, opacity: 1 }}
                          className="border-4 border-emerald-500 text-emerald-500 font-black tracking-widest rounded-2xl px-6 py-2.5 uppercase text-2xl sm:text-3xl font-mono shadow-2xl rotate-[-8deg] bg-zinc-950/90 backdrop-blur-sm"
                        >
                          SWIPED DONE 💚
                        </motion.div>
                      </div>
                    )}

                    <div className="absolute bottom-4 left-4 right-4 z-10 text-left">
                      <h3 className="font-extrabold text-lg sm:text-xl text-white tracking-tight uppercase italic leading-tight">
                        {activeExLog.exerciseName}
                      </h3>
                      <p className="text-blue-400 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest mt-0.5">
                        Target: {activeExInfo.targetMuscles.join(' • ')}
                      </p>
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="p-5 space-y-5 text-left bg-zinc-950">
                    {activeExInfo.instructions && (
                      <div className="bg-zinc-900/60 rounded-2xl p-3 border border-zinc-800 text-xs text-zinc-400 leading-relaxed font-sans flex items-start space-x-2">
                        <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                        <span>{activeExInfo.instructions}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Weight stepper */}
                      <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl flex flex-col items-center justify-center text-center space-y-1.5 touch-none">
                        <span className="text-[10px] text-zinc-500 uppercase font-black tracking-widest font-mono flex items-center gap-1">
                          <Weight className="w-3 h-3 text-zinc-400" /> Working Weight (lbs)
                        </span>
                        <div className="flex items-center space-x-4">
                          <button
                            type="button"
                            onClick={() => updateExerciseWeight(activeIdx, getExerciseWeightValue(activeExLog) - 5)}
                            className="w-10 h-10 border border-zinc-800 bg-zinc-950 hover:bg-zinc-800 text-white font-black hover:text-blue-400 rounded-full flex items-center justify-center transition text-lg select-none active:scale-90"
                          >
                            -
                          </button>
                          <div className="w-20 select-none">
                            <span className="text-xl sm:text-2xl font-black text-white font-mono tracking-tight">
                              {getExerciseWeightValue(activeExLog)}
                            </span>
                            <span className="text-[10px] block font-mono text-zinc-500">lbs total</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => updateExerciseWeight(activeIdx, getExerciseWeightValue(activeExLog) + 5)}
                            className="w-10 h-10 border border-zinc-800 bg-zinc-950 hover:bg-zinc-800 text-white font-black hover:text-blue-400 rounded-full flex items-center justify-center transition text-lg select-none active:scale-90"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Reps stepper */}
                      <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl flex flex-col items-center justify-center text-center space-y-1.5 touch-none">
                        <span className="text-[10px] text-zinc-500 uppercase font-black tracking-widest font-mono flex items-center gap-1">
                          <Check className="w-3 h-3 text-zinc-400" /> Target Failure Reps
                        </span>
                        <div className="flex items-center space-x-4">
                          <button
                            type="button"
                            onClick={() => updateExerciseReps(activeIdx, getExerciseRepsValue(activeExLog) - 1)}
                            className="w-10 h-10 border border-zinc-800 bg-zinc-950 hover:bg-zinc-800 text-white font-black hover:text-blue-400 rounded-full flex items-center justify-center transition text-lg select-none active:scale-90"
                          >
                            -
                          </button>
                          <div className="w-20 select-none">
                            <span className="text-xl sm:text-2xl font-black text-white font-mono tracking-tight">
                              {getExerciseRepsValue(activeExLog)}
                            </span>
                            <span className="text-[10px] block font-mono text-zinc-500">reps target</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => updateExerciseReps(activeIdx, getExerciseRepsValue(activeExLog) + 1)}
                            className="w-10 h-10 border border-zinc-800 bg-zinc-950 hover:bg-zinc-800 text-white font-black hover:text-blue-400 rounded-full flex items-center justify-center transition text-lg select-none active:scale-90"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 border-t border-zinc-900 pt-3">
                      <span>Labrada Protocol: 1 Warmup (50% wt), 2 failure sets</span>
                      <span className="text-zinc-600 font-sans">
                        Warmup weight:{' '}
                        <strong className="text-zinc-400">{Math.round(getExerciseWeightValue(activeExLog) * 0.5)} lbs</strong>
                      </span>
                    </div>

                    {/* SWIPE ACTION BAR */}
                    <div className="flex items-center justify-center space-x-6 pt-3 border-t border-zinc-900">
                      <div className="flex flex-col items-center space-y-1">
                        <button
                          type="button"
                          onClick={() => handleResetExercise(activeIdx)}
                          className="w-12 h-12 rounded-full border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 hover:border-rose-500/50 hover:text-rose-400 transition flex items-center justify-center cursor-pointer text-zinc-400 active:scale-90 shadow-md transform hover:rotate-[-6deg]"
                          title="Reset exercise completion"
                        >
                          <RotateCcw className="w-5 h-5 font-bold" />
                        </button>
                        <span className="text-[9px] font-mono text-zinc-500 font-bold uppercase tracking-widest text-center">Reset</span>
                      </div>

                      <div className="flex flex-col items-center space-y-1">
                        <button
                          type="button"
                          onClick={() => handleCompleteExercise(activeIdx)}
                          className={`w-16 h-16 rounded-full border flex items-center justify-center cursor-pointer transition active:scale-90 shadow-lg ${
                            isCurrentDone
                              ? 'bg-emerald-500 border-emerald-400 text-white shadow-emerald-500/20 shadow-xl'
                              : 'bg-zinc-900 border-zinc-800 text-emerald-400 hover:bg-zinc-800 hover:border-emerald-500/60 hover:text-emerald-300'
                          } transform hover:rotate-[6deg] hover:scale-105`}
                          title="Mark Swipe Complete"
                        >
                          <Heart className={`w-7 h-7 stroke-[2.5] ${isCurrentDone ? 'fill-white' : 'fill-none'}`} />
                        </button>
                        <span className="text-[9px] font-mono text-emerald-400 font-black uppercase tracking-widest text-center">Swipe Done</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Stack Navigation */}
              <div className="flex items-center justify-between mt-4 px-2">
                <button
                  type="button"
                  disabled={activeIdx === 0}
                  onClick={() => {
                    setSwipeDirection('left');
                    setActiveIdx(Math.max(0, activeIdx - 1));
                  }}
                  className="px-3 py-1.5 rounded-xl text-xs font-mono font-bold bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer flex items-center space-x-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Prev Card</span>
                </button>

                <div className="flex items-center space-x-1">
                  {exercisesList.map((_, i) => (
                    <span
                      key={i}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === activeIdx
                          ? 'w-6 bg-blue-500'
                          : isExerciseDone(exercisesList[i])
                          ? 'w-2 bg-emerald-500'
                          : 'w-2 bg-zinc-800'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  disabled={activeIdx === exercisesList.length - 1}
                  onClick={() => {
                    setSwipeDirection('right');
                    setActiveIdx(Math.min(exercisesList.length - 1, activeIdx + 1));
                  }}
                  className="px-3 py-1.5 rounded-xl text-xs font-mono font-bold bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer flex items-center space-x-1"
                >
                  <span>Next Card</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Session Notes */}
      <div className="space-y-1.5 border-t border-zinc-800 pt-4">
        <label className="text-xs font-bold text-zinc-400 uppercase flex items-center space-x-1 font-mono tracking-widest">
          <Clipboard className="w-3.5 h-3.5 text-blue-500" />
          <span>Session Notes (Form, Pump, Mind Muscle Connection)</span>
        </label>
        <textarea
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="E.g., Felt immense contraction. Mind-muscle connection on point! Pushed failure nicely."
          className="w-full text-zinc-300 text-sm bg-zinc-950 border border-zinc-800 rounded-2xl p-4 focus:outline-none focus:border-blue-500 placeholder-zinc-700 font-semibold"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-end border-t border-zinc-800 pt-4 gap-3">
        <button
          onClick={handleResetWorkout}
          className="w-full sm:w-auto px-4 py-2.5 bg-transparent border border-zinc-800 hover:bg-zinc-800 text-xs text-zinc-400 hover:text-zinc-300 font-bold rounded-xl transition flex items-center justify-center space-x-1.5 cursor-pointer font-mono uppercase tracking-wider"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Session Data</span>
        </button>

        <button
          onClick={handleSaveWorkout}
          className={`w-full sm:w-auto px-6 py-3 rounded-xl font-black text-sm uppercase tracking-wider shadow-sm flex items-center justify-center space-x-2 transition cursor-pointer ${
            isCompleted
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-500/10'
              : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/20'
          }`}
        >
          <Check className="w-4 h-4 stroke-[2.5]" />
          <span>{isCompleted ? 'Log Saved Successfully!' : 'Complete & Save Workout Log'}</span>
        </button>
      </div>
    </div>
  );
}
