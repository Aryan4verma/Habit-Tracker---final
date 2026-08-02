import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface SidebarItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  href?: string;
  badge?: string | number;
  onClick?: () => void;
}

interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
  items: SidebarItem[];
  activeItem: string;
  onItemClick?: (item: SidebarItem) => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  header?: React.ReactNode;
  footer?: React.ReactNode;
}

const Sidebar = React.forwardRef<HTMLElement, SidebarProps>(
  ({ className, items, activeItem, onItemClick, header, footer, ...props }, ref) => {
    return (
      <aside
        ref={ref}
        className={cn(
          "flex flex-col w-64 h-full bg-surface-container border-r border-outline/10",
          className,
        )}
        {...props}
      >
        {header && (
          <div className="px-4 py-5 border-b border-outline/10">{header}</div>
        )}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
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
                  "flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-body-md transition-all duration-150",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-onSurfaceVariant hover:bg-muted hover:text-onSurface",
                )}
                whileHover={{ x: 2 }}
                transition={{ duration: 0.15 }}
              >
                <span className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                  {item.icon}
                </span>
                <span className="flex-1 text-left truncate">{item.label}</span>
                {item.badge !== undefined && (
                  <span className="flex-shrink-0 flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-primary/10 text-label-sm text-primary">
                    {item.badge}
                  </span>
                )}
              </motion.button>
            );
          })}
        </nav>
        {footer && (
          <div className="p-3 border-t border-outline/10">{footer}</div>
        )}
      </aside>
    );
  },
);
Sidebar.displayName = "Sidebar";

export { Sidebar };
export type { SidebarItem, SidebarProps };
