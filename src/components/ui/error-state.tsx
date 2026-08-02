import * as React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./button";

interface ErrorStateProps
  extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    | "onAnimationStart"
    | "onAnimationEnd"
    | "onAnimationIteration"
    | "onDragStart"
    | "onDrag"
    | "onDragEnd"
  > {
  title?: string;
  message?: string;
  onRetry?: () => void;
  fullPage?: boolean;
}

const ErrorState = React.forwardRef<HTMLDivElement, ErrorStateProps>(
  ({ className, title = "Something went wrong", message = "An unexpected error occurred. Please try again.", onRetry, fullPage, ...props }, ref) => {
    const content = (
      <motion.div
        ref={ref}
        className={cn(
          "flex flex-col items-center justify-center text-center py-12 px-6",
          className,
        )}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        {...props}
      >
        <div className="mb-4 p-3 rounded-full bg-destructive/10 text-destructive">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h3 className="text-headline-sm text-onSurface mb-1">{title}</h3>
        <p className="text-body-md text-onSurfaceVariant max-w-sm mb-6">{message}</p>
        {onRetry && (
          <Button variant="secondary" size="md" onClick={onRetry}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
        )}
      </motion.div>
    );

    if (fullPage) {
      return (
        <div className="flex items-center justify-center min-h-[60vh] w-full">
          {content}
        </div>
      );
    }

    return content;
  },
);
ErrorState.displayName = "ErrorState";

export { ErrorState };
