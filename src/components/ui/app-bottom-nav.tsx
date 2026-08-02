import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

function GardenIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22v-6" />
      <path d="M12 16c-3.5 0-6-2.5-6-6 0-3 2.5-5.5 6-7 3.5 1.5 6 4 6 7 0 3.5-2.5 6-6 6z" />
    </svg>
  );
}

function HistoryIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
      <path d="M12 7v5l4 2" />
    </svg>
  );
}

function FocusIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2h4" />
      <path d="M12 14v-4" />
      <circle cx="12" cy="14" r="8" />
    </svg>
  );
}

function ProfileIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

const NAV_ITEMS = [
  { id: "garden", label: "Garden", icon: GardenIcon },
  { id: "history", label: "History", icon: HistoryIcon },
  { id: "focus", label: "Focus", icon: FocusIcon },
  { id: "profile", label: "Profile", icon: ProfileIcon },
];

export interface AppBottomNavProps {
  activeItem?: string;
  mutedItem?: string;
}

export function AppBottomNav({ activeItem, mutedItem }: AppBottomNavProps) {
  const navigate = useNavigate();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 h-16 bg-[#121413]/85 backdrop-blur-lg border-t border-white/10">
      <div className="max-w-[440px] mx-auto h-full flex items-center justify-around">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeItem === id;
          const isMuted = mutedItem === id;
          const tone = isActive
            ? "text-[#6abf7a]"
            : isMuted
              ? "text-white/60"
              : "text-white/40";
          return (
            <button
              key={id}
              type="button"
              onClick={() => navigate(`/${id}`)}
              className="flex flex-col items-center justify-center gap-0.5 flex-1 h-full"
            >
              <span className={tone}>
                <Icon />
              </span>
              <span
                className={cn(
                  "text-label-sm",
                  isActive ? "text-[#6abf7a] font-medium" : tone,
                )}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
