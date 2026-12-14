import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Layout } from "@/components/Layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  eventDateParts,
  formatEventDay,
  formatEventMonth,
  getPastEvents,
  getUpcomingEvents,
  groupEventsByYear,
  type AgendaEvent,
} from "@/data/agenda";
import { eventPhotos } from "@/data/eventPhotos";
import { talkThemes } from "@/data/talks";
import { cn } from "@/lib/utils";

function EventRow({
  event,
  compact = false,
}: {
  event: AgendaEvent;
  compact?: boolean;
}) {
  const date = eventDateParts(event.date);
  const location = [event.venue, event.city].filter(Boolean).join(" · ");
  const body = (
    <div
      className={cn(
        "grid grid-cols-[3.5rem_1fr_auto] items-baseline gap-4 md:grid-cols-[4.5rem_1fr_auto] md:gap-8",
        compact ? "py-4" : "py-5 md:py-7",
      )}
    >
      <div className="flex flex-col">
        {date.day !== undefined && (
          <span
            className={cn(
              "font-display font-bold leading-none",
              compact ? "text-lg" : "text-3xl md:text-4xl",
            )}
          >
            {formatEventDay(event.date)}
          </span>
        )}
        <span className="mt-1 text-[9px] uppercase tracking-[0.25em] text-muted-foreground">
          {formatEventMonth(event.date)}
          {date.day === undefined && ` ${date.year}`}
        </span>
      </div>

      <div>
        <p
          className={cn(
            compact
              ? "text-base md:text-lg"
              : "font-display text-lg font-semibold leading-tight md:text-2xl",
          )}
        >
          {event.title}
        </p>
        <p className="mt-1 text-xs text-muted-foreground md:text-sm">
          {location}
        </p>
      </div>

      <span className="border border-separator px-2 py-1 text-[9px] uppercase tracking-[0.2em] text-muted-foreground md:text-[10px]">
        {event.type}
      </span>
    </div>
  );

  const className = "block border-b border-separator transition-colors";

  if (event.link) {
    return (
      <a
        href={event.link}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(className, "hover:bg-hover-bg")}
      >
        {body}
      </a>
    );
  }

  return <div className={className}>{body}</div>;
}

const Agenda = () => {
  const upcoming = getUpcomingEvents();
  const past = getPastEvents();
  const pastGroups = groupEventsByYear(past);

  return (
    <Layout showEchelonFooter>
      <section className="container-wide pt-16 pb-10 md:pt-24 md:pb-14">
        <h1 className="text-display animate-fade-in-up">Agenda</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground animate-fade-in-up">
          Onde você pode me encontrar — e por onde já passei.
        </p>
      </section>

      {/* Past events, collapsed by default */}
      <section className="container-wide pb-12 md:pb-16">
        <Accordion type="single" collapsible className="border-t border-separator">
          <AccordionItem value="passado" className="border-b border-separator">
            <AccordionTrigger className="py-6 text-label hover:no-underline">
              <span className="flex items-center gap-3">
                Já aconteceram
                <span className="text-foreground/40">
                  ({past.length})
                </span>
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-6">
              {pastGroups.map((group) => (
                <div key={group.year} className="mb-8 last:mb-0">
                  <p className="text-label mb-2">{group.year}</p>
                  {group.events.map((event) => (
                    <EventRow
                      key={`${event.date}-${event.title}`}
                      event={event}
                      compact
                    />
                  ))}
                </div>
              ))}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      {/* Upcoming events, open by default */}
      <section className="container-wide pb-16 md:pb-24">
        <div className="flex items-end justify-between gap-6 border-b border-separator pb-6">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Próximas paradas
          </h2>
          <p className="hidden text-label md:block">
            {upcoming.length}{" "}
            {upcoming.length === 1 ? "evento" : "eventos"}
          </p>
        </div>

        {upcoming.length > 0 ? (
          <div>
            {upcoming.map((event) => (
              <EventRow
                key={`${event.date}-${event.title}`}
                event={event}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 border border-separator p-8 md:p-12">
            <p className="font-display text-2xl font-semibold md:text-3xl">
              Sem datas abertas no momento.
            </p>
            <p className="mt-3 max-w-lg text-muted-foreground">
              Quer levar essa conversa para o seu evento, escola ou empresa?
              Me chama que a gente encontra uma data.
            </p>
            <Link
              to="/contato"
              className="mt-6 inline-flex items-center gap-2 border border-foreground px-5 py-3 text-[11px] uppercase tracking-[0.2em] transition-colors hover:bg-foreground hover:text-background"
            >
              Falar sobre um evento
              <ArrowUpRight size={14} />
            </Link>
          </div>
        )}
      </section>

      {/* Talk themes */}
      <section className="container-wide pb-24">
        <div className="flex items-end justify-between gap-6 border-b border-separator pb-6">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Temas
          </h2>
          <p className="hidden text-label md:block">
            {talkThemes.length} temas
          </p>
        </div>

        <div className="mt-10 grid gap-px bg-separator md:grid-cols-2">
          {talkThemes.map((theme, index) => (
            <article
              key={theme.title}
              className="bg-background p-6 md:p-8"
            >
              <p className="text-label">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold leading-tight md:text-2xl">
                {theme.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {theme.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Event gallery */}
      <section className="container-wide pb-24">
        <div className="flex items-end justify-between gap-6 border-b border-separator pb-6">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Registros
          </h2>
          <p className="hidden text-label md:block">
            {eventPhotos.length} momentos
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {eventPhotos.map((photo) => (
            <figure
              key={photo.src}
              className="group relative aspect-[4/5] overflow-hidden bg-secondary"
            >
              <img
                src={photo.src}
                alt={`${photo.title} — ${photo.context}`}
                loading="lazy"
                className="h-full w-full object-cover brightness-[0.72] transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.03] group-hover:brightness-100"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/50 to-transparent p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-foreground/60">
                  {photo.context}
                </p>
                <p className="mt-1 font-display text-base font-semibold leading-tight md:text-lg">
                  {photo.title}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default Agenda;
