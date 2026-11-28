
import { Header } from "@/app/components/Header";
import { Screen } from "@/app/components/Screen";
import { Sections } from "./sections";
import { Button } from "@/app/components/Button";
import { Icon } from "@/app/components/Icons";

export default function MenuPage() {
  return (
    <Screen>
      <Header logo="/images/logo-bernardi.png" name="Teca Bernardinos" isOpen closesAt="15h" />
      <div className="flex flex-col gap-10">
        <Sections.Hero />
        <Sections.TopDishes />
        <Button.Primary 
          icon={<Icon name="bag" />} 
          fullWidth 
          size="lg"
          href="/menu/acesso-cliente"
        >
          Fazer meu pedido
        </Button.Primary>
        <Sections.Steps />
        <Sections.Whatsapp />
      </div>
    </Screen>
  );
}