import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { catalogo, familia } from "../src/catalogo.ts";
import { filtrar, normalizar, porLinguagem } from "../src/nucleo.ts";

test("catálogo completo 900–928, sem buraco", () => {
  assert.equal(catalogo.length, 29);
  assert.equal(familia.total, 29);
  catalogo.forEach((agente, i) => {
    assert.equal(agente.numero, 900 + i);
    assert.equal(agente.porta, agente.numero * 10);
    assert.equal(agente.repo, `allyxzs/ara${agente.numero}`);
    assert.ok(agente.nome.length > 0 && agente.funcao.length > 0);
  });
  assert.equal(catalogo[0].nome, "Orquestrador Multiagente");
  assert.equal(catalogo[27].nome, "Computação Quântica");
  assert.equal(catalogo[28].nome, "Vida Artificial");
});

test("linguagens seguem o ciclo Go/TS/Python/Rust", () => {
  assert.deepEqual(porLinguagem(), { Go: 8, TypeScript: 7, Python: 7, Rust: 7 });
  assert.equal(catalogo.find((a) => a.numero === 927)?.linguagem, "Rust");
  assert.equal(catalogo.find((a) => a.numero === 928)?.linguagem, "Go");
  assert.equal(catalogo.find((a) => a.numero === 901)?.linguagem, "TypeScript");
  assert.equal(catalogo.find((a) => a.numero === 902)?.linguagem, "Python");
});

test("busca ignora acentos e combina termos", () => {
  assert.equal(normalizar("Simulação ÇÃ"), "simulacao ca");
  assert.deepEqual(filtrar({ busca: "simulação" }).map((a) => a.numero), [905]);
  const simula = filtrar({ busca: "simula" }).map((a) => a.numero);
  assert.ok(simula.includes(905) && simula.includes(927));
  assert.deepEqual(filtrar({ busca: "927" }).map((a) => a.numero), [927]);
  assert.deepEqual(
    filtrar({ busca: "terrário" }).map((a) => a.numero),
    [928],
  );
  assert.equal(filtrar({ busca: "inexistente-xyz" }).length, 0);
});

test("filtro por linguagem combina com busca", () => {
  const rust = filtrar({ linguagem: "Rust" }).map((a) => a.numero);
  assert.deepEqual(rust, [903, 907, 911, 915, 919, 923, 927]);
  const goSim = filtrar({ linguagem: "Go", busca: "simulação" });
  assert.ok(goSim.every((a) => a.linguagem === "Go"));
  assert.equal(filtrar().length, 29);
});

test("exemplo/catalogo.json confere com o catálogo do código", () => {
  const exemplo = JSON.parse(
    readFileSync(new URL("../exemplo/catalogo.json", import.meta.url), "utf8"),
  );
  assert.equal(exemplo.familia.total, 29);
  assert.deepEqual(exemplo.catalogo, catalogo);
});
