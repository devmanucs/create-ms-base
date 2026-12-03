# Formulários

- React Hook Form + Zod com `zodResolver`.
- Schema, tipo derivado e transformação de payload em `src/features/<nome>/schemas/<nome>.schema.ts`.
- Tipo do formulário inferido do schema: `z.input<typeof schema>` para os valores e `z.output<typeof schema>` para o payload. Sem interface duplicada à mão.
- `defaultValues` explícitos para todos os campos.
- Regra de validação (obrigatoriedade, tamanho, formato) vem do requisito. Não invente.
- Compor com `Field`/`FieldLabel`/`FieldError` do shadcn: `data-invalid` no campo, `aria-invalid` no controle e a mensagem associada por `aria-describedby`.
- Mensagens de validação em português, junto ao campo. Erro de campo não vira toast.
- Botão de envio desabilitado com feedback visual enquanto `isSubmitting` (ou `isPending` da mutation).
- Formulário que envia para Server Action revalida o mesmo schema no servidor.
- Overlay (`Dialog`, `Sheet`, `AlertDialog`, `Drawer`) reutilizável recebe `open`/`onOpenChange`.
