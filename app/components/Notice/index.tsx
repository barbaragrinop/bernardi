import type { ReactNode } from "react";

type Variant = "success" | "danger" | "warning";

const variants: Record<Variant, string> = {
  success: "border-success bg-success-bg [--notice-icon:var(--success)]",
  danger: "border-danger bg-danger-bg [--notice-icon:var(--danger)]",
  warning: "border-brand bg-warning-bg [--notice-icon:var(--brand-deep)]",
};

interface NoticeProps {
  variant?: Variant;
  icon?: ReactNode;
  /** Frase em negrito no topo. */
  title: string;
  children?: ReactNode;
  /** "alert" faz leitores de tela anunciarem o aviso assim que ele aparece (use para erros). */
  role?: "alert" | "status";
  className?: string;
}

/** Caixa de aviso com borda colorida: ícone + título em negrito + texto. */
export function Notice({ variant = "success", icon, title, children, role, className = "" }: NoticeProps) {
  return (
    <div role={role} className={`flex gap-3 rounded-[20px] border-2 p-4 ${variants[variant]} ${className}`}>
      {icon && <span aria-hidden="true" className="mt-0.5 shrink-0 text-(--notice-icon)">{icon}</span>}
      <div>
        <p className="font-display font-bold leading-snug text-fg">{title}</p>
        {children && <div className="mt-1 text-fg/80">{children}</div>}
      </div>
    </div>
  );
}
