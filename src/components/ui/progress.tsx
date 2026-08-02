import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProgressProps extends React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> {
  indicatorClassName?: string;
  animated?: boolean;
  showValue?: boolean;
  value?: number;
  max?: number;
}

const Progress = React.forwardRef<React.ElementRef<typeof ProgressPrimitive.Root>, ProgressProps>(
  ({ className, indicatorClassName, animated = true, showValue, value = 0, max = 100, ...props }, ref) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
    return (
      <div className="flex items-center gap-2">
        <ProgressPrimitive.Root
          ref={ref}
          className={cn(
            "relative h-2 w-full overflow-hidden rounded-full bg-surface-container-high",
            className,
          )}
          {...props}
        >
          <motion.div
            className={cn(
              "h-full w-full rounded-full bg-primary transition-colors",
              indicatorClassName,
            )}
            initial={animated ? { width: 0 } : undefined}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          />
        </ProgressPrimitive.Root>
        {showValue && (
          <span className="text-label-sm text-onSurfaceVariant min-w-[3ch] text-right tabular-nums">
            {Math.round(percentage)}%
          </span>
        )}
      </div>
    );
  },
);
Progress.displayName = "Progress";

export { Progress };
