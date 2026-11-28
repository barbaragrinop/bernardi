import type { ReactNode } from "react";

type Variant = "success" | "danger" | "hero" | "neutral";

const variants: Record<Variant, string> = {
  success: "bg-success-bg text-success",
  danger: "bg-danger-bg text-danger",
  hero: "bg-white/10 text-hero-fg", // sobre fundo escuro
  neutral: "bg-soft text-fg",
};

type Size = "sm" | "md";

const sizes: Record<Size, string> = {
  sm: "gap-1.5 px-2.5 py-1 text-sm",
  md: "gap-2 px-4 py-2 text-base",
};

const dotSizes: Record<Size, string> = { sm: "size-1.5", md: "size-2.5" };

interface BadgeProps {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  dot?: boolean;
  className?: string;
  children: ReactNode;
}

export function Badge({ variant = "neutral", size = "md", icon, dot, className = "", children }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full font-display font-semibold leading-none ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {dot && <span aria-hidden="true" className={`${dotSizes[size]} shrink-0 rounded-full bg-current`} />}
      {icon}
      {children}
    </span>
  );
}
