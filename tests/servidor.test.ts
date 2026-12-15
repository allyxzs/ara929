import assert from "node:assert/strict";
import { createServer } from "node:http";
import { test } from "node:test";
import { catalogo } from "../src/catalogo.ts";
import { graficoSvg } from "../src/grafico.ts";
import { demoTexto, sondarAgente } from "../src/nucleo.ts";
import { criarServidor } from "../src/servidor.ts";

test("demo e gráfico determinísticos", () => {
  assert.equal(demoTexto(), demoTexto());
  assert.ok(demoTexto().includes("29 agentes (900–928)"));
  assert.ok(demoTexto().includes("928  Vida Artificial"));
  const svg = graficoSvg();
  assert.equal(svg, graficoSvg());
  assert.ok(svg.includes("painel sinóptico") && svg.includes(">928<"));
});

test("sonda reconhece agente no ar e parado", async () => {
  const falso = createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true, agente: "ara927" }));
  });
  await new Promise<void>((resolve) => falso.listen(0, "127.0.0.1", resolve));
  const porta = (falso.address() as { port: number }).port;
  const agente = { ...catalogo[27], porta };
  const noAr = await sondarAgente(agente, 1000);
  assert.equal(noAr.noAr, true);
  assert.equal(noAr.detalhe, "health ok");
  await new Promise<void>((resolve) => falso.close(() => resolve()));
  const parado = await sondarAgente(agente, 300);
  assert.equal(parado.noAr, false);
});

test("servidor responde health, catálogo e página", async () => {
  const servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const porta = (servidor.address() as { port: number }).port;
  const base = `http://127.0.0.1:${porta}`;
  try {
    const health = await (await fetch(`${base}/api/health`)).json();
    assert.equal(health.agente, "ara929");
    assert.equal(health.ok, true);

    const todos = await (await fetch(`${base}/api/catalogo`)).json();
    assert.equal(todos.agentes.length, 29);
    const rust = await (
      await fetch(`${base}/api/catalogo?linguagem=Rust`)
    ).json();
    assert.equal(rust.agentes.length, 7);
    const busca = await (
      await fetch(`${base}/api/catalogo?busca=quantica`)
    ).json();
    assert.deepEqual(
      busca.agentes.map((a: { numero: number }) => a.numero),
      [927],
    );

    const pagina = await (await fetch(`${base}/`)).text();
    assert.ok(pagina.includes("painel sinóptico"));
    assert.ok(pagina.includes("Central de Inteligência"));
  } finally {
    servidor.close();
  }
});
