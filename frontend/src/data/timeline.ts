export interface TimelineStep {
  step: string;
  title: string;
  description: string;
}

// Sem datas: os capítulos são exibidos em ordem, com numeração.
export const timeline: TimelineStep[] = [
  {
    step: "01",
    title: "Frigobar",
    description: "Os primeiros trabalhos, antes de tudo.",
  },
  {
    step: "02",
    title: "Mercado",
    description: "Repositor. Rotina, disciplina e contato com gente.",
  },
  {
    step: "03",
    title: "Eletricidade",
    description: "Auxiliar de eletricidade.",
  },
  {
    step: "04",
    title: "Empilhadeira",
    description: "Mecânico de empilhadeiras.",
  },
  {
    step: "05",
    title: "Goiás",
    description: "Trabalho fora de Pernambuco.",
  },
  {
    step: "06",
    title: "Jeep",
    description:
      "Quatro anos na linha de produção de uma indústria automotiva.",
  },
  {
    step: "07",
    title: "Programação",
    description: "O curso que abriu uma porta que parecia impossível.",
  },
  {
    step: "08",
    title: "Hackathon",
    description: "A vitória no Hub Canoa Grande que virou o jogo.",
  },
  {
    step: "09",
    title: "Empreendedorismo",
    description: "Capyvara, Porto Digital, Centelha 3 e o presente.",
  },
];
