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
    nome: "Prompt chaining na AWS",
    descricao:
      "Três chamadas encadeadas ao Claude 3 Haiku via Bedrock, orquestradas por Step Functions, sem Lambda e com o estado passado por JSONata.",
    pilar: "ia-llms",
    stack: ["AWS Step Functions", "Amazon Bedrock", "JSONata"],
    repo: "https://github.com/pablomigueldias/projeto-generative-aws",
  },
  {
    nome: "Analisador de Opiniões (PT-BR)",
    descricao:
      'Sentimento e aspectos ("bateria", "preço", "tela") em opiniões em português, com BERTweet PT-BR e spaCy, rodando offline.',
    pilar: "ia-llms",
    stack: ["Python", "spaCy", "Transformers"],
    repo: "https://github.com/pablomigueldias/analisador-opinioes",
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
