import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { motion as motionTokens, treeGrowthTransition } from "@/styles/theme/motion";
import type { TreeStage } from "@/types";

interface TreeWidgetProps extends React.HTMLAttributes<HTMLDivElement> {
  stage: TreeStage;
  healthScore: number;
  growthScore: number;
  decayScore: number;
  treeStyle?: string;
}

const stageLabels: Record<TreeStage, string> = {
  seed: "Seed",
  sprout: "Sprout",
  sapling: "Sapling",
  young: "Young Tree",
  mature: "Mature Tree",
  blooming: "Blooming Tree",
};

const TreeWidget = React.forwardRef<HTMLDivElement, TreeWidgetProps>(
  ({ className, stage, healthScore, growthScore, decayScore, treeStyle = "default", ...props }, ref) => {
    const healthPercent = Math.min(Math.max(healthScore, 0), 100);

    return (
      <div
        ref={ref}
        className={cn(
          "flex flex-col items-center gap-4 p-6 rounded-xl bg-surface-container/50",
          className,
        )}
        {...props}
      >
        <div className="relative w-32 h-40 flex items-end justify-center">
          <motion.div
            className="relative"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={treeGrowthTransition}
          >
            <svg
              width="96"
              height="128"
              viewBox="0 0 96 128"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="overflow-visible"
            >
              <motion.path
                d={
                  stage === "seed"
                    ? "M48 128 L48 96 M48 96 Q48 80 48 72 Q48 64 48 56"
                    : stage === "sprout"
                    ? "M48 128 L48 88 Q48 72 52 60 Q56 48 50 40"
                    : stage === "sapling"
                    ? "M48 128 L48 80 Q48 60 54 44 Q60 28 50 16 M44 50 L38 44 M52 46 L60 40"
                    : stage === "young"
                    ? "M48 128 L48 72 Q46 52 52 36 Q58 20 48 12 M36 52 L24 44 M42 48 L30 36 M52 42 L64 32 M56 38 L68 26"
                    : stage === "mature"
                    ? "M48 128 L48 64 Q44 44 52 28 Q60 12 48 8 M32 48 L16 36 M38 42 L20 28 M44 38 L28 20 M52 34 L68 20 M56 28 L72 14 M60 22 L78 10"
                    : "M48 128 L48 56 Q42 36 50 20 Q58 8 48 4 M28 44 L8 28 M34 38 L14 20 M40 32 L20 12 M50 28 L68 14 M54 22 L74 8 M58 16 L80 4"
                }
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
                className="text-primary"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              />

              {(stage === "young" || stage === "mature" || stage === "blooming") && (
                <motion.circle
                  cx={stage === "blooming" ? 43 : 40}
                  cy={stage === "blooming" ? 10 : 14}
                  r={stage === "blooming" ? 10 : 8}
                  fill="currentColor"
                  className="text-secondary/60"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 0.6 }}
                  transition={{ delay: 0.6, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
              )}

              {stage === "blooming" && (
                <>
                  <motion.circle
                    cx="56"
                    cy="18"
                    r="6"
                    fill="currentColor"
                    className="text-secondary/40"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.8, duration: 0.4 }}
                  />
                  <motion.circle
                    cx="36"
                    cy="24"
                    r="5"
                    fill="currentColor"
                    className="text-accent/50"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.0, duration: 0.4 }}
                  />
                </>
              )}
            </svg>
          </motion.div>
        </div>

        <div className="text-center">
          <p className="text-label-sm text-onSurfaceVariant uppercase tracking-wider">
            {stageLabels[stage]}
          </p>
          <p className="text-label-sm text-onSurfaceVariant/60">
            Style: {treeStyle}
          </p>
        </div>

        <div className="w-full space-y-2">
          <div className="flex items-center justify-between text-label-sm">
            <span className="text-onSurfaceVariant">Health</span>
            <span className="text-onSurface tabular-nums">{healthPercent}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-surface-container-high overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-emerald-500"
              initial={{ width: 0 }}
              animate={{ width: `${healthPercent}%` }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>

        {decayScore > 0 && (
          <div className="w-full">
            <div className="flex items-center gap-1 text-label-sm text-destructive/70">
              <span>Decay: {decayScore}</span>
            </div>
          </div>
        )}
      </div>
    );
  },
);
TreeWidget.displayName = "TreeWidget";

export { TreeWidget };
