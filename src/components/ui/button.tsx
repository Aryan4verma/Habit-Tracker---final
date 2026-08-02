import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-label-md font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm hover:shadow-md active:scale-[0.98]",
        secondary:
          "bg-secondary/10 text-secondary border border-secondary/20 hover:bg-secondary/20 active:scale-[0.98]",
        tertiary:
          "bg-tertiary/10 text-tertiary hover:bg-tertiary/20 active:scale-[0.98]",
        ghost:
          "bg-transparent hover:bg-muted active:scale-[0.98]",
        danger:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 active:scale-[0.98]",
      },
      size: {
        sm: "h-9 px-3 rounded-md text-label-sm",
        md: "h-11 px-4 py-3",
        lg: "h-13 px-6 py-4 text-body-md",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <motion.div
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="inline-flex"
      >
        <Comp
          className={cn(buttonVariants({ variant, size, className }))}
          ref={ref}
          {...props}
        />
      </motion.div>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
