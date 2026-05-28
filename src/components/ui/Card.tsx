import * as React from "react";
import { cx } from "../../lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
}

export function Card({
  className,
  hoverEffect = false,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cx(
        "rounded-3xl border border-white/10 bg-[#1f242c] p-6 text-white shadow-2xl shadow-slate-500/25 backdrop-blur-xl",
        hoverEffect
          ? "hover:-translate-y-1 hover:border-amber-500/30 hover:shadow-amber-500/5 transition-all duration-300"
          : "",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
