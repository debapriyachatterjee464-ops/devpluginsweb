import { cx } from "../../lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export function buttonStyles({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
} = {}) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-xl font-semibold tracking-wide transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-500/45 disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

  const variants = {
    primary:
      "bg-gradient-to-r from-[#b98225] via-[#f7d77a] to-[#d59a32] hover:from-[#c9902d] hover:via-[#ffe29a] hover:to-[#e0aa45] text-slate-950 shadow-lg shadow-amber-700/20 hover:shadow-amber-600/35 hover:-translate-y-0.5",
    secondary:
      "border border-white/10 bg-white/[0.06] hover:bg-white/[0.10] text-white hover:border-amber-400/40 hover:text-amber-200 hover:-translate-y-0.5",
    ghost: "text-zinc-300 hover:text-white hover:bg-white/[0.05]",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  return cx(
    baseStyles,
    variants[variant],
    sizes[size],
    fullWidth ? "w-full" : "",
    className,
  );
}
