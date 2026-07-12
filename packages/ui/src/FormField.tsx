import { type ReactNode, useId } from "react";

import { Input } from "./Input";
import { Label } from "./Label";
import { cn } from "./lib/utils";

interface FormFieldProps {
  label: string;
  name: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  disabled?: boolean;
  children?: ReactNode;
  className?: string;
}

export function FormField({
  label,
  name,
  error,
  helperText,
  required,
  disabled,
  children,
  className,
}: FormFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const helperId = `${id}-helper`;

  return (
    <div className={cn("flex flex-col", className)}>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      {children ?? <Input id={name} hasError={!!error} disabled={disabled} />}
      {error && (
        <p id={errorId} className="mt-1 text-sm text-error" role="alert">
          {error}
        </p>
      )}
      {helperText && !error && (
        <p id={helperId} className="mt-1 text-sm text-ink-muted">
          {helperText}
        </p>
      )}
    </div>
  );
}
