import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { CardVariant } from "@/types";

const variantStyles: Record<CardVariant, string> = {
  default: "bg-card text-card-foreground shadow-card",
  glass: "bg-card/80 backdrop-blur-glass shadow-glass border border-outline/10",
  outlined: "bg-card border border-outline/20",
  elevated: "bg-card text-card-foreground shadow-elevated",
};

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  asMotion?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "default", asMotion = false, children, ...props }, ref) => {
    const classes = cn(
      "rounded-xl p-4 transition-shadow duration-200",
      variantStyles[variant],
      className,
    );

    if (asMotion) {
      return (
        <motion.div
          ref={ref}
          className={classes}
          whileHover={{ y: -2, boxShadow: "0px 10px 40px rgba(27, 48, 34, 0.08)" }}
          transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
          {...(props as React.ComponentProps<typeof motion.div>)}
        >
          {children}
        </motion.div>
      );
    }

    return (
      <div ref={ref} className={classes} {...props}>
        {children}
      </div>
    );
  },
);
Card.displayName = "Card";

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col gap-1.5 mb-3", className)} {...props} />
  ),
);
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3 ref={ref} className={cn("text-headline-sm font-semibold text-onSurface", className)} {...props} />
  ),
);
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn("text-body-md text-onSurfaceVariant", className)} {...props} />
  ),
);
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("", className)} {...props} />
  ),
);
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex items-center gap-2 mt-4 pt-3 border-t border-outline/10", className)} {...props} />
  ),
);
CardFooter.displayName = "CardFooter";

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
