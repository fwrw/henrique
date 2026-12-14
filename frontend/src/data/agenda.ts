export type EventType =
  | "Palestra"
  | "Mentoria"
  | "Podcast"
  | "Painel"
  | "Demoday"
  | "Apresentação"
  | "Evento";

export interface AgendaEvent {
  date: string;
  title: string;
  type: EventType;
  city?: string;
  venue?: string;
  link?: string;
  mock: boolean;
}

export const agenda: AgendaEvent[] = [
  {
    date: "2026-12-15",
    title: "Demoday Programa de Formação Empreendedora",
    type: "Demoday",
    city: "Recife",
    venue: "N.E.R.D., UFPE",
    mock: false,
  },
  {
    date: "2026-11",
    title: "AgresTI",
    type: "Evento",
    city: "Garanhuns",
    mock: false,
  },
  {
    date: "2026-11",
    title: "Educação Empreendedora Sebrae",
    type: "Evento",
    city: "Recife",
    mock: false,
  },
  {
    date: "2026-11",
    title: "Vitrine de Inovação",
    type: "Evento",
    venue: "Parque.tec",
    mock: false,
  },
  {
    date: "2026-11",
    title: "Rec'n'Play",
    type: "Evento",
    city: "Recife",
    mock: false,
  },
  {
    date: "2026-10",
    title: "Ponto Cidadão",
    type: "Evento",
    city: "Igarassu",
    mock: false,
  },
  {
    date: "2026-10",
    title: "Seminário de Educação Empreendedora",
    type: "Evento",
    city: "Recife",
    mock: false,
  },
  {
    date: "2026-09",
    title: "Mangue.bit",
    type: "Apresentação",
    city: "Recife",
    mock: false,
  },
  {
    date: "2026-08",
    title: "Rec'n'Play — Capítulo Saúde",
    type: "Evento",
    city: "Recife",
    mock: false,
  },
  {
    date: "2026-06",
    title: "NEON",
    type: "Evento",
    city: "Alagoas",
    mock: false,
  },
];

const MONTHS = [
  "JAN",
  "FEV",
  "MAR",
  "ABR",
  "MAI",
  "JUN",
  "JUL",
  "AGO",
  "SET",
  "OUT",
  "NOV",
  "DEZ",
];

export function eventDateParts(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return { year, month, day: Number.isNaN(day) ? undefined : day };
}

export function formatEventDate(iso: string) {
  const { day, month, year } = eventDateParts(iso);
  const monthLabel = MONTHS[month - 1];
  return day === undefined
    ? `${monthLabel} ${year}`
    : `${String(day).padStart(2, "0")} ${monthLabel}`;
}

export function formatEventDay(iso: string) {
  const day = eventDateParts(iso).day;
  return day === undefined ? "" : String(day).padStart(2, "0");
}

export function formatEventMonth(iso: string) {
  return MONTHS[eventDateParts(iso).month - 1];
}

function eventTimestamp(iso: string) {
  const { year, month, day } = eventDateParts(iso);
  return new Date(year, month - 1, day ?? 1).getTime();
}

function eventEndTimestamp(iso: string) {
  const { year, month, day } = eventDateParts(iso);
  const lastDay = day ?? new Date(year, month, 0).getDate();
  return new Date(year, month - 1, lastDay).getTime();
}

function startOfDay(timestamp: number) {
  const date = new Date(timestamp);
  date.setHours(0, 0, 0, 0);
  return date.getTime();
}

export function getUpcomingEvents(events = agenda, now = Date.now()) {
  const today = startOfDay(now);
  return events
    .filter((event) => eventEndTimestamp(event.date) >= today)
    .sort((a, b) => eventTimestamp(a.date) - eventTimestamp(b.date));
}

export function getPastEvents(events = agenda, now = Date.now()) {
  const today = startOfDay(now);
  return events
    .filter((event) => eventEndTimestamp(event.date) < today)
    .sort((a, b) => eventTimestamp(b.date) - eventTimestamp(a.date));
}

export function groupEventsByYear(events: AgendaEvent[]) {
  return events.reduce<{ year: number; events: AgendaEvent[] }[]>(
    (groups, event) => {
      const year = eventDateParts(event.date).year;
      const current = groups[groups.length - 1];
      if (current && current.year === year) {
        current.events.push(event);
      } else {
        groups.push({ year, events: [event] });
      }
      return groups;
    },
    [],
  );
}
