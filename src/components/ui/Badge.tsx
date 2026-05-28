import * as React from "react";
import { cx } from "../../lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "success" | "warning" | "info" | "purple";
}

export function Badge({
  className,
  variant = "default",
  children,
  ...props
}: BadgeProps) {
  const baseStyles =
    "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-200";

  const variants = {
    default: "border-white/10 bg-white/[0.05] text-zinc-300",
    success: "border-amber-500/25 bg-amber-500/12 text-amber-300",
    warning: "border-amber-500/25 bg-amber-500/12 text-amber-300",
    info: "border-[#d6a23a]/30 bg-[#d6a23a]/12 text-[#f4cf7a]",
    purple: "border-amber-500/25 bg-amber-500/12 text-amber-300",
  };

  return (
    <span
      className={cx(baseStyles, variants[variant], className)}
      {...props}
    >
      {children}
    </span>
  );
}
