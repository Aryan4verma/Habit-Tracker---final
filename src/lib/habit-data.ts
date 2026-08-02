export type ReminderKey = "morning" | "evening";

export const REMINDER_OPTIONS: Record<ReminderKey, { label: string; time: string }> = {
  morning: { label: "Morning Nudge", time: "07:30 AM" },
  evening: { label: "Evening Wind-down", time: "09:00 PM" },
};

export interface HabitFormValues {
  title: string;
  icon: string;
  color: string;
  category: string;
  reminder: ReminderKey;
  frequency: string;
  difficulty: string;
  goal: number;
  notes: string;
}

export type HabitPreset = HabitFormValues;

export const DEFAULT_HABIT_PRESET: HabitPreset = {
  title: "Morning Meditation",
  icon: "lotus",
  color: "#6abf7a",
  category: "Mindfulness",
  reminder: "morning",
  frequency: "Daily",
  difficulty: "Medium",
  goal: 30,
  notes: "Box breathing — 4s inhale, 4s hold, 4s exhale. Empty your mind and focus on your breath.",
};

export const HABIT_PRESETS: Record<string, HabitPreset> = {
  meditation: DEFAULT_HABIT_PRESET,
  reading: {
    title: "Read 20 Pages",
    icon: "book",
    color: "#e8d9a0",
    category: "Learning",
    reminder: "evening",
    frequency: "Daily",
    difficulty: "Easy",
    goal: 20,
    notes: "",
  },
  workout: {
    title: "Workout",
    icon: "gym",
    color: "#4a8c5c",
    category: "Fitness",
    reminder: "morning",
    frequency: "Weekdays",
    difficulty: "Hard",
    goal: 45,
    notes: "",
  },
  water: {
    title: "Drink Water",
    icon: "water",
    color: "#7dcc8c",
    category: "Health",
    reminder: "morning",
    frequency: "Daily",
    difficulty: "Easy",
    goal: 10,
    notes: "",
  },
};
