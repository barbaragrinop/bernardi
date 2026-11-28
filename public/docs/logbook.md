# Diário de bordo — Bernardi

## 28/11/2026

### O que foi feito
- **Topo (Header):** logo quadrada + nome da loja + status "Aberto · fecha às 15h".
  Uso: `<Header logo="/images/logo-bernardi.png" name="..." isOpen closesAt="15h" />`
- **Logo:** se não tiver logo definida, aparece um quadrado tracejado com ícone de imagem.
- **Badge:** novo tamanho `size="sm"` (usado no status do topo).
- **Cardápio:** seções agrupadas com espaçamento único (`gap-10`), botão
  "Fazer meu pedido" depois de "Mais pedidos" e nova seção do WhatsApp.
- **Imagens:** logo em `public/images/logo-bernardi.png`.

### Problemas e o que aprendi
- **Site local no iPhone sem JavaScript:** o `yarn dev` bloqueia acesso pelo IP
  da rede. Resolvido com `allowedDevOrigins: ["192.168.1.11"]` no `next.config.ts`.
  ⚠️ Se o IP do computador mudar (ver com `ipconfig`), atualizar lá.
- **Botão não "afundava" no iPhone:** era o mesmo problema acima (sem JS).
  O componente `TouchActiveFix` foi criado e depois apagado, não era necessário.
- **Página rolando para o lado no iPhone:** só acontecia no `yarn dev`
  (indicadores do Next no Safari). No site publicado nunca aconteceu.
  Ficou como prevenção: `overflow-x: clip` no `html, body` e `isolate` no hero.
- **Indicadores do Next na tela** (botão "N", "Cache disabled"): escondidos
  com `devIndicators: false`.
- **Imagens novas** vão em `public/` e são usadas a partir de `/`
  (ex.: `public/images/logo.png` → `"/images/logo.png"`).
- **Mudou `next.config.ts` ou `globals.css` e nada acontece?** Reiniciar o
  `yarn dev` (e, se preciso, apagar a pasta `.next`).

### Pendências
- [x] `public/images/image.png` não era usado: apagado.
- [ ] Classe `ppy-5` no `app/layout.tsx` está errada (deveria ser `py-5`?).
- [ ] "Meus pedidos" na barra inferior aponta para `/orders`, que ainda não existe.
- [ ] Decidir se o site deve seguir o modo escuro do celular ou ficar sempre claro.
- [x] Componentes repetidos (`_home/Hero.tsx`, `FeaturedDishCard`, `data/dishes.ts`):
      removidos, o Cardápio usa só as próprias seções.

---

## 28/11/2026 — parte 2

### O que foi feito
- **Botão "Falar no WhatsApp"** (Cardápio): `Button.Secondary` com link que abre a
  conversa já com a mensagem "Olá! Vim pelo site e gostaria de fazer um pedido."
  - Número da loja e função do link em `app/utils/whatsapp.ts`
    (`STORE_WHATSAPP` e `whatsappLink(numero, mensagem)`).
- **Tela "Qual é o seu celular?"** em `/menu/acesso-cliente`:
  - `page.tsx` (título) + `phone-form.tsx` (formulário, roda no navegador).
  - Máscara de celular `(11) 98765-4321` e validação ao clicar em Continuar:
    "Faltam N números." e "Celular começa com 9 depois do DDD.".
  - Depois do primeiro erro, a mensagem acompanha a digitação e some quando completa.
- **Componentes novos (reutilizáveis):**
  - `Notice`: caixa de aviso com ícone + título em negrito + texto
    (`success`, `danger`, `warning`). O aviso do WhatsApp também usa.
  - `BackButton`: botão redondo de voltar (com `href` ou volta à página anterior).
  - `TopBar`: voltar à esquerda + texto à direita (ex.: "Antes de pedir").
- **Input:** rótulo fica vermelho quando há erro; nova prop `inputClassName`
  para estilizar o texto digitado.
- **mask:** nova máscara `masks.mobile` (só celular, 11 dígitos).
- **Cardápio** movido para o grupo de rotas `menu/(main)`: a URL continua `/menu`.

### Problemas e o que aprendi
- **`yarn dev` não iniciava:** um servidor Next antigo continuava rodando escondido
  e segurava a trava `.next/dev/lock`. Como achar e parar:
  - `netstat -ano | findstr :3000` (ou a porta usada) mostra o PID;
  - `taskkill /PID <pid> /T /F` encerra o processo **e os filhos** (sem o `/T`,
    no Windows o processo do Next pode ficar vivo).
- **Pastas entre parênteses** (ex.: `(main)`, `(modules)`) organizam o código
  sem aparecer na URL.
- **Commit com arquivos movidos:** usar `git add -A` para o git ver a exclusão
  e a criação juntas e registrar como mudança de lugar.

### Pendências
- [ ] Botão Continuar da tela de celular ainda volta para `/menu`: falta a busca do
      cliente pelo telefone e a próxima tela (dados de entrega). Ver `TODO` em
      `acesso-cliente/phone-form.tsx`.
- [ ] Barra inferior (`BottomNav`) está comentada no `Screen`: decidir se volta.
- [ ] Este diário está em `public/`, então fica aberto em
      `bernardi.vercel.app/docs/logbook.md`. Se for só para uso interno, mover para `docs/` na raiz.