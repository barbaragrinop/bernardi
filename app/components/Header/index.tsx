import { Badge } from "../Badge";
import { Logo } from "../Logo";

interface HeaderProps {
  name?: string;
  /** Caminho da logo em /public. Sem logo, aparece o espaço reservado. */
  logo?: string;
  isOpen?: boolean;
  /** Horário de fechamento, ex.: "15h". Aparece como "Aberto · fecha às 15h". */
  closesAt?: string;
  /** Horário de abertura, ex.: "11h". Aparece como "Fechado · abre às 11h". */
  opensAt?: string;
}

/** Topo das páginas do cliente: logo, nome da loja e se está aberta. */
export function Header({ name = "Teka & Alex Bernardino's", logo, isOpen = true, closesAt, opensAt }: HeaderProps) {
  return (
    <header className="flex items-center gap-3 py-5">
      <Logo src={logo} alt={`Logo ${name}`} />
      <div className="min-w-0">
        <p className="truncate font-display text-lg font-bold leading-tight">{name}</p>
        {isOpen ? (
          <Badge variant="success" size="sm" dot className="mt-1.5">
            Aberto{closesAt && ` · fecha às ${closesAt}`}
          </Badge>
        ) : (
          <Badge variant="danger" size="sm" dot className="mt-1.5">
            Fechado{opensAt && ` · abre às ${opensAt}`}
          </Badge>
        )}
      </div>
    </header>
  );
}
