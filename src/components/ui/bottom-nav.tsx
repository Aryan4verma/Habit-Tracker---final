import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BottomNavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  onClick?: () => void;
}

interface BottomNavProps extends React.HTMLAttributes<HTMLElement> {
  items: BottomNavItem[];
  activeItem: string;
  onItemClick?: (item: BottomNavItem) => void;
}

const BottomNav = React.forwardRef<HTMLElement, BottomNavProps>(
  ({ className, items, activeItem, onItemClick, ...props }, ref) => {
    return (
      <nav
        ref={ref}
        className={cn(
          "fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around",
          "h-16 bg-card/80 backdrop-blur-glass border-t border-outline/10",
          "safe-area-bottom",
          className,
        )}
        {...props}
      >
        {items.map((item) => {
          const isActive = item.id === activeItem;
          return (
            <motion.button
              key={item.id}
              onClick={() => {
                item.onClick?.();
                onItemClick?.(item);
              }}
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 flex-1 h-full",
                "transition-colors duration-150",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
              )}
              whileTap={{ scale: 0.92 }}
              transition={{ duration: 0.1 }}
            >
              <div className="relative">
                {isActive && (
                  <motion.div
                    layoutId="bottom-nav-indicator"
                    className="absolute -inset-2 rounded-full bg-primary/10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className={cn(
                  "relative z-10 w-5 h-5 flex items-center justify-center",
                  isActive ? "text-primary" : "text-onSurfaceVariant",
                )}>
                  {item.icon}
                </span>
              </div>
              <span className={cn(
                "text-label-sm",
                isActive ? "text-primary font-medium" : "text-onSurfaceVariant",
              )}>
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </nav>
    );
  },
);
BottomNav.displayName = "BottomNav";

export { BottomNav };
export type { BottomNavItem, BottomNavProps };
