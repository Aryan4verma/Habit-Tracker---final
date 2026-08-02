import * as React from "react";
import { cn } from "@/lib/utils";

function ChevronLeftIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

export interface AppTopBarProps {
  title: string;
  onBack: () => void;
  right?: React.ReactNode;
  className?: string;
}

export function AppTopBar({ title, onBack, right, className }: AppTopBarProps) {
  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-30 bg-[#121413]/85 backdrop-blur-lg border-b border-white/5",
        className,
      )}
    >
      <div className="max-w-[440px] mx-auto flex items-center justify-between px-4 h-14">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="text-white/70 p-1 -ml-1"
        >
          <ChevronLeftIcon />
        </button>
        <h1 className="text-headline-sm text-white text-center truncate px-2">
          {title}
        </h1>
        <div className="w-8 flex items-center justify-end -mr-1">{right}</div>
      </div>
    </header>
  );
}
