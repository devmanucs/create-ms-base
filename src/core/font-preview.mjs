import { FONTS_INFO } from "./previews.mjs";

const escapeHtml = (text) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

// Só o peso padrão de cada família: pedir um peso que a fonte não tem derruba o CSS inteiro.
function googleFontsHref(fonts) {
  const families = fonts.map((font) => `family=${FONTS_INFO[font].name.replaceAll(" ", "+")}`);

  return `https://fonts.googleapis.com/css2?${families.join("&")}&display=swap`;
}

export function buildFontPreviewHtml(fonts, { highlight }) {
  const cards = fonts
    .map((font) => {
      const { name, category } = FONTS_INFO[font];
      const isHighlighted = font === highlight;

      return `<article class="card${isHighlighted ? " highlight" : ""}" style="font-family: '${name}'">
  <header><strong>${escapeHtml(name)}</strong><span>${escapeHtml(category)} · ${font}${isHighlighted ? " · padrão do estilo" : ""}</span></header>
  <p class="display">Aa Bb Cc Gg Qq</p>
  <p>Projetos com acentuação: ação, café, você, coração.</p>
  <p class="digits">0123456789 · R$ 1.234,56</p>
</article>`;
    })
    .join("\n");

  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Fontes · create-ms-base</title>
<link rel="stylesheet" href="${googleFontsHref(fonts)}" />
<style>
  :root { color-scheme: light dark; --bg: #fafafa; --card: #fff; --fg: #171717; --muted: #737373; --line: #e5e5e5; }
  @media (prefers-color-scheme: dark) { :root { --bg: #0a0a0a; --card: #171717; --fg: #fafafa; --muted: #a3a3a3; --line: #262626; } }
  body { margin: 0; padding: 32px 16px; background: var(--bg); color: var(--fg); font-family: system-ui, sans-serif; }
  h1 { font-size: 20px; margin: 0 auto 24px; max-width: 1200px; }
  main { display: grid; gap: 16px; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); max-width: 1200px; margin: 0 auto; }
  .card { background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 20px; }
  .card.highlight { outline: 2px solid var(--fg); }
  header { display: flex; flex-direction: column; gap: 2px; margin-bottom: 12px; }
  header span { color: var(--muted); font-family: system-ui, sans-serif; font-size: 12px; }
  .display { font-size: 32px; margin: 0 0 8px; }
  p { margin: 0 0 6px; font-size: 16px; }
  .digits { color: var(--muted); }
</style>
</head>
<body>
<h1>Fontes disponíveis no create-ms-base</h1>
<main>
${cards}
</main>
</body>
</html>
`;
}
