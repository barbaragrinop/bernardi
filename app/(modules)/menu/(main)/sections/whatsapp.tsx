import { Button } from "@/app/components/Button";
import { WhatsAppIcon } from "@/app/components/Icons";
import { Notice } from "@/app/components/Notice";
import { STORE_WHATSAPP, whatsappLink } from "@/app/utils/whatsapp";

export function WhatsappSection() {
  return (
    <section aria-label="Atendimento pelo WhatsApp" className="flex flex-col gap-3">
      <Notice variant="success" icon={<WhatsAppIcon />} title="Atendemos só por mensagem no WhatsApp." className="p-5">
        Não atendemos ligações. Mande sua mensagem e respondemos o quanto antes.
      </Notice>

      <Button.Secondary
        href={whatsappLink(STORE_WHATSAPP, "Olá! Vim pelo site e gostaria de fazer um pedido.")}
        icon={<WhatsAppIcon />}
        fullWidth
      >
        Falar no WhatsApp
      </Button.Secondary>
    </section>
  );
}
