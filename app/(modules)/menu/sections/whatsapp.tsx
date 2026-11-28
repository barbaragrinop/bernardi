import { Button } from '@/app/components/Button'
import { WhatsAppIcon } from '@/app/components/Icons'

export function WhatsappSection() {
    return (
        <div>
            <div className="flex gap-3 rounded-[20px] border-2 border-success bg-success-bg p-5">
                <WhatsAppIcon className="mt-0.5 shrink-0 text-success" />
                <div>
                    <p className="font-display font-bold text-fg">Atendemos só por mensagem no WhatsApp.</p>
                    <p className="mt-1 text-fg/80">Não atendemos ligações. Mande sua mensagem e respondemos o quanto antes.</p>
                </div>
            </div>
            <div className="flex gap-3 rounded-[20px] border-2 border-success bg-success-bg p-5">
               <Button.Ghost icon={<WhatsAppIcon />}>
                    Falar no Whatsapp
               </Button.Ghost>
            </div>
            
        </div>
    )
}
