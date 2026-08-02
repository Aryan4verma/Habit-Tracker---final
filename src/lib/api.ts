import { supabase } from "./supabase";
import type {
  HabitsRow,
  HabitLogsRow,
  FreezeTokensRow,
  FreezeEventsRow,
  FocusSessionsRow,
  MeditationSessionsRow,
  TreeStateRow,
  WeeklySummariesRow,
  NotificationsRow,
  SettingsRow,
  GoalsRow,
  UsersRow,
} from "@/types/database";

export type AuthUser = {
  id: string;
  email: string;
};

export type HabitLogStatus = "completed" | "skipped" | "frozen";

export function getErrorMessage(error: unknown, fallback = "Something went wrong. Please try again."): string {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message: unknown }).message);
  }
  return fallback;
}

export function getAuthErrorMessage(error: unknown, fallback = "Authentication failed. Please try again."): string {
  if (error && typeof error === "object") {
    const e = error as { code?: string; message?: string };
    const code = e.code ?? "";
    const message = e.message ?? "";
    if (code.includes("rate_limit")) {
      return "Too many signup attempts from this network. Please wait a few minutes and try again.";
    }
    if (code === "user_already_exists" || code === "user_repeated_signup") {
      return "An account with this email already exists. Try logging in instead.";
    }
    if (code === "provider_is_not_enabled" || /provider is not enabled/i.test(message)) {
      return "Google sign-in isn't enabled on this project yet. Use email and password for now.";
    }
    if (message) return message;
  }
  return fallback;
}

function toLocalISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function todayISO(): string {
  return toLocalISODate(new Date());
}

export function addDaysISO(date: Date, days: number): string {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return toLocalISODate(next);
}

// ---------------------------------------------------------------- Auth

export async function getSessionUser(): Promise<AuthUser | null> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.user) return null;
  return { id: session.user.id, email: session.user.email ?? "" };
}

export async function signInWithPassword(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function signUpWithName(email: string, password: string, name: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { name } },
  });
  if (error) throw error;
  return data;
}

export async function signInWithGoogle() {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${window.location.origin}/login`,
    },
  });
  if (error) throw error;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function sendPasswordReset(email: string) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/forgot-password`,
  });
  if (error) throw error;
}

// ---------------------------------------------------------------- Profile

export async function getProfile(userId: string): Promise<UsersRow | null> {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("id", userId)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function updateProfile(userId: string, patch: { name?: string; avatar_url?: string | null }) {
  const { data, error } = await supabase
    .from("users")
    .update(patch)
    .eq("id", userId)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ---------------------------------------------------------------- Goals

export async function getGoals(): Promise<GoalsRow[]> {
  const { data, error } = await supabase
    .from("goals")
    .select("*")
    .order("created_at", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function createGoal(goalName: string): Promise<GoalsRow> {
  const { data, error } = await supabase
    .from("goals")
    .insert({ goal_name: goalName })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function setSelectedGoal(goalId: string): Promise<GoalsRow> {
  const { error: clearError } = await supabase
    .from("goals")
    .update({ is_selected: false })
    .eq("is_selected", true);
  if (clearError) throw clearError;
  const { data, error } = await supabase
    .from("goals")
    .update({ is_selected: true })
    .eq("id", goalId)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteGoal(goalId: string) {
  const { error } = await supabase.from("goals").delete().eq("id", goalId);
  if (error) throw error;
}

// ---------------------------------------------------------------- Habits

export async function getHabits(includeInactive = false): Promise<HabitsRow[]> {
  let query = supabase.from("habits").select("*");
  if (!includeInactive) query = query.eq("is_active", true);
  const { data, error } = await query.order("created_at", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function getHabit(habitId: string): Promise<HabitsRow | null> {
  const { data, error } = await supabase
    .from("habits")
    .select("*")
    .eq("id", habitId)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export type NewHabitInput = {
  title: string;
  description?: string | null;
  priority?: "high" | "medium" | "low";
  growth_potential?: number;
  frequency_type?: "daily" | "weekly";
};

export async function createHabit(input: NewHabitInput): Promise<HabitsRow> {
  const { data, error } = await supabase
    .from("habits")
    .insert(input)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateHabit(habitId: string, patch: Partial<NewHabitInput>) {
  const { data, error } = await supabase
    .from("habits")
    .update(patch)
    .eq("id", habitId)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteHabit(habitId: string) {
  const { error } = await supabase.from("habits").delete().eq("id", habitId);
  if (error) throw error;
}

// ---------------------------------------------------------------- Habit logs

export async function createHabitLog(
  habitId: string,
  logDate: string,
  status: HabitLogStatus,
  notes?: string | null,
) {
  const { data, error } = await supabase.rpc("create_habit_log", {
    p_habit_id: habitId,
    p_log_date: logDate,
    p_status: status,
    p_notes: notes ?? null,
  });
  if (error) throw error;
  return data as HabitLogsRow;
}

export async function updateHabitLog(
  logId: string,
  status: HabitLogStatus,
  notes?: string | null,
) {
  const { data, error } = await supabase.rpc("update_habit_log", {
    p_log_id: logId,
    p_status: status,
    p_notes: notes ?? null,
  });
  if (error) throw error;
  return data as HabitLogsRow;
}

export async function getLogsForDate(logDate: string): Promise<HabitLogsRow[]> {
  const { data, error } = await supabase
    .from("habit_logs")
    .select("*")
    .eq("log_date", logDate);
  if (error) throw error;
  return data ?? [];
}

export async function getLogsForHabit(habitId: string): Promise<HabitLogsRow[]> {
  const { data, error } = await supabase
    .from("habit_logs")
    .select("*")
    .eq("habit_id", habitId)
    .order("log_date", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

// ---------------------------------------------------------------- History

export type CalendarEntry = {
  log_date: string;
  habit_id: string;
  status: string;
  growth_points_earned: number;
};

export type TreeHistoryEntry = {
  log_date: string;
  growth_points: number;
  completions: number;
  skips: number;
  freezes: number;
};

export async function getHistoryCalendar(start: string, end: string): Promise<CalendarEntry[]> {
  const { data, error } = await supabase.rpc("get_history_calendar", {
    p_start: start,
    p_end: end,
  });
  if (error) throw error;
  return (data ?? []) as CalendarEntry[];
}

export async function getTreeHistory(days: number): Promise<TreeHistoryEntry[]> {
  const { data, error } = await supabase.rpc("get_tree_history", { p_days: days });
  if (error) throw error;
  return (data ?? []) as TreeHistoryEntry[];
}

// ---------------------------------------------------------------- Freeze

export async function getFreezeBalance(): Promise<FreezeTokensRow | null> {
  const { data, error } = await supabase
    .from("freeze_tokens")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function applyFreeze(habitId: string, logDate: string, reason?: string | null) {
  const { data, error } = await supabase.rpc("apply_freeze", {
    p_habit_id: habitId,
    p_log_date: logDate,
    p_reason: reason ?? null,
  });
  if (error) throw error;
  return data as FreezeEventsRow;
}

export async function getFreezeEvents(): Promise<FreezeEventsRow[]> {
  const { data, error } = await supabase
    .from("freeze_events")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

// ---------------------------------------------------------------- Tree

export async function getTreeState(): Promise<TreeStateRow | null> {
  const { data, error } = await supabase
    .from("tree_state")
    .select("*")
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function updateTreeState(growthDelta: number, decayDelta: number) {
  const { data, error } = await supabase.rpc("update_tree_state", {
    p_growth_delta: growthDelta,
    p_decay_delta: decayDelta,
  });
  if (error) throw error;
  return data as TreeStateRow;
}

// ---------------------------------------------------------------- Sessions

export async function createFocusSession(durationMinutes: number, sessionType: "focus" | "deep" | "break") {
  const { data, error } = await supabase
    .from("focus_sessions")
    .insert({ duration_minutes: durationMinutes, completed: true, session_type: sessionType })
    .select()
    .single();
  if (error) throw error;
  return data as FocusSessionsRow;
}

export async function getFocusSessions(limit = 50): Promise<FocusSessionsRow[]> {
  const { data, error } = await supabase
    .from("focus_sessions")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data ?? [];
}

export async function createMeditationSession(
  durationMinutes: number,
  moodBefore?: number | null,
  moodAfter?: number | null,
) {
  const { data, error } = await supabase
    .from("meditation_sessions")
    .insert({
      duration_minutes: durationMinutes,
      completed: true,
      mood_before: moodBefore ?? null,
      mood_after: moodAfter ?? null,
    })
    .select()
    .single();
  if (error) throw error;
  return data as MeditationSessionsRow;
}

export async function getMeditationSessions(limit = 50): Promise<MeditationSessionsRow[]> {
  const { data, error } = await supabase
    .from("meditation_sessions")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data ?? [];
}

// ---------------------------------------------------------------- Summaries

export async function getWeeklySummary(weekStart: string): Promise<WeeklySummariesRow | null> {
  const { data, error } = await supabase
    .from("weekly_summaries")
    .select("*")
    .eq("week_start", weekStart)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function getWeeklySummaries(limit = 12): Promise<WeeklySummariesRow[]> {
  const { data, error } = await supabase
    .from("weekly_summaries")
    .select("*")
    .order("week_start", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data ?? [];
}

export async function generateWeeklySummary(weekStart: string) {
  const { data, error } = await supabase.rpc("generate_weekly_summary", {
    p_week_start: weekStart,
  });
  if (error) throw error;
  return data as WeeklySummariesRow;
}

// ---------------------------------------------------------------- Notifications

export async function getNotifications(): Promise<NotificationsRow[]> {
  const { data, error } = await supabase
    .from("notifications")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function markNotificationRead(notificationId: string) {
  const { error } = await supabase
    .from("notifications")
    .update({ is_read: true })
    .eq("id", notificationId);
  if (error) throw error;
}

export async function markAllNotificationsRead() {
  const { error } = await supabase
    .from("notifications")
    .update({ is_read: true })
    .eq("is_read", false);
  if (error) throw error;
}

export async function deleteNotification(notificationId: string) {
  const { error } = await supabase
    .from("notifications")
    .delete()
    .eq("id", notificationId);
  if (error) throw error;
}

// ---------------------------------------------------------------- Settings

export async function getSettings(): Promise<SettingsRow | null> {
  const { data, error } = await supabase
    .from("settings")
    .select("*")
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function updateSettings(patch: Partial<SettingsRow>) {
  const { data, error } = await supabase
    .from("settings")
    .update(patch)
    .select()
    .single();
  if (error) throw error;
  return data as SettingsRow;
}

// ---------------------------------------------------------------- Avatar storage

export async function uploadAvatar(userId: string, file: File): Promise<string> {
  const path = `${userId}/${crypto.randomUUID()}.${file.name.split(".").pop() ?? "png"}`;
  const { error } = await supabase.storage
    .from("avatars")
    .upload(path, file, { cacheControl: "3600", upsert: false });
  if (error) throw error;
  return `${path}`;
}
