import { catalogo } from "./catalogo.ts";
import { graficoSvg } from "./grafico.ts";
import {
  catalogoTexto,
  demoTexto,
  filtrar,
  resumoTexto,
  sondarFamilia,
} from "./nucleo.ts";
import { PORTA, VERSAO, servir } from "./servidor.ts";

const AJUDA = `ARA 929 — Central de Inteligência (catálogo e hub da família 9xx)

Uso:
  ara929 demo                          demonstração determinística offline
  ara929 catalogo [--busca TEXTO] [--linguagem Go|TypeScript|Python|Rust]
  ara929 sonda                         sonda as portas locais 9000–9280
  ara929 grafico                       gera o gráfico SVG (stdout)
  ara929 serve [--porta N]             interface web em http://127.0.0.1:9290
  ara929 --version | --help

A sonda só toca 127.0.0.1 nas portas do catálogo. Nada sai da máquina.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const comando = args[0] ?? "demo";
  switch (comando) {
    case "--version":
    case "-V":
    case "versao":
      console.log(`ara929 ${VERSAO}`);
      break;
    case "--help":
    case "-h":
    case "ajuda":
      process.stdout.write(AJUDA);
      break;
    case "demo":
      process.stdout.write(demoTexto());
      break;
    case "catalogo": {
      const agentes = filtrar({
        busca: opcao(args, "--busca") ?? "",
        linguagem: opcao(args, "--linguagem") ?? "",
      });
      console.log(resumoTexto());
      console.log(`\n${agentes.length} agente(s):`);
      console.log(catalogoTexto(agentes));
      break;
    }
    case "sonda": {
      console.log("Sondando 127.0.0.1 nas portas da família 9xx…");
      const sondas = await sondarFamilia();
      for (const s of sondas) {
        console.log(
          `${s.noAr ? "🟢" : "⚪"} ${s.numero} ${s.nome} (:${s.porta}) — ${s.detalhe}`,
        );
      }
      const noAr = sondas.filter((s) => s.noAr).length;
      console.log(`\n${noAr} de ${catalogo.length} agentes no ar.`);
      break;
    }
    case "grafico":
      process.stdout.write(graficoSvg());
      break;
    case "serve": {
      const porta = Number(opcao(args, "--porta") ?? PORTA);
      servir(porta);
      break;
    }
    default:
      console.error(`erro: comando desconhecido '${comando}'\n\n${AJUDA}`);
      process.exitCode = 1;
  }
}

await main();
