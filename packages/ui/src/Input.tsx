import { type InputHTMLAttributes, forwardRef } from "react";

import { cn } from "./lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, hasError, id, ...props }, ref) => {
    return (
      <input
        ref={ref}
        id={id}
        className={cn(
          "w-full h-10 px-3 rounded-md border bg-surface text-ink text-base",
          "placeholder:text-ink-muted/60",
          "transition-colors duration-200",
          "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1",
          "disabled:cursor-not-allowed disabled:bg-bg disabled:text-ink-muted",
          hasError
            ? "border-error focus:ring-error"
            : "border-border hover:border-border-strong",
          className,
        )}
        aria-invalid={hasError || undefined}
        {...props}
      />
    );
  },
);

Input.displayName = "Input";
