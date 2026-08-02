import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, label, error, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="text-label-sm text-onSurfaceVariant uppercase tracking-wider"
          >
            {label}
          </label>
        )}
        <div className="relative">
          <input
            id={inputId}
            type={type}
            className={cn(
              "flex h-11 w-full border-b-2 border-outline bg-transparent px-1 py-3 text-body-md text-onSurface",
              "placeholder:text-onSurfaceVariant/60",
              "focus-visible:border-primary focus-visible:outline-none focus-visible:border-b-[3px]",
              "transition-all duration-200",
              "disabled:cursor-not-allowed disabled:opacity-50",
              error && "border-destructive",
              className,
            )}
            ref={ref}
            {...props}
          />
        </div>
        {error && (
          <p className="text-label-sm text-destructive mt-0.5">{error}</p>
        )}
      </div>
    );
  },
);
Input.displayName = "Input";

export { Input };
