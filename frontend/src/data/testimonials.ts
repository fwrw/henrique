export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  mock: boolean;
}

// Mock data: substituir por depoimentos reais e autorizados.
export const testimonials: Testimonial[] = [
  {
    quote:
      "O Henrique transforma a própria trajetória em aula. A turma sai com outra perspectiva.",
    name: "Ana Costa",
    role: "Coordenadora · ETE JBL",
    mock: true,
  },
  {
    quote:
      "Poucos mentores entendem tão bem quem está começando de baixo.",
    name: "Rafael Lima",
    role: "Gestor · Sebrae-PE",
    mock: true,
  },
  {
    quote:
      "Ele fala a língua da comunidade e a língua do mercado. Raro.",
    name: "Juliana Alves",
    role: "Fundadora · Hub Canoa Grande",
    mock: true,
  },
  {
    quote:
      "A conversa trouxe ideias práticas e abriu caminhos que eu ainda não enxergava.",
    name: "Marina Souza",
    role: "Educadora · Projeto Horizonte",
    mock: true,
  },
  {
    quote:
      "Henrique conecta experiência real com uma mensagem que inspira a agir.",
    name: "Pedro Nascimento",
    role: "Empreendedor · Coletivo Raiz",
    mock: true,
  },
  {
    quote:
      "Foi um encontro direto, acolhedor e cheio de aprendizados que continuam comigo.",
    name: "Camila Rocha",
    role: "Participante · Jornada Jovem",
    mock: true,
  },
];
