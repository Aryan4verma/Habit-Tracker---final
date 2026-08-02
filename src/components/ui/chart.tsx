import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface DataPoint {
  label: string;
  value: number;
  color?: string;
}

interface ChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: DataPoint[];
  title?: string;
  height?: number;
  showGrid?: boolean;
  animated?: boolean;
  type?: "bar" | "line";
}

const Chart = React.forwardRef<HTMLDivElement, ChartProps>(
  ({ className, data, title, height = 200, showGrid = true, animated = true, type = "bar", ...props }, ref) => {
    const maxValue = Math.max(...data.map((d) => d.value), 1);
    const barWidth = Math.max(20, Math.min(40, 320 / data.length));

    if (type === "line") {
      const points = data.map((d, i) => ({
        x: i * (320 / (data.length - 1 || 1)),
        y: height - (d.value / maxValue) * (height - 40) - 20,
      }));

      const linePath = points.map((p, i) => (i === 0 ? `M${p.x},${p.y}` : `L${p.x},${p.y}`)).join(" ");

      return (
        <div ref={ref} className={cn("", className)} {...props}>
          {title && <h4 className="text-headline-sm text-onSurface mb-4">{title}</h4>}
          <svg width="100%" height={height} viewBox={`0 0 340 ${height}`} className="overflow-visible">
            {showGrid && Array.from({ length: 4 }).map((_, i) => (
              <line
                key={i}
                x1="10"
                y1={20 + i * ((height - 40) / 3)}
                x2="330"
                y2={20 + i * ((height - 40) / 3)}
                stroke="currentColor"
                className="text-outline/20"
                strokeWidth="1"
              />
            ))}
            <motion.path
              d={linePath}
              fill="none"
              stroke="currentColor"
              className="text-primary"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={animated ? { pathLength: 0 } : undefined}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            />
            {points.map((p, i) => (
              <motion.circle
                key={i}
                cx={p.x}
                cy={p.y}
                r="4"
                fill="currentColor"
                className="text-primary"
                initial={animated ? { scale: 0 } : undefined}
                animate={{ scale: 1 }}
                transition={{ delay: 0.8 + i * 0.05 }}
              />
            ))}
          </svg>
          <div className="flex justify-between mt-2 px-1">
            {data.map((d, i) => (
              <span key={i} className="text-label-sm text-onSurfaceVariant text-center" style={{ width: `${barWidth + 8}px` }}>
                {d.label}
              </span>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div ref={ref} className={cn("", className)} {...props}>
        {title && <h4 className="text-headline-sm text-onSurface mb-4">{title}</h4>}
        <div className="flex items-end gap-2" style={{ height }}>
          {data.map((d, i) => {
            const barHeight = (d.value / maxValue) * (height - 40);
            return (
              <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
                <motion.div
                  className="w-full rounded-t-md"
                  style={{
                    backgroundColor: d.color || "var(--primary)",
                    height: animated ? undefined : `${barHeight}px`,
                    minHeight: "4px",
                  }}
                  initial={animated ? { height: 0 } : undefined}
                  animate={animated ? { height: `${barHeight}px` } : undefined}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            );
          })}
        </div>
        <div className="flex justify-between mt-2">
          {data.map((d, i) => (
            <span key={i} className="text-label-sm text-onSurfaceVariant text-center flex-1">
              {d.label}
            </span>
          ))}
        </div>
      </div>
    );
  },
);
Chart.displayName = "Chart";

export { Chart };
export type { DataPoint };
