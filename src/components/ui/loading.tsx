import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface LoadingProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg";
  label?: string;
  fullPage?: boolean;
}

const sizeMap = {
  sm: "w-5 h-5",
  md: "w-8 h-8",
  lg: "w-12 h-12",
};

const Loading = React.forwardRef<HTMLDivElement, LoadingProps>(
  ({ className, size = "md", label, fullPage, ...props }, ref) => {
    const content = (
      <div
        ref={ref}
        className={cn(
          "flex flex-col items-center justify-center gap-3",
          fullPage && "min-h-[60vh]",
          className,
        )}
        {...props}
      >
        <motion.div
          className={cn(
            "rounded-full border-2 border-outline/20 border-t-primary",
            sizeMap[size],
          )}
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        {label && (
          <p className="text-body-md text-onSurfaceVariant animate-pulse-soft">{label}</p>
        )}
      </div>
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
Loading.displayName = "Loading";

const Skeleton = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "animate-pulse-soft rounded-lg bg-surface-container-high",
        className,
      )}
      {...props}
    />
  ),
);
Skeleton.displayName = "Skeleton";

interface SkeletonCardProps {
  lines?: number;
}

const SkeletonCard: React.FC<SkeletonCardProps> = ({ lines = 3 }) => (
  <div className="rounded-xl bg-card p-4 shadow-card space-y-3">
    <Skeleton className="h-5 w-2/3" />
    {Array.from({ length: lines }).map((_, i) => (
      <Skeleton key={i} className={`h-3 w-${i === 0 ? "full" : i === 1 ? "5/6" : "4/6"}`} />
    ))}
  </div>
);

export { Loading, Skeleton, SkeletonCard };
