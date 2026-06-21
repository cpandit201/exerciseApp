export type WorkoutFocus = 'Push' | 'Pull' | 'Legs' | 'Cardio';

export interface SetLog {
  id: string;
  type: 'warmup' | 'working';
  weight: number; // in lbs
  reps: number;
  completed: boolean;
}

export interface Exercise {
  name: string;
  category: WorkoutFocus;
  targetMuscles: string[];
  instructions?: string;
}

export interface ScheduledWorkoutDay {
  dayNumber: number;
  weekNumber: number;
  focus: WorkoutFocus;
  focusDetail: string; // e.g. "Back and Biceps" or "Chest Shoulders and Triceps"
  exercises: string[];
}

export interface ExerciseLog {
  exerciseName: string;
  sets: SetLog[];
}

export interface DailyLog {
  dayNumber: number;
  date: string; // YYYY-MM-DD
  completed: boolean;
  cardioMinutes?: number;
  notes?: string;
  exercises: ExerciseLog[];
}

export interface ProgramProgress {
  logs: Record<number, DailyLog>; // Key is Day Number
  currentDay: number;
  userWeight: number; // For tracking body stats optionally
}
