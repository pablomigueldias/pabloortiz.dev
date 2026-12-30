import type { Frontmatter } from "./schema";

// Projetos antigos: cards simples, sem página própria. O foco hoje é o Copiloto;
// estes ganham case quando forem revisados.
export type ProjetoAnterior = {
  nome: string;
  descricao: string;
  pilar: Frontmatter["pilar"];
  stack: string[];
  repo: string;
};

export const projetosAnteriores: ProjetoAnterior[] = [
  {
    nome: "Analista de Vendas com IA",
    descricao:
      "Agente que responde perguntas em português sobre 98 mil pedidos reais. A IA escolhe a consulta, o SQL calcula e o código barra número que não veio do banco.",
    pilar: "ia-llms",
    stack: ["Python", "DuckDB", "Streamlit", "OpenRouter"],
    repo: "https://github.com/pablomigueldias/analista-de-vendas-ia",
  },
  {
    nome: "Prompt chaining na AWS",
    descricao:
      "Três chamadas encadeadas ao Claude 3 Haiku via Bedrock, orquestradas por Step Functions, sem Lambda e com o estado passado por JSONata.",
    pilar: "ia-llms",
    stack: ["AWS Step Functions", "Amazon Bedrock", "JSONata"],
    repo: "https://github.com/pablomigueldias/projeto-generative-aws",
  },
  {
    nome: "Detecção de Fraude em Cartão",
    descricao:
      "Detecção de fraude numa base com 0,17% de fraudes, com o limiar escolhido pelo custo do erro. No teste, o custo caiu 83%, supondo 5 por alarme falso.",
    pilar: "dados-ml",
    stack: ["Python", "scikit-learn", "XGBoost", "SHAP"],
    repo: "https://github.com/pablomigueldias/deteccao-fraude-cartao",
  },
];
