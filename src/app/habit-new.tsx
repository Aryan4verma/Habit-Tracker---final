import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { AppTopBar } from "@/components/ui/app-top-bar";
import { HabitForm, type HabitFormHandle } from "@/components/habits/habit-form";
import { createHabit, type NewHabitInput } from "@/lib/api";
import type { HabitFormValues } from "@/lib/habit-data";

export function habitFormToInput(values: HabitFormValues): NewHabitInput {
  return {
    title: values.title.trim(),
    description: values.notes.trim() || null,
    priority:
      values.difficulty === "Easy" ? "low" : values.difficulty === "Hard" ? "high" : "medium",
    growth_potential: Math.min(10, Math.max(1, Math.round(values.goal / 12))),
    frequency_type: values.frequency === "Custom" ? "weekly" : "daily",
  };
}

export default function HabitNewPage() {
  const navigate = useNavigate();
  const formRef = useRef<HabitFormHandle>(null);

  const handleSubmit = async (values: HabitFormValues) => {
    const habit = await createHabit(habitFormToInput(values));
    navigate(`/habits/${habit.id}`, { replace: true });
  };

  return (
    <div className="fixed inset-0 flex flex-col bg-[#121413] select-none overflow-y-auto">
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% -20%, #1a2e21 0%, #121413 70%)",
        }}
      />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-lg aspect-square bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <AppTopBar
        title="New Habit"
        onBack={() => navigate("/garden")}
        right={
          <button
            type="button"
            onClick={() => {
              formRef.current?.submit();
            }}
            className="text-label-md text-[#6abf7a] font-medium px-1"
          >
            Save
          </button>
        }
      />

      <main className="relative z-10 flex-1 pt-20 px-6 pb-16 w-full max-w-[440px] mx-auto">
        <HabitForm ref={formRef} onSubmit={handleSubmit} />
      </main>
    </div>
  );
}
