# ARA 929 — Central de Inteligência

![Demonstração do ARA 929](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="Logo do ARA 929: cúpula de observatório sobre o painel sinóptico">

> **O catálogo e o hub da família ARA 9xx de inteligência e pesquisa.**
> Uma sala de controle de observatório, com o painel sinóptico dos
> agentes 900–928 acendendo lâmpada por lâmpada.

O ARA 929 fecha a família **9xx — Inteligência & Pesquisa**: ele conhece
os **29 agentes de 900 a 928** (nome, função, linguagem, porta local,
UI-objeto e repositório), permite **buscar e filtrar** o catálogo e
**sondar as portas locais** para mostrar quem está no ar — só
`127.0.0.1`, só as portas da família, nada sai da máquina. TypeScript
com type stripping nativo do Node 22+, zero dependências.

## A família no painel

| Nº | Agente | Linguagem | Porta |
|---|---|---|---|
| 900 | Orquestrador Multiagente | Go | 9000 |
| 901 | Pesquisa Profunda | TypeScript | 9010 |
| 902 | Previsão & Cenários | Python | 9020 |
| 903 | Grafos de Conhecimento | Rust | 9030 |
| 904 | Gêmeo Digital | Go | 9040 |
| 905 | Simulação Social | TypeScript | 9050 |
| 906 | Robótica | Python | 9060 |
| 907 | Visão Computacional | Rust | 9070 |
| 908 | Semântica | Go | 9080 |
| 909 | Raciocínio | TypeScript | 9090 |
| 910 | Memória Longa | Python | 9100 |
| 911 | Aprendizado Contínuo | Rust | 9110 |
| 912 | Ética & Alinhamento | Go | 9120 |
| 913 | Segurança de IA | TypeScript | 9130 |
| 914 | Interpretabilidade | Python | 9140 |
| 915 | Ciência Aberta | Rust | 9150 |
| 916 | Descoberta Científica | Go | 9160 |
| 917 | Clima & Planeta | TypeScript | 9170 |
| 918 | Espaço | Python | 9180 |
| 919 | Biologia Computacional | Rust | 9190 |
| 920 | Economia & Mercados | Go | 9200 |
| 921 | Cidades Inteligentes | TypeScript | 9210 |
| 922 | Energia | Python | 9220 |
| 923 | Transporte Autônomo | Rust | 9230 |
| 924 | Saúde de Precisão | Go | 9240 |
| 925 | Educação do Futuro | TypeScript | 9250 |
| 926 | Interfaces Neurais | Python | 9260 |
| 927 | Computação Quântica | Rust | 9270 |
| 928 | Vida Artificial | Go | 9280 |
| **929** | **Central de Inteligência (este hub)** | **TypeScript** | **9290** |

Contagem por linguagem: **Go 8 · TypeScript 7 · Python 7 · Rust 7**
(o ciclo Go → TypeScript → Python → Rust a partir do 900; o hub 929
continua o ciclo em TypeScript). Cada agente mora em
`allyxzs/araNNN` e serve sua UI em `127.0.0.1:NNN0`.

## Exemplos reais (valores da demo)

```console
$ ./bin/ara929 catalogo --busca simulação
ARA 9xx — Inteligência & Pesquisa: 29 agentes (900–928) + hub 929
linguagens: Go 8 · TypeScript 7 · Python 7 · Rust 7
portas locais: 127.0.0.1:9000–9280 (NNN0 de cada agente)

1 agente(s):
905  Simulação Social — sociedades simuladas para testar ideias [TypeScript · 127.0.0.1:9050 · allyxzs/ara905]

$ ./bin/ara929 catalogo --linguagem Rust
7 agente(s): 903, 907, 911, 915, 919, 923, 927
```

A busca ignora acentos (`quantica` acha o 927) e combina termos. A
sonda pergunta `GET /api/health` em cada porta local e acende a
lâmpada de quem responder como o agente esperado:

```console
$ ./bin/ara929 sonda
🟢 927 Computação Quântica (:9270) — health ok
🟢 928 Vida Artificial (:9280) — health ok
⚪ 900 Orquestrador Multiagente (:9000) — sem resposta (agente parado)
...
```

![Interface do ARA 929](assets/print.png)

![Painel sinóptico da família](assets/grafico.svg)

## Como rodar

Pré-requisito: Node 22.18+ (type stripping nativo). Zero dependências.

```bash
./bin/ara929 demo                              # demonstração determinística
./bin/ara929 catalogo --busca grafos           # busca no catálogo
./bin/ara929 catalogo --linguagem Python       # filtro por linguagem
./bin/ara929 sonda                             # quem está no ar (portas locais)
./bin/ara929 grafico > assets/grafico.svg      # regenera o gráfico
./bin/ara929 serve                             # http://127.0.0.1:9290
make test                                      # testes
```

O catálogo exportado também está em `exemplo/catalogo.json` (conferido
byte a campo pelos testes contra o catálogo do código).

## Interface web

`./bin/ara929 serve` sobe a sala de controle em
**http://127.0.0.1:9290** (só localhost): cúpula estrelada com
telescópio, busca instantânea, filtro por linguagem e o painel
sinóptico com uma placa por agente — número, nome, função, UI-objeto,
linguagem colorida, porta, link para o repo e a lâmpada de estado que
acende ao sondar as portas locais.

## API JSON

| Rota | O que devolve |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara929",...}` |
| `GET /api/demo` | família, contagem por linguagem e catálogo completo |
| `GET /api/catalogo?busca=&linguagem=` | agentes filtrados |
| `GET /api/sonda` | estado de cada porta local 9000–9280 e quantos estão no ar |

## Testes

```bash
node --test tests/*.test.ts
```

8 testes: catálogo completo 900–928 sem buraco (porta, repo e ciclo de
linguagens conferidos), contagem Go 8/TS 7/Python 7/Rust 7, busca sem
acentos e com termos combinados, filtro por linguagem, demo e gráfico
determinísticos, sonda reconhecendo agente no ar e parado, servidor
respondendo health/catálogo/página e `exemplo/catalogo.json` conferindo
com o código.

## Privacidade

Tudo local e privado: servidor só em `127.0.0.1:9290`, sonda restrita
às portas locais da própria família, sem rede externa nem telemetria.
Os links para `allyxzs/araNNN` só abrem se você clicar.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
