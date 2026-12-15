// Catálogo completo da família ARA 9xx — Inteligência & Pesquisa (900–928).
// Nome e função vêm da definição da família; linguagem segue o ciclo
// Go/TypeScript/Python/Rust a partir do 900; porta local é NNN0.

export interface Agente {
  numero: number;
  nome: string;
  funcao: string;
  linguagem: "Go" | "TypeScript" | "Python" | "Rust";
  porta: number;
  objeto: string; // a UI-objeto de cada agente
  repo: string;
}

const base: Array<[number, string, string, string]> = [
  [900, "Orquestrador Multiagente", "equipes de agentes trabalhando juntas", "central de despacho ferroviário"],
  [901, "Pesquisa Profunda", "investigação longa com fontes e evidências", "dossiê de investigador com barbante"],
  [902, "Previsão & Cenários", "futuros prováveis, sinais fracos e apostas", "barômetro de latão"],
  [903, "Grafos de Conhecimento", "entidades, relações e perguntas complexas", "carta celeste de constelações"],
  [904, "Gêmeo Digital", "réplicas vivas de sistemas, casas e cidades", "maquete de casa em corte"],
  [905, "Simulação Social", "sociedades simuladas para testar ideias", "praça de cidadezinha vista de cima"],
  [906, "Robótica", "percepção, planejamento e controle de robôs", "bancada com braço robótico"],
  [907, "Visão Computacional", "máquinas que enxergam e entendem cenas", "câmera de fole antiga"],
  [908, "Semântica", "significado, contexto e linguagem profunda", "fichário de biblioteca"],
  [909, "Raciocínio", "lógica, prova e resolução de problemas difíceis", "lousa de demonstração com giz"],
  [910, "Memória Longa", "memória persistente e seletiva para agentes", "arquivo de gavetas de madeira"],
  [911, "Aprendizado Contínuo", "agentes que melhoram com a experiência", "escada de treino de academia antiga"],
  [912, "Ética & Alinhamento", "valores, limites e decisões responsáveis", "balança de tribunal"],
  [913, "Segurança de IA", "defesa contra abusos, injeções e vazamentos", "porta blindada de cofre"],
  [914, "Interpretabilidade", "por que o modelo decidiu o que decidiu", "microscópio de latão"],
  [915, "Ciência Aberta", "papers, dados e reprodutibilidade para todos", "estante de biblioteca pública"],
  [916, "Descoberta Científica", "hipóteses, experimentos e análise assistida", "bancada de laboratório com frascos"],
  [917, "Clima & Planeta", "dados climáticos, riscos e adaptação", "globo terrestre de mesa"],
  [918, "Espaço", "astronomia, missões e o céu em tempo real", "observatório com cúpula e telescópio"],
  [919, "Biologia Computacional", "genomas, proteínas e vida em dados", "fita de sequenciamento"],
  [920, "Economia & Mercados", "sinais, ciclos e leitura de mercados", "pregão antigo com fita ticker"],
  [921, "Cidades Inteligentes", "mobilidade, serviços e vida urbana em dados", "planta de cidade em mesa de urbanismo"],
  [922, "Energia", "geração, rede e transição energética inteligente", "usina em corte com turbinas"],
  [923, "Transporte Autônomo", "veículos que percebem, decidem e dirigem", "pista de testes vista de cima"],
  [924, "Saúde de Precisão", "pesquisa médica personalizada e evidências", "bancada de laboratório clínico"],
  [925, "Educação do Futuro", "tutores, currículos vivos e novas escolas", "sala de aula com trilha de pegadas"],
  [926, "Interfaces Neurais", "cérebro e máquina conversando", "capacete de eletrodos com osciloscópio"],
  [927, "Computação Quântica", "algoritmos e simuladores do mundo quântico", "esfera de Bloch de latão"],
  [928, "Vida Artificial", "evolução, emergência e criaturas digitais", "terrário de vidro com criaturinhas"],
];

const ciclo: Agente["linguagem"][] = ["Go", "TypeScript", "Python", "Rust"];

export const catalogo: Agente[] = base.map(([numero, nome, funcao, objeto]) => ({
  numero,
  nome,
  funcao,
  linguagem: ciclo[(numero - 900) % 4],
  porta: numero * 10,
  objeto,
  repo: `allyxzs/ara${numero}`,
}));

export const familia = {
  nome: "ARA 9xx — Inteligência & Pesquisa",
  hub: "ARA 929 — Central de Inteligência",
  total: catalogo.length,
  primeiro: catalogo[0].numero,
  ultimo: catalogo[catalogo.length - 1].numero,
};
