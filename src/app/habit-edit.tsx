import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { AppTopBar } from "@/components/ui/app-top-bar";
import { HabitForm, type HabitFormHandle } from "@/components/habits/habit-form";
import { deleteHabit, getHabit, getSessionUser, updateHabit } from "@/lib/api";
import type { HabitFormValues } from "@/lib/habit-data";
import { habitFormToInput } from "@/app/habit-new";

function habitToFormValues(habit: {
  title: string;
  description: string | null;
  priority: "high" | "medium" | "low";
  frequency_type: "daily" | "weekly";
  growth_potential: number;
}): Partial<HabitFormValues> {
  return {
    title: habit.title,
    notes: habit.description ?? "",
    difficulty:
      habit.priority === "high" ? "Hard" : habit.priority === "low" ? "Easy" : "Medium",
    frequency: habit.frequency_type === "weekly" ? "Custom" : "Daily",
    goal: Math.min(120, Math.max(5, habit.growth_potential * 12)),
  };
}

export default function HabitEditPage() {
  const navigate = useNavigate();
  const { habitId } = useParams<{ habitId: string }>();
  const formRef = useRef<HabitFormHandle>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [initial, setInitial] = useState<Partial<HabitFormValues> | undefined>(undefined);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const user = await getSessionUser();
      if (!user) {
        navigate("/login", { replace: true });
        return;
      }
      if (!habitId) {
        navigate("/garden", { replace: true });
        return;
      }
      try {
        const habit = await getHabit(habitId);
        if (!habit) {
          navigate("/garden", { replace: true });
          return;
        }
        if (!cancelled) {
          setInitial(habitToFormValues(habit));
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setLoadError(
            err && typeof err === "object" && "message" in err
              ? String((err as { message: unknown }).message)
              : "Could not load this habit.",
          );
          setLoading(false);
        }
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [habitId, navigate]);

  const handleSave = () => {
    if (saving) return;
    setSaving(true);
    formRef.current?.submit();
  };

  if (loading) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-[#121413]">
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% -20%, #1a2e21 0%, #121413 70%)",
          }}
        />
        <motion.div
          className="relative w-8 h-8 rounded-full border-2 border-white/15 border-t-[#6abf7a]"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        <p className="relative text-body-md text-white/50 mt-4">
          Loading habit…
        </p>
      </div>
    );
  }

  if (loadError || !initial) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-[#121413] px-6">
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% -20%, #1a2e21 0%, #121413 70%)",
          }}
        />
        <p className="relative text-body-md text-destructive text-center">
          {loadError || "Could not load this habit."}
        </p>
        <button
          type="button"
          onClick={() => navigate("/garden")}
          className="relative mt-6 text-label-md text-[#6abf7a] uppercase tracking-wider"
        >
          Back to Garden
        </button>
      </div>
    );
  }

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
        title="Edit Habit"
        onBack={() => navigate(`/habits/${habitId ?? "meditation"}`)}
        right={
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 text-label-md text-[#6abf7a] font-medium px-1 disabled:opacity-60"
          >
            {saving && (
              <motion.span
                className="w-4 h-4 rounded-full border-2 border-[#6abf7a]/30 border-t-[#6abf7a]"
                animate={{ rotate: 360 }}
                transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
              />
            )}
            Save Changes
          </button>
        }
      />

      <main className="relative z-10 flex-1 pt-20 px-6 pb-16 w-full max-w-[440px] mx-auto">
        <HabitForm
          ref={formRef}
          initial={initial}
          onSubmit={async (values) => {
            await updateHabit(habitId as string, habitFormToInput(values));
            navigate(`/habits/${habitId}`, { replace: true });
          }}
          onDelete={async () => {
            await deleteHabit(habitId as string);
            navigate("/garden", { replace: true });
          }}
        />
      </main>
    </div>
  );
}
