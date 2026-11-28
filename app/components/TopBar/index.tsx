import { BackButton } from "../BackButton";

interface TopBarProps {
  /** Para onde o botão de voltar leva. Sem href, volta para a página anterior. */
  backHref?: string;
  /** Texto à direita (ex.: "Antes de pedir"). */
  label?: string;
}

/** Barra do topo das telas de etapa: voltar à esquerda, contexto à direita. */
export function TopBar({ backHref, label }: TopBarProps) {
  return (
    <div className="flex items-center justify-between py-5">
      <BackButton href={backHref} />
      {label && <span className="text-base text-muted">{label}</span>}
    </div>
  );
}
