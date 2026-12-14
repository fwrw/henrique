import eventAmupe from "@/assets/event-amupe.jpg";
import eventNeon from "@/assets/event-neon.jpg";
import eventNeon2 from "@/assets/event-neon-2.jpg";
import eventRecnplay from "@/assets/event-recnplay.jpg";
import eventRecnplayBooth from "@/assets/event-recnplay-booth.jpg";
import eventSebrae from "@/assets/event-sebrae.jpg";

export interface EventPhoto {
  src: string;
  title: string;
  context: string;
}

// Registros reais de eventos. Usados na galeria da página de agenda.
export const eventPhotos: EventPhoto[] = [
  {
    src: eventRecnplay,
    title: "Rec'n'Play 2026",
    context: "Caruaru · Palestrante",
  },
  {
    src: eventAmupe,
    title: "9º Congresso AMUPE",
    context: "Recife · Inovação a serviço da população",
  },
  {
    src: eventSebrae,
    title: "Sebrae-PE",
    context: "Recife · Ecossistema de inovação",
  },
  {
    src: eventNeon,
    title: "NEON 2026",
    context: "Maceió · Inovação e empreendedorismo",
  },
  {
    src: eventRecnplayBooth,
    title: "Rec'n'Play 2026",
    context: "Caruaru · Sebrae",
  },
  {
    src: eventNeon2,
    title: "NEON 2026",
    context: "Maceió · Encontros do ecossistema",
  },
];
