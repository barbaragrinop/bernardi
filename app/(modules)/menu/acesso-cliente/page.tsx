import { Screen } from "@/app/components/Screen";
import { TopBar } from "@/app/components/TopBar";
import { PhoneForm } from "./phone-form";

export default function AcessoClientePage() {
  return (
    <Screen nav={false}>
      <TopBar backHref="/menu" label="Antes de pedir" />

      <h1 className="text-[30px] font-bold leading-tight">Qual é o seu celular?</h1>
      <p className="mb-6 mt-2 text-muted">Com ele a gente encontra seus dados de entrega.</p>

      <PhoneForm />
    </Screen>
  );
}
