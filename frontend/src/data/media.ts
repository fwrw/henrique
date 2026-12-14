export interface MediaItem {
  title: string;
  outlet: string;
  type: string;
  url?: string;
}

// Links pendentes: a interface mostra "em breve" quando não houver URL.
export const media: MediaItem[] = [
  {
    title: "Podcast Ponto de Luz",
    outlet: "Ponto de Luz",
    type: "Podcast",
  },
  {
    title: "Canoa Grande",
    outlet: "Canoa Grande",
    type: "Podcast",
  },
];
