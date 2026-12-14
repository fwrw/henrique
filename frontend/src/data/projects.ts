import capyvaraLogo from "@/assets/capyvara-logo.jpg";
import capyvaraSchool from "@/assets/capyvara-school.jpg";
import ranggoLogo from "@/assets/ranggo-logo.jpg";
import ranggoTalk from "@/assets/ranggo-talk.jpg";
import ranggoTeam from "@/assets/ranggo-team.jpg";
import ranggoSchool from "@/assets/ranggo-school.jpg";
import ranggoOds from "@/assets/ranggo-ods.jpg";
import ranggoPitch from "@/assets/ranggo-pitch.jpg";
import ranggoEsg from "@/assets/ranggo-esg.jpg";
import academyLogo from "@/assets/capyacademy-logo.jpg";
import academyClass from "@/assets/academy-class.jpg";
import academyTeam from "@/assets/academy-team.jpg";
import academyWorkshop from "@/assets/academy-workshop.jpg";
import academyPhoto from "@/assets/academy.jpeg";
import hubTeam from "@/assets/hub-team.jpg";
import hubTeamWide from "@/assets/hub-team-wide.jpg";
import hubTeamGroup from "@/assets/hub-team-group.jpg";
import hubTeamCertificate from "@/assets/hub-team-certificate.jpg";
import hubPanel from "@/assets/hub-panel.jpg";
import capyvaraMarqueeBrand from "@/assets/project-marquee/capyvara-brand.jpg";
import capyvaraMarqueeTalk from "@/assets/project-marquee/capyvara-talk.jpg";
import ranggoMarqueePresentation from "@/assets/project-marquee/ranggo-presentation.jpg";
import ranggoMarqueeTeam from "@/assets/project-marquee/ranggo-team.jpg";
import academyMarqueeBrand from "@/assets/project-marquee/academy-brand.jpg";
import academyMarqueeTeam from "@/assets/project-marquee/academy-team.jpg";
import hubMarqueeTeam from "@/assets/project-marquee/hub-team.jpg";
import hubMarqueeMeeting from "@/assets/project-marquee/hub-meeting.jpg";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  tags: string[];
  period: string;
  role: string;
  description: string;
  coverImage: string;
  marqueeImages: [string, string];
  // "logo" covers are brand lockups; the project page gives them a poster layout.
  coverType: "photo" | "logo";
  images: string[];
}

// Imagens principais são as mesmas na home, na lista e no topo da página do projeto.
export const projects: Project[] = [
  {
    id: "capyvara",
    title: "Capyvara",
    subtitle: "Impact House",
    category: "Impact House",
    tags: ["IMPACTO SOCIAL", "TECNOLOGIA"],
    period: "Em operação",
    role: "Fundador",
    description:
      "A Impact House que cria soluções disruptivas — em tecnologia, metodologia ou produto — sempre com o impacto social no centro. É a casa que conecta os projetos e a visão de que inovação não deve ser privilégio de poucos.",
    coverImage: capyvaraLogo,
    marqueeImages: [capyvaraMarqueeBrand, capyvaraMarqueeTalk],
    coverType: "logo",
    images: [capyvaraSchool],
  },
  {
    id: "ranggo",
    title: "Ranggo",
    subtitle: "Alimentação escolar",
    category: "Plataforma",
    tags: ["FOODTECH", "GESTÃO PÚBLICA"],
    period: "Em operação",
    role: "Fundador",
    description:
      "Plataforma de gestão da alimentação escolar que integra secretarias, escolas, fornecedores e famílias. O objetivo é reduzir custos, dar transparência ao processo e colocar o aluno no centro da alimentação escolar.",
    coverImage: ranggoLogo,
    marqueeImages: [ranggoMarqueePresentation, ranggoMarqueeTeam],
    coverType: "logo",
    images: [
      ranggoTalk,
      ranggoTeam,
      ranggoSchool,
      ranggoOds,
      ranggoPitch,
      ranggoEsg,
    ],
  },
  {
    id: "capyvara-academy",
    title: "Capyvara Academy",
    subtitle: "Educação empreendedora",
    category: "Formação",
    tags: ["EDUCAÇÃO", "EMPREENDEDORISMO"],
    period: "Em operação",
    role: "Fundador",
    description:
      "Frente de formação e desenvolvimento de pessoas por meio da educação empreendedora. Desenvolvemos soft e hard skills para quem quer transformar ideias em projetos — e projetos em impacto.",
    coverImage: academyLogo,
    marqueeImages: [academyMarqueeBrand, academyMarqueeTeam],
    coverType: "logo",
    images: [academyPhoto, academyClass, academyTeam, academyWorkshop],
  },
  {
    id: "hub-canoa-grande",
    title: "Hub Canoa Grande",
    subtitle: "Inovação no litoral norte",
    category: "Hub",
    tags: ["ECOSSISTEMA", "INOVAÇÃO"],
    period: "Gestão",
    role: "Gestão",
    description:
      "Faço parte da gestão do Hub Canoa Grande, o hub pioneiro em inovação do Litoral Norte de Pernambuco. Conectamos pessoas, projetos e oportunidades para inovar com impacto social.",
    coverImage: hubTeam,
    marqueeImages: [hubMarqueeTeam, hubMarqueeMeeting],
    coverType: "photo",
    images: [hubTeamWide, hubTeamGroup, hubTeamCertificate, hubPanel],
  },
];
