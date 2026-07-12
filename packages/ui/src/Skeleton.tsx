import { type HTMLAttributes } from "react";

import { cn } from "./lib/utils";

interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  width?: string | number;
  height?: string | number;
}

export function Skeleton({ className, style, ...props }: SkeletonProps) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-border", className)}
      style={style}
      aria-hidden="true"
      {...props}
    />
  );
}
