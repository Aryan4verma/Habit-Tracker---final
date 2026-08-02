const DEMO_SESSION_KEY = "zenith_demo_session";

export type DemoUser = {
  name: string;
  email: string;
  role: "guest" | "member";
  signedInAt: string;
};

export function createDemoSession(user: Partial<DemoUser>): DemoUser {
  const demoUser: DemoUser = {
    name: user.name?.trim() || "Guest",
    email: user.email?.trim() || "guest@zenith.local",
    role: "guest",
    signedInAt: new Date().toISOString(),
  };
  localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(demoUser));
  return demoUser;
}

export function getDemoSession(): DemoUser | null {
  const raw = localStorage.getItem(DEMO_SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as DemoUser;
  } catch {
    return null;
  }
}

export function signOutDemo(): void {
  localStorage.removeItem(DEMO_SESSION_KEY);
}
