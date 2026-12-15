// UI-objeto: sala de controle de observatório — cúpula com estrelas no
// topo e painel sinóptico de placas 900–928 com lâmpadas de estado.

export const pagina = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 929 — Central de Inteligência</title>
<style>
  * { box-sizing: border-box; }
  body { margin:0; font-family: Georgia, 'Times New Roman', serif; color:#e6edfb;
    background: radial-gradient(1100px 600px at 50% -12%, #1c2a4d, #0a0f1e 65%); min-height:100vh; }
  .sala { max-width:1080px; margin:0 auto; padding:0 20px 42px; }
  .cupula { position:relative; height:170px; margin:0 -20px; overflow:hidden;
    background: radial-gradient(720px 300px at 50% 130%, #2c4478, #0d1630 70%);
    border-bottom:3px solid #3d5a96; }
  .estrela { position:absolute; border-radius:50%; background:#fff; opacity:.85; }
  .fenda { position:absolute; left:50%; top:-8px; width:64px; height:150px; margin-left:-32px;
    background:linear-gradient(180deg,#060a18,#101c3a); border-left:3px solid #3d5a96;
    border-right:3px solid #3d5a96; transform:rotate(9deg); transform-origin:top center; }
  .telescopio { position:absolute; left:50%; bottom:6px; margin-left:-14px; font-size:52px;
    transform:rotate(-24deg); filter:drop-shadow(0 4px 6px #000a); }
  .placa { display:inline-block; margin-top:22px; border:2px solid #3d5a96; border-radius:6px;
    padding:10px 18px; background:linear-gradient(180deg,#1a2a4f,#121f3d);
    box-shadow: inset 0 1px 0 #7aa2f755, 0 4px 14px #0009; }
  .placa h1 { margin:0; font-size:26px; font-weight:normal; color:#c9d6f2; }
  .placa p { margin:3px 0 0; font-size:13.5px; color:#93a5c9; font-style:italic; }
  .controles { display:flex; flex-wrap:wrap; gap:10px; align-items:center; margin:20px 0 6px; }
  input[type=search] { flex:1; min-width:220px; background:#0d1630; color:#e6edfb;
    border:1.5px solid #3d5a96; border-radius:8px; padding:10px 14px; font-size:15px;
    font-family:inherit; }
  button { font-family:inherit; cursor:pointer; border-radius:8px; border:1.5px solid #3d5a96;
    background:linear-gradient(180deg,#24365f,#182747); color:#dbe6fc; padding:9px 15px; font-size:14px; }
  button.ativo { background:linear-gradient(180deg,#7aa2f7,#4a6fc0); color:#0a1226; font-weight:bold; }
  button.principal { background:linear-gradient(180deg,#8fd14f,#5d9c2e); border-color:#5d9c2e;
    color:#12240a; font-weight:bold; }
  .resumo { font-family:ui-monospace,monospace; font-size:13px; color:#93a5c9; margin:8px 0 14px; }
  .painel { display:grid; grid-template-columns:repeat(auto-fill,minmax(218px,1fr)); gap:14px; }
  .placa-agente { background:linear-gradient(180deg,#16203a,#101830); border:1.5px solid #2c4478;
    border-radius:12px; padding:14px 15px; box-shadow:0 8px 22px #0008; position:relative; }
  .placa-agente .numero { font-family:ui-monospace,monospace; font-size:22px; color:#fff; }
  .lampada { position:absolute; top:14px; right:14px; width:15px; height:15px; border-radius:50%;
    background:#3a4a6e; border:2px solid #22325a; }
  .lampada.no-ar { background:#8fd14f; box-shadow:0 0 12px #8fd14fcc; }
  .lampada.parado { background:#5a3a3a; }
  .placa-agente h3 { margin:4px 0 3px; font-size:16.5px; font-weight:normal; color:#c9d6f2; }
  .placa-agente .funcao { font-size:13px; color:#93a5c9; font-style:italic; min-height:34px; }
  .placa-agente .objeto { font-size:12.5px; color:#6f82ab; margin-top:5px; }
  .placa-agente .meta { display:flex; justify-content:space-between; margin-top:10px;
    font-family:ui-monospace,monospace; font-size:12px; }
  .linguagem { padding:2px 8px; border-radius:20px; border:1.5px solid; }
  .placa-agente a { color:#7aa2f7; text-decoration:none; }
  .placa-agente a:hover { text-decoration:underline; }
  .rodape { margin-top:22px; font-size:13px; color:#6f82ab; font-style:italic; }
</style>
</head>
<body>
<div class="sala">
  <div class="cupula" id="cupula">
    <div class="fenda"></div>
    <div class="telescopio">🔭</div>
  </div>
  <div class="placa">
    <h1>🛰 ARA 929 — Central de Inteligência</h1>
    <p>Sala de controle do observatório · painel sinóptico da família 9xx (127.0.0.1:9290)</p>
  </div>

  <div class="controles">
    <input type="search" id="busca" placeholder="Buscar por nome, função, objeto ou número… (ex.: simulação, grafos, 927)">
    <button data-linguagem="" class="ativo">todas</button>
    <button data-linguagem="Go">Go</button>
    <button data-linguagem="TypeScript">TypeScript</button>
    <button data-linguagem="Python">Python</button>
    <button data-linguagem="Rust">Rust</button>
    <button class="principal" id="sondar">📡 sondar portas locais</button>
  </div>
  <div class="resumo" id="resumo">carregando catálogo…</div>
  <div class="painel" id="painel"></div>
  <p class="rodape">A sonda só conversa com 127.0.0.1 nas portas da família (9000–9280):
  lâmpada verde = agente no ar respondendo /api/health. Nenhum dado sai desta máquina.</p>
</div>
<script>
const $ = id => document.getElementById(id);
const cores = { Go:"#5cc8d7", TypeScript:"#7aa2f7", Python:"#f2c94c", Rust:"#e07a4f" };
let linguagem = "", estados = {};
// Estrelas da cúpula (posições fixas pseudoaleatórias).
for (let i = 0; i < 90; i++) {
  const e = document.createElement("div"); e.className = "estrela";
  let x = Math.sin(i * 127.1) * 43758.5; x -= Math.floor(x);
  let y = Math.sin(i * 311.7) * 12543.1; y -= Math.floor(y);
  const tam = 1 + (i % 3);
  e.style.cssText = "left:" + (x * 100) + "%;top:" + (y * 82) + "%;width:" + tam + "px;height:" + tam + "px";
  $("cupula").appendChild(e);
}
async function carregar() {
  const params = new URLSearchParams({ busca: $("busca").value, linguagem });
  const dados = await (await fetch("/api/catalogo?" + params)).json();
  $("resumo").textContent = dados.agentes.length + " de 29 agentes · família ARA 9xx " +
    "Inteligência & Pesquisa (900–928) + hub 929";
  $("painel").innerHTML = dados.agentes.map(a => {
    const estado = estados[a.numero];
    const classe = estado === undefined ? "" : (estado ? "no-ar" : "parado");
    return '<article class="placa-agente">' +
      '<div class="lampada ' + classe + '" title="' + (estado === undefined ? "não sondado" : estado ? "no ar" : "parado") + '"></div>' +
      '<div class="numero">' + a.numero + '</div>' +
      "<h3>" + a.nome + "</h3>" +
      '<div class="funcao">' + a.funcao + "</div>" +
      '<div class="objeto">🖼 ' + a.objeto + "</div>" +
      '<div class="meta"><span class="linguagem" style="color:' + cores[a.linguagem] +
        ";border-color:" + cores[a.linguagem] + '">' + a.linguagem + "</span>" +
        '<span>:' + a.porta + "</span>" +
        '<a href="https://github.com/' + a.repo + '" target="_blank" rel="noopener">' + a.repo + "</a></div>" +
      "</article>";
  }).join("");
}
$("busca").oninput = carregar;
document.querySelectorAll("[data-linguagem]").forEach(btn => btn.onclick = () => {
  document.querySelectorAll("[data-linguagem]").forEach(b => b.classList.remove("ativo"));
  btn.classList.add("ativo");
  linguagem = btn.dataset.linguagem;
  carregar();
});
$("sondar").onclick = async () => {
  $("resumo").textContent = "sondando 127.0.0.1:9000–9280…";
  const dados = await (await fetch("/api/sonda")).json();
  estados = {};
  dados.sondas.forEach(s => estados[s.numero] = s.noAr);
  await carregar();
  $("resumo").textContent += " · " + dados.noAr + " agente(s) no ar agora";
};
carregar();
</script>
</body>
</html>
`;
