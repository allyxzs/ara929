import { createServer, type Server } from "node:http";
import { catalogo, familia } from "./catalogo.ts";
import { demoJson, filtrar, porLinguagem, sondarFamilia } from "./nucleo.ts";
import { pagina } from "./pagina.ts";

export const PORTA = 9290;
export const VERSAO = "1.0.0";

function json(res: import("node:http").ServerResponse, valor: unknown): void {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(valor));
}

export function criarServidor(): Server {
  return createServer(async (req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    try {
      if (req.method === "GET" && url.pathname === "/") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(pagina);
      } else if (req.method === "GET" && url.pathname === "/api/health") {
        json(res, { ok: true, agente: "ara929", versao: VERSAO, porta: PORTA });
      } else if (req.method === "GET" && url.pathname === "/api/demo") {
        json(res, demoJson());
      } else if (req.method === "GET" && url.pathname === "/api/catalogo") {
        const agentes = filtrar({
          busca: url.searchParams.get("busca") ?? "",
          linguagem: url.searchParams.get("linguagem") ?? "",
        });
        json(res, { familia, porLinguagem: porLinguagem(), agentes });
      } else if (req.method === "GET" && url.pathname === "/api/sonda") {
        const sondas = await sondarFamilia();
        json(res, { sondas, noAr: sondas.filter((s) => s.noAr).length });
      } else {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ erro: "rota não encontrada" }));
      }
    } catch (erro) {
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ erro: String(erro) }));
    }
  });
}

export function servir(porta = PORTA): Server {
  const servidor = criarServidor();
  servidor.listen(porta, "127.0.0.1", () => {
    console.log(
      `ARA 929 — Central de Inteligência em http://127.0.0.1:${porta} ` +
        `(${catalogo.length} agentes no painel, Ctrl+C para parar)`,
    );
  });
  return servidor;
}
