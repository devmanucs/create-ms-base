# Interface

## Componentes

1. Procure em `src/components/ui` (shadcn). Use direto de `@/components/ui/<nome>`.
2. Procure em `src/components/ds` (`@ds/*`): compostos e primitivas com variante própria.
3. Só então crie na própria feature.

- Não edite `components/ui` para acomodar regra de produto. Precisa de outra aparência? Crie a variante em `@ds/*`.
- `@ds/*` não tem arquivo que só repassa props para `ui`.
- Novo componente do shadcn entra com `shadcn add`, não copiado à mão.
- Prefira o componente do DS a um controle nativo: nada de `<select>`, `type="date"` ou `type="color"` crus.

## Tokens

- Cor sempre por token semântico (`bg-primary`, `text-muted-foreground`, `bg-success/12`, `shadow-raised`). Nunca `bg-blue-500` nem hex no JSX.
- Valor arbitrário (`mt-[13px]`, `text-[15px]`) só quando nenhum token serve, e com decisão explícita.
- Sem `style={{}}` inline nem arquivo CSS de feature.
- `cn()` (`@/core/utils/cn`) para classe condicional; `cva` para variantes.
- Tokens e escala de relevo: [docs/design.md](../design.md).

## Ícones

Use a biblioteca de ícones registrada em `components.json` (`iconLibrary`). Não adicione outra.

## Acessibilidade (WCAG 2.2 AA)

- HTML semântico: `button` para ação, `Link` para navegação, `label` em todo campo, headings sem pular nível, landmarks.
- Nunca `div` clicável. `aria-*` só quando o HTML nativo não resolve.
- Foco sempre visível. Tudo operável por teclado.
- Contraste mínimo 4.5:1 (texto) e 3:1 (texto grande e elementos de interface).
- Imagem informativa com `alt` descritivo; decorativa com `alt=""` e `aria-hidden="true"`.
- Botão só com ícone tem `aria-label` ou texto `sr-only`.
- Informação nunca só por cor: erro tem ícone ou texto.
- Animação com Motion respeita `useReducedMotion`. Transição simples de hover é Tailwind.

## Estados

Cubra os estados que o fluxo de fato tem:

- **Carregando**: skeleton no formato do conteúdo final, sem salto de layout.
- **Vazio**: mensagem clara e a próxima ação possível.
- **Erro**: mensagem em português com opção de tentar de novo.
- **Enviando**: botão bloqueado com feedback visual.
- **Sucesso**: toast (Sonner) ou mudança de estado inline.

Datas com `date-fns` e locale `ptBR`. Não formate data à mão.
