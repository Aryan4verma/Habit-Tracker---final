export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Tables = {
  users: {
    Row: {
      id: string;
      name: string;
      email: string;
      avatar_url: string | null;
      created_at: string;
      updated_at: string;
    };
    Insert: {
      id: string;
      name: string;
      email: string;
      avatar_url?: string | null;
      created_at?: string;
      updated_at?: string;
    };
    Update: Partial<UsersRow>;
  };
  goals: {
    Row: {
      id: string;
      user_id: string;
      goal_name: string;
      is_selected: boolean;
      created_at: string;
    };
    Insert: {
      id?: string;
      user_id: string;
      goal_name: string;
      is_selected?: boolean;
      created_at?: string;
    };
    Update: Partial<GoalsRow>;
  };
  habits: {
    Row: {
      id: string;
      user_id: string;
      title: string;
      description: string | null;
      priority: "high" | "medium" | "low";
      growth_potential: number;
      frequency_type: "daily" | "weekly";
      is_active: boolean;
      created_at: string;
      updated_at: string;
    };
    Insert: {
      id?: string;
      user_id?: string;
      title: string;
      description?: string | null;
      priority?: "high" | "medium" | "low";
      growth_potential?: number;
      frequency_type?: "daily" | "weekly";
      is_active?: boolean;
      created_at?: string;
      updated_at?: string;
    };
    Update: Partial<HabitsRow>;
  };
  habit_logs: {
    Row: {
      id: string;
      user_id: string;
      habit_id: string;
      log_date: string;
      status_completed: boolean;
      status_skipped: boolean;
      status_frozen: boolean;
      growth_points_earned: number;
      notes: string | null;
    };
    Insert: {
      id?: string;
      user_id?: string;
      habit_id: string;
      log_date: string;
      status_completed?: boolean;
      status_skipped?: boolean;
      status_frozen?: boolean;
      growth_points_earned?: number;
      notes?: string | null;
    };
    Update: Partial<HabitLogsRow>;
  };
  freeze_tokens: {
    Row: {
      id: string;
      user_id: string;
      token_balance: number;
      earned_from: string | null;
      expires_at: string | null;
      created_at: string;
    };
    Insert: {
      id?: string;
      user_id?: string;
      token_balance?: number;
      earned_from?: string | null;
      expires_at?: string | null;
      created_at?: string;
    };
    Update: Partial<FreezeTokensRow>;
  };
  freeze_events: {
    Row: {
      id: string;
      user_id: string;
      habit_id: string;
      log_date: string;
      token_used: number;
      reason: string | null;
      created_at: string;
    };
    Insert: {
      id?: string;
      user_id?: string;
      habit_id: string;
      log_date: string;
      token_used?: number;
      reason?: string | null;
      created_at?: string;
    };
    Update: Partial<FreezeEventsRow>;
  };
  focus_sessions: {
    Row: {
      id: string;
      user_id: string;
      duration_minutes: number;
      completed: boolean;
      session_type: "focus" | "deep" | "break";
      created_at: string;
    };
    Insert: {
      id?: string;
      user_id?: string;
      duration_minutes: number;
      completed?: boolean;
      session_type?: "focus" | "deep" | "break";
      created_at?: string;
    };
    Update: Partial<FocusSessionsRow>;
  };
  meditation_sessions: {
    Row: {
      id: string;
      user_id: string;
      duration_minutes: number;
      completed: boolean;
      mood_before: number | null;
      mood_after: number | null;
      created_at: string;
    };
    Insert: {
      id?: string;
      user_id?: string;
      duration_minutes: number;
      completed?: boolean;
      mood_before?: number | null;
      mood_after?: number | null;
      created_at?: string;
    };
    Update: Partial<MeditationSessionsRow>;
  };
  tree_state: {
    Row: {
      id: string;
      user_id: string;
      tree_level: number;
      health_score: number;
      growth_score: number;
      decay_score: number;
      tree_style: string | null;
      updated_at: string;
    };
    Insert: {
      id?: string;
      user_id?: string;
      tree_level?: number;
      health_score?: number;
      growth_score?: number;
      decay_score?: number;
      tree_style?: string | null;
      updated_at?: string;
    };
    Update: Partial<TreeStateRow>;
  };
  weekly_summaries: {
    Row: {
      id: string;
      user_id: string;
      week_start: string;
      week_end: string;
      growth_points: number;
      completion_rate: number;
      deep_work_minutes: number;
      meditation_minutes: number;
      highlights_json: Json | null;
      created_at: string;
    };
    Insert: {
      id?: string;
      user_id?: string;
      week_start: string;
      week_end: string;
      growth_points?: number;
      completion_rate?: number;
      deep_work_minutes?: number;
      meditation_minutes?: number;
      highlights_json?: Json | null;
      created_at?: string;
    };
    Update: Partial<WeeklySummariesRow>;
  };
  notifications: {
    Row: {
      id: string;
      user_id: string;
      title: string;
      body: string | null;
      type: string;
      is_read: boolean;
      created_at: string;
    };
    Insert: {
      id?: string;
      user_id?: string;
      title: string;
      body?: string | null;
      type?: string;
      is_read?: boolean;
      created_at?: string;
    };
    Update: Partial<NotificationsRow>;
  };
  settings: {
    Row: {
      id: string;
      user_id: string;
      dark_mode_enabled: boolean;
      notifications_enabled: boolean;
      premium_enabled: boolean;
      sync_enabled: boolean;
      daily_reset_time: string;
      created_at: string;
    };
    Insert: {
      id?: string;
      user_id?: string;
      dark_mode_enabled?: boolean;
      notifications_enabled?: boolean;
      premium_enabled?: boolean;
      sync_enabled?: boolean;
      daily_reset_time?: string;
      created_at?: string;
    };
    Update: Partial<SettingsRow>;
  };
};

export type UsersRow = Tables["users"]["Row"];
export type UsersInsert = Tables["users"]["Insert"];
export type GoalsRow = Tables["goals"]["Row"];
export type HabitsRow = Tables["habits"]["Row"];
export type HabitLogsRow = Tables["habit_logs"]["Row"];
export type FreezeTokensRow = Tables["freeze_tokens"]["Row"];
export type FreezeEventsRow = Tables["freeze_events"]["Row"];
export type FocusSessionsRow = Tables["focus_sessions"]["Row"];
export type MeditationSessionsRow = Tables["meditation_sessions"]["Row"];
export type TreeStateRow = Tables["tree_state"]["Row"];
export type WeeklySummariesRow = Tables["weekly_summaries"]["Row"];
export type NotificationsRow = Tables["notifications"]["Row"];
export type SettingsRow = Tables["settings"]["Row"];
