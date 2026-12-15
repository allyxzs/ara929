// Gráfico SVG determinístico: o painel sinóptico da família (29 placas
// 900–928 coloridas por linguagem) e a contagem por linguagem.

import { catalogo } from "./catalogo.ts";
import { porLinguagem } from "./nucleo.ts";

const cores: Record<string, string> = {
  Go: "#5cc8d7",
  TypeScript: "#7aa2f7",
  Python: "#f2c94c",
  Rust: "#e07a4f",
};

export function graficoSvg(): string {
  const partes: string[] = [];
  partes.push(
    `<svg xmlns="http://www.w3.org/2000/svg" width="820" height="460" viewBox="0 0 820 460">`,
    `<rect width="820" height="460" fill="#0d1220"/>`,
    `<text x="40" y="48" font-family="Georgia,serif" font-size="26" fill="#c9d6f2">ARA 929 — painel sinóptico da família 9xx</text>`,
    `<text x="40" y="74" font-family="Georgia,serif" font-size="14" fill="#8494b8">Inteligência &amp; Pesquisa · 29 agentes (900–928) · cor = linguagem</text>`,
  );
  // Grade de placas: 10 colunas.
  catalogo.forEach((agente, i) => {
    const col = i % 10;
    const lin = Math.floor(i / 10);
    const x = 40 + col * 74;
    const y = 100 + lin * 74;
    partes.push(
      `<rect x="${x}" y="${y}" width="64" height="64" rx="8" fill="#16203a" stroke="${cores[agente.linguagem]}" stroke-width="2"/>`,
      `<circle cx="${x + 32}" cy="${y + 20}" r="7" fill="${cores[agente.linguagem]}"/>`,
      `<text x="${x + 32}" y="${y + 48}" font-family="monospace" font-size="16" fill="#e6edfb" text-anchor="middle">${agente.numero}</text>`,
    );
  });
  // Contagem por linguagem.
  const contagem = porLinguagem();
  let x = 40;
  for (const linguagem of ["Go", "TypeScript", "Python", "Rust"]) {
    const n = contagem[linguagem] ?? 0;
    partes.push(
      `<rect x="${x}" y="342" width="${n * 22}" height="20" fill="${cores[linguagem]}"/>`,
      `<text x="${x}" y="384" font-family="monospace" font-size="14" fill="${cores[linguagem]}">${linguagem} · ${n}</text>`,
    );
    x += n * 22 + 118;
  }
  partes.push(
    `<text x="40" y="428" font-family="monospace" font-size="13" fill="#8494b8">portas locais 127.0.0.1:9000–9280 · repos allyxzs/araNNN · hub na 9290</text>`,
    `</svg>`,
  );
  return partes.join("\n") + "\n";
}
