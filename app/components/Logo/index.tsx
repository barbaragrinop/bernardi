import Image from "next/image";
import { ImageIcon } from "../Icons";

interface LogoProps {
  /** Caminho da imagem em /public. Sem src (ou vazio), mostra o espaço reservado. */
  src?: string;
  alt?: string;
  /** Lado do quadrado, em px. */
  size?: number;
  className?: string;
}

/** Logo da loja, quadrado com cantos arredondados. */
export function Logo({ src, alt = "Logo da loja", size = 56, className = "" }: LogoProps) {
  // sem logo definida: quadrado tracejado com ícone de imagem
  if (!src) {
    return (
      <div
        role="img"
        aria-label="Loja sem logo"
        title="Nenhuma logo definida"
        style={{ width: size, height: size }}
        className={`grid shrink-0 place-items-center rounded-2xl border-2 border-dashed border-border bg-soft text-muted ${className}`}
      >
        <ImageIcon size={Math.round(size * 0.45)} />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      priority
      style={{ width: size, height: size }}
      className={`shrink-0 rounded-2xl object-cover ${className}`}
    />
  );
}
