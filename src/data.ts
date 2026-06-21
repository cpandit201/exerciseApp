import type { ScheduledWorkoutDay, Exercise, WorkoutFocus } from './types';

// Detailed catalog of all exercises in the Labrada program
export const EXERCISES_LIBRARY: Record<string, Exercise> = {
  // Back & Biceps (Pull)
  'Bent Over Dumbell Row': {
    name: 'Bent Over Dumbell Row',
    category: 'Pull',
    targetMuscles: ['Lats', 'Upper Back', 'Rhomboids', 'Biceps'],
    instructions: 'Keep your torso near parallel to the floor, pull the dumbbells to your lower chest, and squeeze your shoulder blades.'
  },
  'Bent over Barbell Rowing': {
    name: 'Bent over Barbell Rowing',
    category: 'Pull',
    targetMuscles: ['Lats', 'Upper Back', 'Biceps'],
    instructions: 'Bend at the hips, hold the barbell with a medium grip, and pull it to your lower abdomen while keeping your back straight.'
  },
  'Pull Up': {
    name: 'Pull Up',
    category: 'Pull',
    targetMuscles: ['Lats', 'Biceps', 'Rear Delts'],
    instructions: 'Hang from a bar, pull your body up until your chin is over the bar, then lower with control.'
  },
  'Wide Grip Standing barbell Curl': {
    name: 'Wide Grip Standing barbell Curl',
    category: 'Pull',
    targetMuscles: ['Biceps (Short Head)'],
    instructions: 'Hold a barbell with a wide grip, curl it upwards keeping elbows tucked, and squeeze the biceps.'
  },
  'Alternating Dumbell Curl': {
    name: 'Alternating Dumbell Curl',
    category: 'Pull',
    targetMuscles: ['Biceps', 'Brachialis'],
    instructions: 'Hold dumbbells of equal weight, curl one arm at a time, rotating your wrist upwards (supination) at the top.'
  },
  'Concentration curl': {
    name: 'Concentration curl',
    category: 'Pull',
    targetMuscles: ['Biceps Peak'],
    instructions: 'Sit on a bench, brace your elbow against the inner thigh, and curl the dumbbell upwards towards your face.'
  },
  'Preacher Curl': {
    name: 'Preacher Curl',
    category: 'Pull',
    targetMuscles: ['Biceps (Lower portion)', 'Brachialis'],
    instructions: 'Rest your arms on a preacher bench pad, lower fully, then curl the bar until your biceps are fully contracted.'
  },
  'Hyper-extension': {
    name: 'Hyper-extension',
    category: 'Pull',
    targetMuscles: ['Lower Back', 'Glutes', 'Hamstrings'],
    instructions: 'Brace your feet on the hyperextension bench, bend forward at the waist, and lift your torso up using your lower back.'
  },
  'One Arm Dumbell Rowing': {
    name: 'One Arm Dumbell Rowing',
    category: 'Pull',
    targetMuscles: ['Lats', 'Upper Back', 'Biceps'],
    instructions: 'Place one knee and hand on a flat bench, hold a dumbbell in your free hand, and pull it up to your waist.'
  },
  'Underhand Cable Pulldown': {
    name: 'Underhand Cable Pulldown',
    category: 'Pull',
    targetMuscles: ['Lats', 'Lower Lats', 'Biceps'],
    instructions: 'Grip the pulldown bar with an underhand grip shoulder-width apart, and pull down to your upper chest.'
  },
  'Barbell Deadlift': {
    name: 'Barbell Deadlift',
    category: 'Pull',
    targetMuscles: ['Whole Posterior Chain', 'Lower Back', 'Glutes', 'Hamstrings', 'Traps'],
    instructions: 'Keep your shins close to the bar, spine neutral. Push through your heels to stand up, locking out at the top.'
  },
  'Standing Cable Curl': {
    name: 'Standing Cable Curl',
    category: 'Pull',
    targetMuscles: ['Biceps', 'Brachioradialis'],
    instructions: 'Using a cable machine with a straight or EZ-bar attachment, curl the bar upwards towards your shoulders.'
  },
  'Barbell Curl': {
    name: 'Barbell Curl',
    category: 'Pull',
    targetMuscles: ['Biceps (Both Heads)'],
    instructions: 'Stand straight, hold the barbell with a shoulder-width underhand grip, and curl upwards while keeping elbows fixed.'
  },
  'Alternating Hammer Curl': {
    name: 'Alternating Hammer Curl',
    category: 'Pull',
    targetMuscles: ['Brachialis', 'Brachioradialis', 'Biceps'],
    instructions: 'Hold dumbbells with a neutral grip (palms facing each other) and alternate curling them upward with control.'
  },
  'Hammer Curl': {
    name: 'Hammer Curl',
    category: 'Pull',
    targetMuscles: ['Brachialis', 'Brachioradialis'],
    instructions: 'Curl both dumbbells simultaneously or alternating using a palms-in neutral grip.'
  },

  // Chest, Shoulders & Triceps (Push)
  'Barbell Incline Bench Press': {
    name: 'Barbell Incline Bench Press',
    category: 'Push',
    targetMuscles: ['Upper Chest', 'Front Delts', 'Triceps'],
    instructions: 'Set bench to a 30-45 degree incline, lower the barbell to your upper chest, then press up forcefully.'
  },
  'Barbell Bench Press': {
    name: 'Barbell Bench Press',
    category: 'Push',
    targetMuscles: ['Mid Chest', 'Front Delts', 'Triceps'],
    instructions: 'Lie flat on the bench, grip the barbell slightly wider than shoulder width, lower to chest, and press up.'
  },
  'Incline Dumbell Fly': {
    name: 'Incline Dumbell Fly',
    category: 'Push',
    targetMuscles: ['Upper Chest (Outer)'],
    instructions: 'Lie on an incline bench, hold dumbbells above chest, lower them in a wide arc, and squeeze the chest to return.'
  },
  'Dumbell Bench Press': {
    name: 'Dumbell Bench Press',
    category: 'Push',
    targetMuscles: ['Chest', 'Front Delts', 'Triceps'],
    instructions: 'Lie flat on a bench, hold dumbbells at chest level, and press them straight up to lockout.'
  },
  'Dumbell Fly': {
    name: 'Dumbell Fly',
    category: 'Push',
    targetMuscles: ['Mid Chest (Outer)'],
    instructions: 'Lie on a flat bench, lower dumbbells out wide with a slight bend in your elbows, then hug them back together.'
  },
  'Smith Machine Overhead Shoulder press': {
    name: 'Smith Machine Overhead Shoulder press',
    category: 'Push',
    targetMuscles: ['Front Delts', 'Triceps'],
    instructions: 'Position bench inside a Smith machine, unrack the bar at shoulder height, and press it directly overhead.'
  },
  'Dumbell Shoulder Press': {
    name: 'Dumbell Shoulder Press',
    category: 'Push',
    targetMuscles: ['Front Delts', 'Side Delts', 'Triceps'],
    instructions: 'Seated or standing, hold dumbbells at ear level, and press them overhead until locking out.'
  },
  'Side Lateral Raises': {
    name: 'Side Lateral Raises',
    category: 'Push',
    targetMuscles: ['Lateral/Side Delts'],
    instructions: 'Stand tall with dumbbells, raise your arms out to the sides to shoulder height, keeping a slight elbow bend.'
  },
  'Lying Tricep Press': {
    name: 'Lying Tricep Press',
    category: 'Push',
    targetMuscles: ['Triceps (Long Head)'],
    instructions: 'Also known as skull crushers. Lie on a bench, hold a barbell/EZ bar, lower to your forehead, and extend elbows.'
  },
  'Bench Dip': {
    name: 'Bench Dip',
    category: 'Push',
    targetMuscles: ['Triceps', 'Lower Chest', 'Front Delts'],
    instructions: 'Place hands on the edge of a bench, extend your legs forward, and dip your hips, keeping elbows tucked close.'
  },
  'Triceps Dip': {
    name: 'Triceps Dip',
    category: 'Push',
    targetMuscles: ['Triceps', 'Front Delts', 'Lower Chest'],
    instructions: 'Hoist yourself on parallel bars. Lower your body keeping your trunk vertical, then press back up.'
  },
  'Butterfly': {
    name: 'Butterfly',
    category: 'Push',
    targetMuscles: ['Pectorals (Inner)'],
    instructions: 'Sit on the pec deck fly machine, open arms wide, and squeeze the pads fully together at center.'
  },
  'Tricep Push Down': {
    name: 'Tricep Push Down',
    category: 'Push',
    targetMuscles: ['Triceps (Lateral Head)'],
    instructions: 'Grip a cable bar, tuck your elbows against your ribs, and push down until your arms are fully locked.'
  },
  'Lying Close grip tricep push down extension behind the head': {
    name: 'Lying Close grip tricep push down extension behind the head',
    category: 'Push',
    targetMuscles: ['Triceps'],
    instructions: 'Lie on a bench under an overhead pulley, pull the cable bar behind your head, and extend arms upwards.'
  },
  'Seated Bent over row delt raises': {
    name: 'Seated Bent over row delt raises',
    category: 'Push',
    targetMuscles: ['Rear Deltoids'],
    instructions: 'Sit at the edge of a bench, lean forward chest-to-thighs, and raise dumbbells out to the side like wings.'
  },
  'Seated Barbell Military Press': {
    name: 'Seated Barbell Military Press',
    category: 'Push',
    targetMuscles: ['Shoulders', 'Triceps'],
    instructions: 'Unrack barbell overhead, lower to upper chest, and press straight overhead.'
  },
  'Barbell Shoulder Press': {
    name: 'Barbell Shoulder Press',
    category: 'Push',
    targetMuscles: ['Anterior Delts', 'Lateral Delts', 'Triceps'],
    instructions: 'Press a barbell from collarbone height directly overhead to full arm lockout.'
  },
  'Machine Shoulder Press': {
    name: 'Machine Shoulder Press',
    category: 'Push',
    targetMuscles: ['Shoulders', 'Triceps'],
    instructions: 'Sit in the shoulder press machine and press the handles upwards with controlled muscle tension.'
  },
  'Machine press': {
    name: 'Machine press',
    category: 'Push',
    targetMuscles: ['Chest', 'Triceps'],
    instructions: 'Use a seated chest press machine, pressing forward and squeezing your chest at peak contraction.'
  },
  'Chest Dip / Decline Chest Machine': {
    name: 'Chest Dip / Decline Chest Machine',
    category: 'Push',
    targetMuscles: ['Lower Chest', 'Triceps', 'Serratus'],
    instructions: 'Perform chest dips on wide bars leaning forward, or use an equivalent decline press machine to work low pecs.'
  },
  'chest dip': {
    name: 'chest dip',
    category: 'Push',
    targetMuscles: ['Lower Chest', 'Triceps'],
    instructions: 'Perform deep dips leaning forward to recruit pectoral muscles rather than keeping body purely vertical.'
  },
  'Standing dumbell tricep extension': {
    name: 'Standing dumbell tricep extension',
    category: 'Push',
    targetMuscles: ['Triceps'],
    instructions: 'Hold a dumbbell with both hands overhead, lower it behind your neck, and extend back to the sky.'
  },

  // Legs & Abs (Legs)
  'Barbell Squat': {
    name: 'Barbell Squat',
    category: 'Legs',
    targetMuscles: ['Quads', 'Glutes', 'Hamstrings', 'Core'],
    instructions: 'Load barbell on traps, stand shoulder width. Push hips back, descend to parallel, and stand back up.'
  },
  'Dumbell Lunges': {
    name: 'Dumbell Lunges',
    category: 'Legs',
    targetMuscles: ['Quads', 'Glutes', 'Hamstrings'],
    instructions: 'Hold dumbbells, step forward, lower your back knee close to the floor, then push back to starting position.'
  },
  'Lying Leg Curl': {
    name: 'Lying Leg Curl',
    category: 'Legs',
    targetMuscles: ['Hamstrings'],
    instructions: 'Lie face down on leg curl machine, adjust roller above heel, and curl heels dynamically towards glutes.'
  },
  'Lying Leg Curl, Hamstring Curl': {
    name: 'Lying Leg Curl, Hamstring Curl',
    category: 'Legs',
    targetMuscles: ['Hamstrings'],
    instructions: 'Lie on leg curl machine and pull the weight up, controlling the descent to focus on hamstring stretch.'
  },
  'Stiff Legged Barbell Deadlift': {
    name: 'Stiff Legged Barbell Deadlift',
    category: 'Legs',
    targetMuscles: ['Hamstrings', 'Glutes', 'Lower Back'],
    instructions: 'Hold barbell with narrow stance, keep knees mostly straight, hinge hips backwards, lower bar, and hinge back.'
  },
  'Stiff Legged Dumbell Deadlift': {
    name: 'Stiff Legged Dumbell Deadlift',
    category: 'Legs',
    targetMuscles: ['Hamstrings', 'Glutes', 'Lower Back'],
    instructions: 'Hold dumbbells in front of thighs, keep legs stiff but not locked, hinge hips, and lower dumbbells to mid-shin.'
  },
  'Seated Calf Raises': {
    name: 'Seated Calf Raises',
    category: 'Legs',
    targetMuscles: ['Soleus (Calves)'],
    instructions: 'Sit in machine with pad resting on thighs, lower heels toward floor to full stretch, then press up on tip-toes.'
  },
  'Standing Calf Raises': {
    name: 'Standing Calf Raises',
    category: 'Legs',
    targetMuscles: ['Gastrocnemius (Calves)'],
    instructions: 'Stand on a block, lower heels to maximum stretch, then rise onto the balls of your feet, squeezing calves.'
  },
  'Ab Crunches': {
    name: 'Ab Crunches',
    category: 'Legs',
    targetMuscles: ['Rectus Abdominis'],
    instructions: 'Lie on your back with knees bent, curl your upper chest off the floor, contracting your abs tightly.'
  },
  'Flat Bench Lying Leg Raises': {
    name: 'Flat Bench Lying Leg Raises',
    category: 'Legs',
    targetMuscles: ['Lower Abs', 'Hip Flexors'],
    instructions: 'Lie flat on a bench, hold the bench above head, raise your legs 90 degrees, and lower them slowly.'
  },
  'Leg Press': {
    name: 'Leg Press',
    category: 'Legs',
    targetMuscles: ['Quads', 'Hamstrings', 'Glutes'],
    instructions: 'Sit in leg press machine, place feet shoulder-width on sled, release safety, lower sled to 90 degrees, press up.'
  },
  'Leg Extension': {
    name: 'Leg Extension',
    category: 'Legs',
    targetMuscles: ['Quadriceps'],
    instructions: 'Sit in machine, hook shins under pad, and extend legs fully. Hold for a brief pause at peak contraction.'
  },
  'Seated Leg Curl': {
    name: 'Seated Leg Curl',
    category: 'Legs',
    targetMuscles: ['Hamstrings'],
    instructions: 'Sit in curl machine, lock pad over thighs, and pull the roller downwards and backwards under the seat.'
  },
  'Hanging Leg Raises': {
    name: 'Hanging Leg Raises',
    category: 'Legs',
    targetMuscles: ['Lower Abs', 'Obliques'],
    instructions: 'Hang from pull-up bar, raise legs straight or bent up to waist height, and slowly lower without swinging.'
  },
  'Hanging leg raises': {
    name: 'Hanging leg raises',
    category: 'Legs',
    targetMuscles: ['Lower Abs', 'Obliques'],
    instructions: 'Hang from pull-up bar, raise legs straight or bent up to waist height, and slowly lower without swinging.'
  },
  'Ab Crunches machine': {
    name: 'Ab Crunches machine',
    category: 'Legs',
    targetMuscles: ['Abdominals'],
    instructions: 'Position yourself in seated crunch machine, hold handles, and crunch torso forward against resistance.'
  },
  'Sleeping leg raises': {
    name: 'Sleeping leg raises',
    category: 'Legs',
    targetMuscles: ['Lower Abdominals'],
    instructions: 'Lie flat on an exercise mat, keep legs straight, lift them off the floor to 45 or 90 degrees, then lower slowly.'
  },

  // Cardio Day
  'Eliptical Trainer': {
    name: 'Eliptical Trainer',
    category: 'Cardio',
    targetMuscles: ['Cardiovascular System', 'Full Body Endurance'],
    instructions: 'Lee Labrada recommends 20-30 minutes of cardio. Warm up 5m, alternate intervals of effort, cool down 5m.'
  },
  'Eliptical trainer': {
    name: 'Eliptical trainer',
    category: 'Cardio',
    targetMuscles: ['Endurance', 'Heart Health'],
    instructions: 'Maintain a steady pace or do intense intervals on the elliptical machine for fat loss and metabolic conditioning.'
  }
};

// Return a backup Exercise definition if it is missing from the list
export function getExercise(name: string): Exercise {
  return EXERCISES_LIBRARY[name] || {
    name: name,
    category: name.toLowerCase().includes('cardio') || name.toLowerCase().includes('eliptical') ? 'Cardio' : 'Push',
    targetMuscles: ['Target Muscles']
  };
}

// Generate the 90 Days Exercise Program Schedule matching the Lee Labrada spreadsheet
export const getScheduled90DaysProgram = (): ScheduledWorkoutDay[] => {
  const schedule: ScheduledWorkoutDay[] = [];

  for (let day = 1; day <= 90; day++) {
    const week = Math.ceil(day / 7);

    // Every 3rd day is Cardio (day 3, 6, 9, 12, ...)
    const isCardioDay = (day % 3 === 0);

    let focus: WorkoutFocus = 'Cardio';
    let focusDetail = 'Cardio (Fat Burning & Heart)';
    let exercises: string[] = ['Eliptical Trainer'];

    if (isCardioDay) {
      focus = 'Cardio';
      focusDetail = 'Aerobic Cardio Session';
      if (day % 6 === 0) {
        exercises = ['Eliptical Trainer'];
      } else {
        exercises = ['Eliptical trainer'];
      }
    } else {
      // Week 1
      if (day === 1) {
        focus = 'Pull'; focusDetail = 'Back and Biceps';
        exercises = ['Bent Over Dumbell Row', 'Pull Up', 'Wide Grip Standing barbell Curl', 'Alternating Dumbell Curl', 'Eliptical Trainer'];
      } else if (day === 2) {
        focus = 'Push'; focusDetail = 'Chest Shoulders and Triceps';
        exercises = ['Barbell Incline Bench Press', 'Incline Dumbell Fly', 'Dumbell Shoulder Press', 'Side Lateral Raises', 'Lying Tricep Press', 'Bench Dip'];
      } else if (day === 4) {
        focus = 'Legs'; focusDetail = 'Legs and Abs';
        exercises = ['Barbell Squat', 'Dumbell Lunges', 'Lying Leg Curl, Hamstring Curl', 'Stiff Legged Barbell Deadlift', 'Seated Calf Raises', 'Standing Calf Raises', 'Ab Crunches', 'Flat Bench Lying Leg Raises'];
      } else if (day === 5) {
        focus = 'Pull'; focusDetail = 'Back and Biceps';
        exercises = ['Bent Over Dumbell Row', 'Hyper-extension', 'Concentration curl', 'Preacher Curl', 'Eliptical Trainer'];
      } else if (day === 7) {
        focus = 'Push'; focusDetail = 'Chest Shoulders and Triceps';
        exercises = ['Barbell Incline Bench Press', 'Butterfly', 'Side Lateral Raises', 'Dumbell Shoulder Press', 'Tricep Push Down', 'Lying Close grip tricep push down extension behind the head'];
      }

      // Week 2
      else if (day === 8) {
        focus = 'Legs'; focusDetail = 'Legs and Abs';
        exercises = ['Leg Press', 'Leg Extension', 'Seated Leg Curl', 'Stiff Legged Dumbell Deadlift', 'Seated Calf Raises', 'Ab Crunches', 'Hanging Leg Raises'];
      } else if (day === 10) {
        focus = 'Pull'; focusDetail = 'Back and Biceps';
        exercises = ['One Arm Dumbell Rowing', 'Underhand Cable Pulldown', 'Barbell Deadlift', 'Alternating Dumbell Curl', 'Standing Cable Curl', 'Eliptical trainer'];
      } else if (day === 11) {
        focus = 'Push'; focusDetail = 'Chest Shoulders and Triceps';
        exercises = ['Barbell Bench Press', 'Incline Dumbell Fly', 'Seated Bent over row delt raises', 'Triceps Dip'];
      } else if (day === 13) {
        focus = 'Legs'; focusDetail = 'Legs and Abs';
        exercises = ['Barbell Squat', 'Dumbell Lunges', 'Seated Leg Curl', 'Stiff Legged Barbell Deadlift', 'Seated Calf Raises', 'Standing Calf Raises', 'Ab Crunches', 'Hanging Leg Raises'];
      } else if (day === 14) {
        focus = 'Pull'; focusDetail = 'Back and Biceps';
        exercises = ['Bent Over Dumbell Row', 'Pull Up', 'Hyper-extension', 'Concentration curl', 'Barbell Curl', 'Eliptical trainer'];
      }

      // Week 3
      else if (day === 16) {
        focus = 'Push'; focusDetail = 'Chest Shoulders and Triceps';
        exercises = ['Dumbell Bench Press', 'Dumbell Fly', 'Side Lateral Raises', 'Seated Barbell Military Press', 'Tricep Push Down', 'Lying Tricep Press'];
      } else if (day === 17) {
        focus = 'Legs'; focusDetail = 'Legs and Abs';
        exercises = ['Leg Press', 'Leg Extension', 'Seated Leg Curl', 'Stiff Legged Dumbell Deadlift', 'Seated Calf Raises', 'Ab Crunches', 'Flat Bench Lying Leg Raises'];
      } else if (day === 19) {
        focus = 'Pull'; focusDetail = 'Back and Biceps';
        exercises = ['Bent Over Dumbell Row', 'Underhand Cable Pulldown', 'Barbell Deadlift', 'Alternating Dumbell Curl', 'Preacher Curl', 'Eliptical Trainer'];
      } else if (day === 20) {
        focus = 'Push'; focusDetail = 'Chest Shoulders and Triceps';
        exercises = ['Barbell Incline Bench Press', 'Butterfly', 'Seated Bent over row delt raises', 'Dumbell Shoulder Press', 'Bench Dip', 'Standing dumbell tricep extension'];
      }

      // Week 4
      else if (day === 22) {
        focus = 'Legs'; focusDetail = 'Legs and Abs';
        exercises = ['Leg Press', 'Leg Extension', 'Seated Leg Curl', 'Stiff Legged Dumbell Deadlift', 'Seated Calf Raises', 'Ab Crunches', 'Flat Bench Lying Leg Raises'];
      } else if (day === 23) {
        focus = 'Pull'; focusDetail = 'Back and Biceps';
        exercises = ['Bent Over Dumbell Row', 'Stiff Legged Dumbell Deadlift', 'Hyper-extension', 'Concentration curl', 'Alternating Hammer Curl', 'Eliptical Trainer'];
      } else if (day === 25) {
        focus = 'Push'; focusDetail = 'Chest Shoulders and Triceps';
        exercises = ['Dumbell Bench Press', 'Dumbell Fly', 'Side Lateral Raises', 'Machine Shoulder Press', 'Tricep Push Down', 'Lying Tricep Press'];
      } else if (day === 26) {
        focus = 'Legs'; focusDetail = 'Legs and Abs';
        exercises = ['Barbell Squat', 'Dumbell Lunges', 'Seated Leg Curl', 'Stiff Legged Barbell Deadlift', 'Seated Calf Raises', 'Ab Crunches', 'Hanging Leg Raises'];
      } else if (day === 28) {
        focus = 'Pull'; focusDetail = 'Back and Biceps';
        exercises = ['Bent Over Dumbell Row', 'Underhand Cable Pulldown', 'Barbell Deadlift', 'Alternating Dumbell Curl', 'Preacher Curl', 'Eliptical Trainer'];
      }

      // Week 5
      else if (day === 29) {
        focus = 'Push'; focusDetail = 'Chest Shoulders and Triceps';
        exercises = ['Barbell Bench Press', 'Incline Dumbell Fly', 'Side Lateral Raises', 'Smith Machine Overhead Shoulder press', 'Chest Dip / Decline Chest Machine', 'Lying Tricep Press'];
      } else if (day === 31) {
        focus = 'Legs'; focusDetail = 'Legs and Abs';
        exercises = ['Leg Press', 'Leg Extension', 'Seated Leg Curl', 'Stiff Legged Dumbell Deadlift', 'Seated Calf Raises', 'Ab Crunches machine', 'Hanging Leg Raises'];
      } else if (day === 32) {
        focus = 'Pull'; focusDetail = 'Back and Biceps';
        exercises = ['One Arm Dumbell Rowing', 'Pull Up', 'Hyper-extension', 'Alternating Hammer Curl', 'Barbell Curl', 'Eliptical Trainer'];
      } else if (day === 34) {
        focus = 'Push'; focusDetail = 'Chest Shoulders and Triceps';
        exercises = ['Dumbell Bench Press', 'Dumbell Fly', 'Side Lateral Raises', 'Seated Barbell Military Press', 'Tricep Push Down', 'Lying Tricep Press'];
      } else if (day === 35) {
        focus = 'Legs'; focusDetail = 'Legs and Abs';
        exercises = ['Barbell Squat', 'Dumbell Lunges', 'Seated Leg Curl', 'Stiff Legged Barbell Deadlift', 'Seated Calf Raises', 'Ab Crunches', 'Hanging Leg Raises'];
      }

      // Week 6
      else if (day === 37) {
        focus = 'Pull'; focusDetail = 'Back and Biceps';
        exercises = ['One Arm Dumbell Rowing', 'Pull Up', 'Barbell Deadlift', 'Alternating Dumbell Curl', 'Preacher Curl', 'Eliptical Trainer'];
      } else if (day === 38) {
        focus = 'Push'; focusDetail = 'Chest Shoulders and Triceps';
        exercises = ['Barbell Incline Bench Press', 'Incline Dumbell Fly', 'Side Lateral Raises', 'Machine Shoulder Press', 'Bench Dip', 'Lying Close grip tricep push down extension behind the head'];
      } else if (day === 40) {
        focus = 'Legs'; focusDetail = 'Legs and Abs';
        exercises = ['Leg Press', 'Leg Extension', 'Seated Leg Curl', 'Stiff Legged Dumbell Deadlift', 'Seated Calf Raises', 'Ab Crunches machine', 'Sleeping leg raises'];
      } else if (day === 41) {
        focus = 'Pull'; focusDetail = 'Back and Biceps';
        exercises = ['One Arm Dumbell Rowing', 'Pull Up', 'Hyper-extension', 'Alternating Dumbell Curl', 'Barbell Curl', 'Eliptical trainer'];
      }

      // Week 7
      else if (day === 43) {
        focus = 'Push'; focusDetail = 'Chest Shoulders and Triceps';
        exercises = ['Dumbell Bench Press', 'Dumbell Fly', 'Side Lateral Raises', 'Seated Barbell Military Press', 'Tricep Push Down', 'Lying Tricep Press'];
      } else if (day === 44) {
        focus = 'Legs'; focusDetail = 'Legs and Abs';
        exercises = ['Barbell Squat', 'Dumbell Lunges', 'Seated Leg Curl', 'Stiff Legged Barbell Deadlift', 'Seated Calf Raises', 'Ab Crunches', 'Hanging Leg Raises'];
      } else if (day === 46) {
        focus = 'Pull'; focusDetail = 'Back and Biceps';
        exercises = ['Bent over Barbell Rowing', 'Underhand Cable Pulldown', 'Barbell Deadlift', 'Alternating Dumbell Curl', 'Preacher Curl', 'Eliptical trainer'];
      } else if (day === 47) {
        focus = 'Push'; focusDetail = 'Chest Shoulders and Triceps';
        exercises = ['Barbell Bench Press', 'Incline Dumbell Fly', 'Side Lateral Raises', 'Machine Shoulder Press', 'Chest Dip / Decline Chest Machine', 'Lying Tricep Press'];
      } else if (day === 49) {
        focus = 'Legs'; focusDetail = 'Legs and Abs';
        exercises = ['Leg Press', 'Leg Extension', 'Seated Leg Curl', 'Stiff Legged Dumbell Deadlift', 'Seated Calf Raises', 'Ab Crunches machine', 'Sleeping leg raises'];
      }

      // Week 8
      else if (day === 50) {
        focus = 'Pull'; focusDetail = 'Back and Biceps';
        exercises = ['One Arm Dumbell Rowing', 'Pull Up', 'Hyper-extension', 'Alternating Dumbell Curl', 'Barbell Curl'];
      } else if (day === 52) {
        focus = 'Push'; focusDetail = 'Chest Shoulders and Triceps';
        exercises = ['Dumbell Bench Press', 'Dumbell Fly', 'Side Lateral Raises', 'Seated Barbell Military Press', 'Tricep Push Down', 'Lying Tricep Press'];
      } else if (day === 53) {
        focus = 'Legs'; focusDetail = 'Legs and Abs';
        exercises = ['Barbell Squat', 'Dumbell Lunges', 'Seated Leg Curl', 'Stiff Legged Barbell Deadlift', 'Seated Calf Raises', 'Ab Crunches', 'Sleeping leg raises'];
      } else if (day === 55) {
        focus = 'Pull'; focusDetail = 'Back and Biceps';
        exercises = ['Bent over Barbell Rowing', 'Underhand Cable Pulldown', 'Barbell Deadlift', 'Alternating Dumbell Curl', 'Preacher Curl', 'Eliptical trainer'];
      } else if (day === 56) {
        focus = 'Push'; focusDetail = 'Chest Shoulders and Triceps';
        exercises = ['Barbell Bench Press', 'Incline Dumbell Fly', 'Side Lateral Raises', 'Machine Shoulder Press', 'Chest Dip / Decline Chest Machine', 'Lying Tricep Press'];
      }

      // Week 9
      else if (day === 58) {
        focus = 'Legs'; focusDetail = 'Legs and Abs';
        exercises = ['Leg Press', 'Leg Extension', 'Seated Leg Curl', 'Stiff Legged Dumbell Deadlift', 'Seated Calf Raises', 'Ab Crunches machine', 'Sleeping leg raises'];
      } else if (day === 59) {
        focus = 'Pull'; focusDetail = 'Back and Biceps';
        exercises = ['Bent over Barbell Rowing', 'Underhand Cable Pulldown', 'Barbell Deadlift', 'Alternating Dumbell Curl', 'Preacher Curl', 'Eliptical trainer'];
      } else if (day === 61) {
        focus = 'Push'; focusDetail = 'Chest Shoulders and Triceps';
        exercises = ['Dumbell Bench Press', 'Dumbell Fly', 'Side Lateral Raises', 'Seated Barbell Military Press', 'Tricep Push Down', 'Lying Tricep Press'];
      } else if (day === 62) {
        focus = 'Legs'; focusDetail = 'Legs and Abs';
        exercises = ['Barbell Squat', 'Dumbell Lunges', 'Seated Leg Curl', 'Stiff Legged Barbell Deadlift', 'Seated Calf Raises', 'Ab Crunches', 'Hanging leg raises'];
      }

      // Week 10
      else if (day === 64) {
        focus = 'Pull'; focusDetail = 'Back and Biceps';
        exercises = ['Bent over Barbell Rowing', 'Underhand Cable Pulldown', 'Barbell Deadlift', 'Alternating Dumbell Curl', 'Preacher Curl', 'Eliptical trainer'];
      } else if (day === 65) {
        focus = 'Push'; focusDetail = 'Chest Shoulders and Triceps';
        exercises = ['Dumbell Bench Press', 'Dumbell Fly', 'Side Lateral Raises', 'Machine press', 'chest dip', 'Lying Tricep Press'];
      } else if (day === 67) {
        focus = 'Legs'; focusDetail = 'Legs and Abs';
        exercises = ['Leg Press', 'Leg Extension', 'Seated Leg Curl', 'Stiff Legged Dumbell Deadlift', 'Seated Calf Raises', 'Ab Crunches machine', 'Sleeping leg raises'];
      } else if (day === 68) {
        focus = 'Pull'; focusDetail = 'Back and Biceps';
        exercises = ['Bent over Barbell Rowing', 'Underhand Cable Pulldown', 'Barbell Deadlift', 'Alternating Dumbell Curl', 'Preacher Curl', 'Eliptical trainer'];
      } else if (day === 70) {
        focus = 'Push'; focusDetail = 'Chest Shoulders and Triceps';
        exercises = ['Dumbell Bench Press', 'Dumbell Fly', 'Side Lateral Raises', 'Seated Barbell Military Press', 'Tricep Push Down', 'Lying Tricep Press'];
      }

      // Week 11
      else if (day === 71) {
        focus = 'Legs'; focusDetail = 'Legs and Abs';
        exercises = ['Barbell Squat', 'Dumbell Lunges', 'Seated Leg Curl', 'Stiff Legged Barbell Deadlift', 'Seated Calf Raises', 'Ab Crunches', 'Sleeping leg raises'];
      } else if (day === 73) {
        focus = 'Pull'; focusDetail = 'Back and Biceps';
        exercises = ['One Arm Dumbell Rowing', 'Pull Up', 'Hyper-extension', 'Alternating Dumbell Curl', 'Barbell Curl'];
      } else if (day === 74) {
        focus = 'Push'; focusDetail = 'Chest Shoulders and Triceps';
        exercises = ['Barbell Bench Press', 'Incline Dumbell Fly', 'Side Lateral Raises', 'Machine Shoulder Press', 'Chest Dip / Decline Chest Machine', 'Lying Tricep Press'];
      } else if (day === 76) {
        focus = 'Legs'; focusDetail = 'Legs and Abs';
        exercises = ['Leg Press', 'Leg Extension', 'Seated Leg Curl', 'Stiff Legged Dumbell Deadlift', 'Seated Calf Raises', 'Ab Crunches machine', 'Sleeping leg raises'];
      } else if (day === 77) {
        focus = 'Pull'; focusDetail = 'Back and Biceps';
        exercises = ['Bent over Barbell Rowing', 'Underhand Cable Pulldown', 'Stiff Legged Dumbell Deadlift', 'Alternating Dumbell Curl', 'Hammer Curl', 'Eliptical trainer'];
      }

      // Week 12
      else if (day === 79) {
        focus = 'Push'; focusDetail = 'Chest Shoulders and Triceps';
        exercises = ['Barbell Bench Press', 'Incline Dumbell Fly', 'Side Lateral Raises', 'Barbell Shoulder Press', 'Tricep Push Down', 'Lying Tricep Press'];
      } else if (day === 80) {
        focus = 'Pull'; focusDetail = 'Back and Biceps';
        exercises = ['One Arm Dumbell Rowing', 'Pull Up', 'Hyper-extension', 'Alternating Dumbell Curl', 'Barbell Curl'];
      } else if (day === 82) {
        focus = 'Push'; focusDetail = 'Chest Shoulders and Triceps';
        exercises = ['Barbell Bench Press', 'Incline Dumbell Fly', 'Side Lateral Raises', 'Barbell Shoulder Press', 'Chest Dip / Decline Chest Machine', 'Lying Tricep Press'];
      } else if (day === 83) {
        focus = 'Legs'; focusDetail = 'Legs and Abs';
        exercises = ['Barbell Squat', 'Dumbell Lunges', 'Seated Leg Curl', 'Stiff Legged Barbell Deadlift', 'Seated Calf Raises', 'Ab Crunches', 'Sleeping leg raises'];
      }

      // Week 13 (Days 85-90) to fulfill the full 90-day plan
      else {
        if (day === 85) {
          focus = 'Pull'; focusDetail = 'Back and Biceps';
          exercises = ['Bent Over Dumbell Row', 'Pull Up', 'Wide Grip Standing barbell Curl', 'Alternating Dumbell Curl'];
        } else if (day === 86) {
          focus = 'Push'; focusDetail = 'Chest Shoulders and Triceps';
          exercises = ['Barbell Incline Bench Press', 'Incline Dumbell Fly', 'Dumbell Shoulder Press', 'Side Lateral Raises', 'Lying Tricep Press', 'Bench Dip'];
        } else if (day === 88) {
          focus = 'Legs'; focusDetail = 'Legs and Abs';
          exercises = ['Barbell Squat', 'Dumbell Lunges', 'Lying Leg Curl, Hamstring Curl', 'Stiff Legged Barbell Deadlift', 'Seated Calf Raises', 'Standing Calf Raises', 'Ab Crunches'];
        } else { // 89
          focus = 'Pull'; focusDetail = 'Back and Biceps';
          exercises = ['Bent Over Dumbell Row', 'Hyper-extension', 'Concentration curl', 'Preacher Curl'];
        }
      }
    }

    schedule.push({
      dayNumber: day,
      weekNumber: week,
      focus,
      focusDetail,
      exercises
    });
  }

  return schedule;
};

// Quick guidance points for Labrada's Training philosophy
export const LABRADA_TIPS = [
  {
    title: 'Warm-up Properly',
    desc: 'Perform 1-2 progressively heavier warm-up sets of 10-12 reps. Never take warm-up sets to failure. They are to lubricate joints and prepare muscles.'
  },
  {
    title: 'Positive Failure',
    desc: 'Take your working sets to positive failure in the 8-12 rep range. Squeeze at the peak contraction and lower the weight with strong control (negative phase).'
  },
  {
    title: 'Intensity over Duration',
    desc: 'Keep workouts brief but highly focused. Go heavy enough that reaching 12 reps is extremely challenging. Do not waste energy on "junk" volume.'
  },
  {
    title: 'Aerobic Conditioning',
    desc: 'Cardio is performed on every other third day. It accelerates fat-loss, accelerates recovery, and supports the heart without sacrificing precious muscle tissue.'
  }
];
