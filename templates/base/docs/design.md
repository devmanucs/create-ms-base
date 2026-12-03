# Design

O tema do shadcn (estilo, fonte, cor base) fica em `src/themes/globals.css`, gerado pelo preset escolhido na criação. Para trocar o preset depois, use `shadcn apply`.

Os tokens da base ficam em `src/themes/tokens.css`. Nenhum componente define cor, sombra ou raio literal: consome token.

## Marca

`--brand` e `--brand-foreground` apontam para `--primary` até o projeto ter identidade própria. Ao definir a marca, troque esses dois valores e confira o contraste nos dois temas.

## Semânticos

| Token | Significado |
| --- | --- |
| `success` | Positivo, ativo, concluído |
| `warning` | Atenção, prazo, pendência |
| `info` | Informativo, em análise |
| `destructive` | Erro, bloqueio, risco |

`--<nome>` é a cor cheia, para fundo com alfa e anel. `--<nome>-foreground` é a versão legível como texto. Composição padrão:

```text
bg-warning/14  text-warning-foreground  ring-1  ring-warning/30
```

O anel impede o elemento de sumir contra a superfície. Cor nunca é a única forma de comunicar estado: some um ícone ou um texto.

## Superfícies

| Token | Uso |
| --- | --- |
| `surface-raised` | Card, frame, tabela |
| `surface-panel` | Divisões internas de um card (igual a `raised`; a separação vem do relevo) |
| `surface-sunken` | Campos e tudo que fica afundado |

## Relevo

O relevo é feito de aresta, não de sombra projetada.

| Classe | Uso |
| --- | --- |
| `shadow-flat` | Badge, botão, item de menu, cabeçalho de tabela |
| `shadow-pressed` | Input, textarea, gatilho de select |
| `shadow-raised` | Card, frame, data table |
| `shadow-floating` | Dialog, popover, sheet |

- Elemento repetido (badge numa coluna, botão numa barra) fica `flat`.
- Não some `ring` a um elemento que já tem relevo.
- Não use drop shadow literal nem `border` para desenhar relevo.

Para calibrar, mexa nos cinco `--edge-*` de `tokens.css` e confira os dois temas. O escuro é onde 1px de branco com alfa baixo desaparece primeiro.
