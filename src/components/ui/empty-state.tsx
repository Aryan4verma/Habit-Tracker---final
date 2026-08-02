import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import type { EmptyStateAction } from "@/types";

interface EmptyStateProps
  extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    | "onAnimationStart"
    | "onAnimationEnd"
    | "onAnimationIteration"
    | "onDragStart"
    | "onDrag"
    | "onDragEnd"
  > {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: EmptyStateAction;
}

const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ className, icon, title, description, action, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        className={cn(
          "flex flex-col items-center justify-center text-center py-16 px-6",
          className,
        )}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        {...props}
      >
        {icon && (
          <div className="mb-4 text-onSurfaceVariant/40">
            {icon}
          </div>
        )}
        <h3 className="text-headline-sm text-onSurface mb-1">{title}</h3>
        {description && (
          <p className="text-body-md text-onSurfaceVariant max-w-xs mb-6">{description}</p>
        )}
        {action && (
          <Button variant="primary" size="md" onClick={action.onClick}>
            {action.label}
          </Button>
        )}
      </motion.div>
    );
  },
);
EmptyState.displayName = "EmptyState";

export { EmptyState };
