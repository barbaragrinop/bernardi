"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeftIcon } from "../Icons";

interface BackButtonProps {
  /** Para onde voltar. Sem href, volta para a página anterior do navegador. */
  href?: string;
  label?: string;
}

const classes =
  "grid size-12 shrink-0 place-items-center rounded-full border-2 border-border bg-surface text-fg " +
  "transition-all duration-150 active:scale-95 hover:bg-soft motion-reduce:transition-none " +
  "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[color-mix(in_srgb,var(--brand)_45%,transparent)]";

/** Botão redondo com seta para voltar. */
export function BackButton({ href, label = "Voltar" }: BackButtonProps) {
  const router = useRouter();

  if (href) {
    return (
      <Link href={href} aria-label={label} className={classes}>
        <ArrowLeftIcon size={22} />
      </Link>
    );
  }

  return (
    <button type="button" onClick={() => router.back()} aria-label={label} className={classes}>
      <ArrowLeftIcon size={22} />
    </button>
  );
}
