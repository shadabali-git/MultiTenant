export interface UserProfile {
  name: string;
  age: number;
  weightKg: number;
  heightCm: number;
  goal: 'Muscle Gain' | 'Fat Loss' | 'Athletic Endurance' | 'Strength & Power';
  activityLevel: 'Moderate' | 'High' | 'Athlete';
  streakDays: number;
  membershipTier: string;
}

export interface WorkoutLog {
  id: string;
  day: string;
  exercise: string;
  sets: string;
  weight: string;
  calories: number;
  completed: boolean;
}

export interface MealPlan {
  id: string;
  mealTime: string;
  title: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  items: string[];
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  period: string;
  tagline: string;
  popular?: boolean;
  features: string[];
}

export const INITIAL_USER: UserProfile = {
  name: 'Aarav Sharma',
  age: 26,
  weightKg: 76,
  heightCm: 178,
  goal: 'Muscle Gain',
  activityLevel: 'High',
  streakDays: 19,
  membershipTier: 'PRO ATHLETE',
};

export const INITIAL_WORKOUTS: WorkoutLog[] = [
  {
    id: 'w1',
    day: 'Monday',
    exercise: 'Incline Dumbbell Press',
    sets: '4 Sets × 10 Reps',
    weight: '32 kg',
    calories: 240,
    completed: true,
  },
  {
    id: 'w2',
    day: 'Tuesday',
    exercise: 'Barbell Back Squat',
    sets: '4 Sets × 8 Reps',
    weight: '110 kg',
    calories: 320,
    completed: true,
  },
  {
    id: 'w3',
    day: 'Wednesday',
    exercise: 'Weighted Pull-Ups & Rows',
    sets: '4 Sets × 12 Reps',
    weight: 'Body + 15 kg',
    calories: 270,
    completed: false,
  },
  {
    id: 'w4',
    day: 'Friday',
    exercise: 'Deadlift & Farmer Carry',
    sets: '3 Sets × 6 Reps',
    weight: '140 kg',
    calories: 360,
    completed: false,
  },
];

export const DIET_PLANS_BY_GOAL: Record<UserProfile['goal'], MealPlan[]> = {
  'Muscle Gain': [
    {
      id: 'm1',
      mealTime: '08:00 AM • Breakfast',
      title: 'Anabolic Oats & Egg White Stack',
      calories: 620,
      protein: 44,
      carbs: 68,
      fats: 16,
      items: ['80g Rolled Oats with Whey', '6 Egg Whites + 2 Whole Eggs', '1 Banana & Chia Seeds'],
    },
    {
      id: 'm2',
      mealTime: '01:30 PM • Lunch',
      title: 'Grilled Chicken & Jasmine Rice Bowl',
      calories: 760,
      protein: 56,
      carbs: 85,
      fats: 18,
      items: ['220g Herb Grilled Chicken Breast', '200g Cooked Jasmine Rice', 'Steamed Broccoli & Olive Oil'],
    },
    {
      id: 'm3',
      mealTime: '05:30 PM • Pre-Workout',
      title: 'Explosive Energy Fuel',
      calories: 340,
      protein: 24,
      carbs: 48,
      fats: 5,
      items: ['2 Sourdough Toasts + Honey', '1 Scoop Isolate Protein', 'Black Espresso'],
    },
    {
      id: 'm4',
      mealTime: '09:00 PM • Dinner',
      title: 'Seared Salmon & Sweet Potato',
      calories: 680,
      protein: 46,
      carbs: 52,
      fats: 28,
      items: ['200g Atlantic Salmon Fillet', '180g Roasted Sweet Potato', 'Avocado & Spinach Salad'],
    },
  ],
  'Fat Loss': [
    {
      id: 'f1',
      mealTime: '08:30 AM • Breakfast',
      title: 'High-Protein Greek Scramble',
      calories: 410,
      protein: 42,
      carbs: 22,
      fats: 15,
      items: ['5 Egg Whites + 1 Whole Egg', '150g Low-Fat Greek Yogurt', 'Handful of Blueberries'],
    },
    {
      id: 'f2',
      mealTime: '01:30 PM • Lunch',
      title: 'Lean Turkey & Quinoa Power Salad',
      calories: 520,
      protein: 48,
      carbs: 42,
      fats: 14,
      items: ['200g Lean Turkey / Chicken', '100g Cooked Quinoa', 'Mixed Greens, Cucumber & Lemon'],
    },
    {
      id: 'f3',
      mealTime: '05:30 PM • Pre-Workout',
      title: 'Clean Metabolic Boost',
      calories: 220,
      protein: 26,
      carbs: 20,
      fats: 3,
      items: ['1 Scoop Whey Isolate in Water', '1 Green Apple'],
    },
    {
      id: 'f4',
      mealTime: '08:45 PM • Dinner',
      title: 'Grilled Paneer / Tofu & Stir-Fry Veggies',
      calories: 480,
      protein: 38,
      carbs: 24,
      fats: 22,
      items: ['180g Grilled Tofu or Low-Fat Paneer', 'Bell Peppers, Zucchini & Asparagus', '1 tsp Sesame Oil'],
    },
  ],
  'Athletic Endurance': [
    {
      id: 'e1',
      mealTime: '07:30 AM • Breakfast',
      title: 'Endurance Carb-Load Smoothie & Toast',
      calories: 590,
      protein: 32,
      carbs: 84,
      fats: 12,
      items: ['Berry Banana Whey Smoothie', '2 Whole Grain Toasts with Peanut Butter'],
    },
    {
      id: 'e2',
      mealTime: '01:00 PM • Lunch',
      title: 'Mediterranean Pasta & Chicken',
      calories: 740,
      protein: 48,
      carbs: 92,
      fats: 18,
      items: ['180g Grilled Chicken', '220g Whole Wheat Pasta', 'Cherry Tomatoes & Basil'],
    },
    {
      id: 'e3',
      mealTime: '05:00 PM • Pre-Session',
      title: 'Glycogen Top-Up',
      calories: 310,
      protein: 15,
      carbs: 55,
      fats: 3,
      items: ['Rice Cakes with Jam', 'Electrolyte Hydration Mix'],
    },
    {
      id: 'e4',
      mealTime: '08:30 PM • Dinner',
      title: 'Recovery Cod & Brown Rice',
      calories: 610,
      protein: 44,
      carbs: 68,
      fats: 15,
      items: ['220g Baked White Fish', '180g Brown Rice', 'Roasted Carrots'],
    },
  ],
  'Strength & Power': [
    {
      id: 's1',
      mealTime: '08:00 AM • Breakfast',
      title: 'Heavy Lifter Steak & Eggs',
      calories: 710,
      protein: 52,
      carbs: 48,
      fats: 32,
      items: ['4 Whole Eggs', '150g Lean Sirloin / Chicken', '2 Sourdough Slices'],
    },
    {
      id: 's2',
      mealTime: '01:30 PM • Lunch',
      title: 'Double Protein Burrito Bowl',
      calories: 820,
      protein: 62,
      carbs: 88,
      fats: 22,
      items: ['240g Pulled Chicken', 'Black Beans & Cilantro Rice', 'Salsa & Guacamole'],
    },
    {
      id: 's3',
      mealTime: '05:30 PM • Pre-Workout',
      title: 'Creatine & Fast Carbs',
      calories: 360,
      protein: 28,
      carbs: 52,
      fats: 4,
      items: ['5g Creatine Monohydrate + Whey', '2 Bananas'],
    },
    {
      id: 's4',
      mealTime: '09:00 PM • Dinner',
      title: 'Herb Chicken & Mashed Potatoes',
      calories: 720,
      protein: 54,
      carbs: 72,
      fats: 20,
      items: ['230g Roast Chicken Thighs', '220g Garlic Mashed Potatoes', 'Green Beans'],
    },
  ],
};

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'BASIC CLUB',
    price: 39,
    period: '/month',
    tagline: 'Essential floor & cardio access for self-driven lifters.',
    features: [
      'Full 24/7 Gym Equipment Access',
      '1 Baseline Body Composition Scan',
      'Locker & Steam Shower Access',
      'GymFit Mobile Workout Logger',
    ],
  },
  {
    id: 'pro',
    name: 'PRO ATHLETE',
    price: 79,
    period: '/month',
    tagline: 'Complete training + personalized nutrition dashboard.',
    popular: true,
    features: [
      'Everything in Basic Club',
      'Unlimited HIIT, CrossFit & Strength Classes',
      'Personalized Macro & Diet Generator',
      '2 Private 1-on-1 Coaching Sessions/mo',
      'Recovery Lounge & Ice Bath Access',
    ],
  },
  {
    id: 'elite',
    name: 'ELITE 1-ON-1',
    price: 149,
    period: '/month',
    tagline: 'Dedicated head coach & weekly physique recalibration.',
    features: [
      'Everything in Pro Athlete',
      'Weekly 1-on-1 Personal Training',
      'Custom Supplement & Meal Blueprint',
      '24/7 Direct Coach WhatsApp Check-ins',
    ],
  },
];
