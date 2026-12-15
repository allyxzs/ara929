// Núcleo da Central: busca/filtro no catálogo e sonda das portas locais.
// A sonda só toca 127.0.0.1 nas portas do próprio catálogo (9000–9280) —
// nenhum endereço externo é contatado, nunca.

import { catalogo, familia, type Agente } from "./catalogo.ts";

export function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export interface Filtro {
  busca?: string;
  linguagem?: string;
}

export function filtrar(filtro: Filtro = {}): Agente[] {
  const busca = normalizar(filtro.busca ?? "");
  const linguagem = normalizar(filtro.linguagem ?? "");
  return catalogo.filter((agente) => {
    if (linguagem && normalizar(agente.linguagem) !== linguagem) return false;
    if (!busca) return true;
    const alvo = normalizar(
      `${agente.numero} ${agente.nome} ${agente.funcao} ${agente.objeto} ${agente.linguagem} ara${agente.numero}`,
    );
    return busca.split(/\s+/).every((termo) => alvo.includes(termo));
  });
}

export function porLinguagem(): Record<string, number> {
  const contagem: Record<string, number> = {};
  for (const agente of catalogo) {
    contagem[agente.linguagem] = (contagem[agente.linguagem] ?? 0) + 1;
  }
  return contagem;
}

export interface Sonda {
  numero: number;
  nome: string;
  porta: number;
  noAr: boolean;
  detalhe: string;
}

/** Sonda um agente: GET http://127.0.0.1:PORTA/api/health com timeout curto. */
export async function sondarAgente(
  agente: Agente,
  timeoutMs = 350,
): Promise<Sonda> {
  const base = { numero: agente.numero, nome: agente.nome, porta: agente.porta };
  try {
    const resposta = await fetch(`http://127.0.0.1:${agente.porta}/api/health`, {
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!resposta.ok) {
      return { ...base, noAr: false, detalhe: `HTTP ${resposta.status}` };
    }
    const corpo = (await resposta.json().catch(() => ({}))) as { agente?: string };
    const esperado = `ara${agente.numero}`;
    return {
      ...base,
      noAr: true,
      detalhe: corpo.agente === esperado ? "health ok" : `respondeu como ${corpo.agente ?? "?"}`,
    };
  } catch {
    return { ...base, noAr: false, detalhe: "sem resposta (agente parado)" };
  }
}

/** Sonda a família inteira em paralelo — só portas locais do catálogo. */
export async function sondarFamilia(timeoutMs = 350): Promise<Sonda[]> {
  return Promise.all(catalogo.map((agente) => sondarAgente(agente, timeoutMs)));
}

export function resumoTexto(): string {
  const contagem = porLinguagem();
  const linguagens = Object.entries(contagem)
    .map(([nome, n]) => `${nome} ${n}`)
    .join(" · ");
  return [
    `${familia.nome}: ${familia.total} agentes (${familia.primeiro}–${familia.ultimo}) + hub 929`,
    `linguagens: ${linguagens}`,
    `portas locais: 127.0.0.1:9000–9280 (NNN0 de cada agente)`,
  ].join("\n");
}

export function catalogoTexto(agentes: Agente[]): string {
  return agentes
    .map(
      (a) =>
        `${a.numero}  ${a.nome} — ${a.funcao} [${a.linguagem} · 127.0.0.1:${a.porta} · ${a.repo}]`,
    )
    .join("\n");
}

export function demoTexto(): string {
  const linhas = [
    "ARA 929 — Central de Inteligência (catálogo e hub da família 9xx)",
    "Sala de controle do observatório: painel sinóptico 900–928, tudo local.",
    "",
    resumoTexto(),
    "",
    "Catálogo completo:",
    catalogoTexto(catalogo),
    "",
    `Busca de exemplo "simulação": ${filtrar({ busca: "simulação" }).map((a) => a.numero).join(", ")}`,
    `Filtro de exemplo Rust: ${filtrar({ linguagem: "Rust" }).map((a) => a.numero).join(", ")}`,
    "Sonda ao vivo das portas locais: ./bin/ara929 sonda",
  ];
  return linhas.join("\n") + "\n";
}

export function demoJson(): object {
  return {
    agente: "ara929",
    familia,
    porLinguagem: porLinguagem(),
    catalogo,
  };
}
