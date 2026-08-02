import * as React from "react";
import { forwardRef, useImperativeHandle, useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";
import { cn } from "@/lib/utils";
import {
  REMINDER_OPTIONS,
  type HabitFormValues,
  type ReminderKey,
} from "@/lib/habit-data";

const ICONS = [
  { id: "lotus", label: "Lotus", Icon: LotusIcon },
  { id: "book", label: "Book", Icon: BookIcon },
  { id: "gym", label: "Gym", Icon: DumbbellIcon },
  { id: "water", label: "Water", Icon: DropletIcon },
  { id: "leaf", label: "Leaf", Icon: LeafIcon },
  { id: "heart", label: "Heart", Icon: HeartIcon },
  { id: "art", label: "Art", Icon: BrushIcon },
  { id: "star", label: "Star", Icon: StarIcon },
];

const COLORS = [
  "#6abf7a",
  "#5fae6d",
  "#e8d9a0",
  "#7dcc8c",
  "#4a8c5c",
  "#c5a8e8",
  "#e8a0a0",
  "#8aa08d",
];

const CATEGORIES = [
  "Fitness",
  "Mindfulness",
  "Learning",
  "Creativity",
  "Health",
  "Productivity",
];

const FREQUENCIES = ["Daily", "Weekdays", "Custom"];

const DIFFICULTIES = ["Easy", "Medium", "Hard"];

const GOAL_MIN = 5;
const GOAL_MAX = 120;
const GOAL_STEP = 5;

const DEFAULTS: HabitFormValues = {
  title: "",
  icon: "lotus",
  color: COLORS[0],
  category: "Mindfulness",
  reminder: "morning",
  frequency: "Daily",
  difficulty: "Medium",
  goal: 30,
  notes: "",
};

export interface HabitFormHandle {
  submit: () => Promise<boolean>;
}

export interface HabitFormProps {
  initial?: Partial<HabitFormValues>;
  onSubmit: (values: HabitFormValues) => Promise<unknown> | void;
  onDelete?: () => void;
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-label-sm text-white/60 uppercase tracking-widest mb-3">
      {children}
    </p>
  );
}

function Chip({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "px-6 py-2.5 rounded-full text-body-md transition-all duration-200 active:scale-[0.97]",
        selected
          ? "bg-[#6abf7a] text-[#0d1410] font-medium shadow-[0_0_14px_rgba(106,191,122,0.35)]"
          : "border border-white/15 text-white/70 hover:border-white/30",
      )}
    >
      {children}
    </button>
  );
}

export const HabitForm = forwardRef<HabitFormHandle, HabitFormProps>(
  ({ initial, onSubmit, onDelete }, ref) => {
    const [values, setValues] = useState<HabitFormValues>(() => ({
      ...DEFAULTS,
      ...initial,
    }));
    const [error, setError] = useState<string | null>(null);
    const [deleteArmed, setDeleteArmed] = useState(false);

    const selectedIcon = ICONS.find((i) => i.id === values.icon) ?? ICONS[0];
    const previewTitle = values.title.trim() || "Morning Meditation";

    const submit = async (): Promise<boolean> => {
      if (values.title.trim().length < 2) {
        setError("Please enter a habit title");
        return false;
      }
      setError(null);
      try {
        await onSubmit(values);
        return true;
      } catch (err) {
        setError(
          err && typeof err === "object" && "message" in err
            ? String((err as { message: unknown }).message)
            : "Could not save the habit. Please try again.",
        );
        return false;
      }
    };

    useImperativeHandle(ref, () => ({ submit }));

    const handleDelete = () => {
      if (deleteArmed) {
        onDelete?.();
      } else {
        setDeleteArmed(true);
        window.setTimeout(() => setDeleteArmed(false), 4000);
      }
    };

    return (
      <motion.div
        className="w-full"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={fadeUp}>
          <GlassCard className="flex items-center gap-4">
            <span
              className="w-12 h-12 rounded-full flex items-center justify-center text-white shrink-0"
              style={{ backgroundColor: values.color }}
            >
              <selectedIcon.Icon />
            </span>
            <div className="flex-1 min-w-0">
              <h2 className="text-body-lg text-white font-medium truncate">
                {previewTitle}
              </h2>
              <p className="text-label-sm text-white/50 uppercase tracking-widest mt-0.5">
                {values.category}
              </p>
            </div>
            <span className="text-label-sm text-white/50 whitespace-nowrap">
              {values.frequency} · {REMINDER_OPTIONS[values.reminder].time}
            </span>
          </GlassCard>
        </motion.div>

        <motion.section variants={fadeUp} className="mt-7">
          <FieldLabel>Habit Title</FieldLabel>
          <input
            type="text"
            value={values.title}
            onChange={(e) => {
              setValues((v) => ({ ...v, title: e.target.value }));
              if (error) setError(null);
            }}
            placeholder="e.g. Morning Meditation"
            className={cn(
              "w-full rounded-xl bg-white/[0.04] border px-4 py-3.5 text-body-md text-white placeholder:text-white/30 focus:outline-none transition-colors",
              error
                ? "border-[#e74c3c]/60"
                : "border-white/10 focus:border-[#6abf7a]/50",
            )}
          />
          {error && (
            <p className="text-label-sm text-[#e74c3c] mt-2">{error}</p>
          )}
        </motion.section>

        <motion.section variants={fadeUp} className="mt-7">
          <FieldLabel>Icon</FieldLabel>
          <div className="grid grid-cols-4 gap-x-3 gap-y-4">
            {ICONS.map(({ id, label, Icon }) => {
              const selected = id === values.icon;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setValues((v) => ({ ...v, icon: id }))}
                  className="flex flex-col items-center gap-1.5"
                >
                  <span
                    className={cn(
                      "w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 active:scale-95",
                      selected
                        ? "bg-[#6abf7a] text-[#0d1410] shadow-[0_0_12px_rgba(106,191,122,0.35)]"
                        : "bg-white/[0.04] border border-white/10 text-white/70 hover:border-white/30",
                    )}
                  >
                    <Icon />
                  </span>
                  <span
                    className={cn(
                      "text-label-sm",
                      selected ? "text-[#6abf7a]" : "text-white/50",
                    )}
                  >
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.section>

        <motion.section variants={fadeUp} className="mt-7">
          <FieldLabel>Color</FieldLabel>
          <div className="flex items-center gap-3">
            {COLORS.map((c) => {
              const selected = c === values.color;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setValues((v) => ({ ...v, color: c }))}
                  aria-label={`Select color ${c}`}
                  className={cn(
                    "w-7 h-7 rounded-full transition-all duration-200",
                    selected && "ring-2 ring-white scale-110",
                  )}
                  style={{ backgroundColor: c }}
                />
              );
            })}
          </div>
        </motion.section>

        <motion.section variants={fadeUp} className="mt-7">
          <FieldLabel>Category</FieldLabel>
          <div className="flex flex-wrap gap-2.5">
            {CATEGORIES.map((c) => (
              <Chip
                key={c}
                selected={c === values.category}
                onClick={() => setValues((v) => ({ ...v, category: c }))}
              >
                {c}
              </Chip>
            ))}
          </div>
        </motion.section>

        <motion.section variants={fadeUp} className="mt-7">
          <FieldLabel>Reminder</FieldLabel>
          <button
            type="button"
            onClick={() =>
              setValues((v) => ({
                ...v,
                reminder:
                  v.reminder === "morning"
                    ? ("evening" as ReminderKey)
                    : ("morning" as ReminderKey),
              }))
            }
            className="w-full"
          >
            <GlassCard padded={false} className="px-4 py-3.5 flex items-center gap-3">
              <span className="text-[#6abf7a]">
                <BellIcon />
              </span>
              <span className="flex-1 text-left text-body-md text-white/80">
                {REMINDER_OPTIONS[values.reminder].label}
              </span>
              <span className="text-body-sm text-white/50">
                {REMINDER_OPTIONS[values.reminder].time}
              </span>
              <span className="text-white/40">
                <ChevronRightIcon />
              </span>
            </GlassCard>
          </button>
        </motion.section>

        <motion.section variants={fadeUp} className="mt-7">
          <FieldLabel>Frequency</FieldLabel>
          <div className="flex flex-wrap gap-2.5">
            {FREQUENCIES.map((f) => (
              <Chip
                key={f}
                selected={f === values.frequency}
                onClick={() => setValues((v) => ({ ...v, frequency: f }))}
              >
                {f}
              </Chip>
            ))}
          </div>
        </motion.section>

        <motion.section variants={fadeUp} className="mt-7">
          <FieldLabel>Difficulty</FieldLabel>
          <div className="flex flex-wrap gap-2.5">
            {DIFFICULTIES.map((d) => (
              <Chip
                key={d}
                selected={d === values.difficulty}
                onClick={() => setValues((v) => ({ ...v, difficulty: d }))}
              >
                {d}
              </Chip>
            ))}
          </div>
        </motion.section>

        <motion.section variants={fadeUp} className="mt-7">
          <FieldLabel>Goal</FieldLabel>
          <GlassCard padded={false} className="px-6 py-4 flex items-center justify-between">
            <button
              type="button"
              onClick={() =>
                setValues((v) => ({
                  ...v,
                  goal: Math.max(GOAL_MIN, v.goal - GOAL_STEP),
                }))
              }
              aria-label="Decrease goal"
              className="w-10 h-10 rounded-full border border-white/15 text-white/70 flex items-center justify-center hover:border-[#6abf7a]/50 hover:text-[#6abf7a] transition-colors active:scale-95"
            >
              <MinusIcon />
            </button>
            <div className="flex items-baseline gap-1.5">
              <span
                key={values.goal}
                className="text-headline-md text-white tabular-nums"
              >
                {values.goal}
              </span>
              <span className="text-label-sm text-white/50 uppercase tracking-wider">
                Min
              </span>
            </div>
            <button
              type="button"
              onClick={() =>
                setValues((v) => ({
                  ...v,
                  goal: Math.min(GOAL_MAX, v.goal + GOAL_STEP),
                }))
              }
              aria-label="Increase goal"
              className="w-10 h-10 rounded-full border border-white/15 text-white/70 flex items-center justify-center hover:border-[#6abf7a]/50 hover:text-[#6abf7a] transition-colors active:scale-95"
            >
              <PlusIcon />
            </button>
          </GlassCard>
        </motion.section>

        <motion.section variants={fadeUp} className="mt-7">
          <FieldLabel>Notes</FieldLabel>
          <textarea
            value={values.notes}
            onChange={(e) => setValues((v) => ({ ...v, notes: e.target.value }))}
            placeholder="Add a note or technique (optional)"
            rows={3}
            className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3.5 text-body-md text-white/75 placeholder:text-white/30 focus:outline-none focus:border-[#6abf7a]/50 transition-colors resize-none"
          />
        </motion.section>

        {onDelete && (
          <motion.section variants={fadeUp} className="mt-10">
            <button
              type="button"
              onClick={handleDelete}
              className={cn(
                "w-full flex items-center justify-center gap-2 h-12 rounded-xl border text-body-md transition-colors",
                deleteArmed
                  ? "border-red-400/70 bg-red-500/20 text-red-200"
                  : "border-red-400/40 text-red-300",
              )}
            >
              <TrashIcon />
              {deleteArmed ? "Tap to confirm" : "Delete Habit"}
            </button>
          </motion.section>
        )}
      </motion.div>
    );
  },
);
HabitForm.displayName = "HabitForm";

function LotusIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21s-6-2.5-7.5-7C3.2 9.7 6.2 6 9 7.5c.7.4 1.1 1.2 1 2C7.5 12 9.6 15.5 12 18" />
      <path d="M12 21s6-2.5 7.5-7c1.3-4.3-1.7-8-4.5-6.5-.7.4-1.1 1.2-1 2 2.5 2.5.4 6-2 8.5" />
      <path d="M12 6.5c0-1.5 1-2.5 2.5-2.5S17 5 17 6.5c0 1.4-1.1 2.4-2.5 2.4S12 8 12 6.5z" />
      <path d="M12 6.5C12 5 11 4 9.5 4S7 5 7 6.5c0 1.4 1.1 2.4 2.5 2.4S12 8 12 6.5z" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}

function DumbbellIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.4 14.4 9.6 9.6" />
      <path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z" />
      <path d="m21.5 21.5-1.4-1.4" />
      <path d="M3.9 3.9 2.5 2.5" />
      <path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z" />
    </svg>
  );
}

function DropletIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
    </svg>
  );
}

function LeafIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

function BrushIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9.06 11.9 8.07-8.06a2.85 2.83 0 1 1 4.03 4.03l-8.06 8.08" />
      <path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function MinusIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M5 12h14" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6h18" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  );
}
