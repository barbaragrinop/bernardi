"use client";

import { useRouter } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "@/app/components/Button";
import { AlertIcon, ArrowRightIcon } from "@/app/components/Icons";
import { Input } from "@/app/components/input";
import { Notice } from "@/app/components/Notice";
import { masks, unmask } from "@/app/utils/mask";

/** DDD (2) + celular (9). */
const MOBILE_DIGITS = 11;

/** Devolve a mensagem de erro do número, ou null se estiver certo. */
function validateMobile(digits: string): string | null {
  const missing = MOBILE_DIGITS - digits.length;
  if (missing > 0) return missing === 1 ? "Falta 1 número." : `Faltam ${missing} números.`;
  if (digits[2] !== "9") return "Celular começa com 9 depois do DDD.";
  return null;
}

export function PhoneForm() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPhone(e.target.value);
    // depois do primeiro erro, a mensagem acompanha a digitação ("Faltam 2" → "Falta 1" → some)
    if (error) setError(validateMobile(unmask(e.target.value)));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const digits = unmask(phone);
    const problem = validateMobile(digits);
    setError(problem);
    if (problem) return;

    setLoading(true);
    // TODO: buscar o cliente pelo telefone (digits) e seguir para a próxima etapa (dados de entrega).
    router.push("/menu");
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      {error && (
        <Notice variant="danger" role="alert" icon={<AlertIcon size={20} />} title="Esse número parece incompleto.">
          Confira se digitou o DDD e os 9 dígitos.
        </Notice>
      )}

      <Input
        label="Celular com DDD"
        name="phone"
        type="tel"
        autoComplete="tel-national"
        placeholder="(11) 98765-4321"
        mask={masks.mobile}
        value={phone}
        onChange={handleChange}
        hint="Só números. Não precisa de senha."
        error={error ?? undefined}
        inputClassName="font-display text-[22px] font-semibold tracking-[0.5px]"
      />

      <div className="flex flex-col gap-3 rounded-3xl bg-surface p-4 shadow-card">
        <Button.Primary type="submit" icon={<ArrowRightIcon />} fullWidth loading={loading}>
          Continuar
        </Button.Primary>
        <p className="text-center text-sm text-muted">
          Ao continuar, você concorda com o uso do seu telefone e endereço só para entregar seus pedidos.
        </p>
      </div>
    </form>
  );
}
