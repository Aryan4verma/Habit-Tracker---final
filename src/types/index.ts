export type ThemeMode = "light" | "dark";

export type PriorityLevel = "low" | "medium" | "high";

export type HabitFrequency = "daily" | "weekly" | "custom";

export type LogStatus = "completed" | "skipped" | "frozen";

export type SessionType = "focus" | "meditation";

export type TreeStage = "seed" | "sprout" | "sapling" | "young" | "mature" | "blooming";

export type ButtonVariant = "primary" | "secondary" | "tertiary" | "ghost" | "danger";

export type ButtonSize = "sm" | "md" | "lg";

export type CardVariant = "default" | "glass" | "outlined" | "elevated";

export type BadgeVariant = "default" | "primary" | "secondary" | "tertiary" | "success" | "warning" | "danger" | "outline";

export type EmptyStateAction = {
  label: string;
  onClick: () => void;
};
