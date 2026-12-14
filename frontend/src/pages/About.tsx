import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Layout } from "@/components/Layout";
import { profile } from "@/data/profile";
import { timeline } from "@/data/timeline";
import { awards } from "@/data/awards";
import { media } from "@/data/media";
import mangueBitEvento from "@/assets/mangue-bit-evento.jpeg";

/*
const pressKit = [
  { title: "Mini-bio", format: "PDF", description: "Apresentação curta para eventos." },
  { title: "Foto em alta", format: "JPG", description: "Retrato em alta resolução." },
  { title: "Portfólio", format: "PDF", description: "Projetos e histórico completo." },
];
*/

const About = () => {
  const [selectedTimelineItem, setSelectedTimelineItem] = useState(0);
  const timelineViewportRef = useRef<HTMLDivElement>(null);
  const timelineListRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const viewport = timelineViewportRef.current;
    const item = timelineListRef.current?.children[
      selectedTimelineItem
    ] as HTMLElement | undefined;

    if (!viewport || !item) return;

    const targetScrollLeft =
      viewport.scrollLeft +
      item.getBoundingClientRect().left -
      viewport.getBoundingClientRect().left;

    viewport.scrollTo({ left: targetScrollLeft, behavior: "smooth" });
  }, [selectedTimelineItem]);

  return (
    <Layout showEchelonFooter>
      <section className="container-wide pt-16 pb-16 md:pt-24 md:pb-20">
        <h1 className="text-display animate-fade-in-up">Sobre</h1>

        <div className="mt-10 grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_minmax(280px,420px)] md:gap-16">
          <div
            className="max-w-3xl space-y-6 text-lg leading-relaxed text-muted-foreground animate-fade-in-up md:text-xl"
            style={{ animationDelay: "0.1s" }}
          >
            {profile.bio.map((paragraph, index) => (
              <p
                key={index}
                className={index === 0 ? "text-foreground" : undefined}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <figure className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <img
              src={mangueBitEvento}
              alt="Henrique em evento do Mangue Bit"
              className="aspect-[4/5] w-full object-cover"
            />
          </figure>
        </div>
      </section>

      {/* Trajetória */}
      <section className="container-wide pb-16 md:pb-24">
        <div className="grid gap-10 md:grid-cols-[240px_1fr] md:gap-20">
          <div>
            <h2 className="text-headline">Trajetória</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Nove capítulos, sem atalho.
            </p>
          </div>

          <div className="relative min-w-0">
            <div
              ref={timelineViewportRef}
              className="overflow-x-auto overscroll-x-contain pb-4"
            >
              <ol
                ref={timelineListRef}
                className="relative flex min-w-max border-t border-separator"
              >
                {timeline.map((step) => (
                  <li
                    key={step.step}
                    className="relative w-64 shrink-0 pt-8 pr-8 md:w-72"
                  >
                    <span className="absolute -top-[3.5px] left-0 h-[7px] w-[7px] bg-foreground" />
                    <p className="text-label">{step.step}</p>
                    <h3 className="mt-1 font-display text-2xl font-semibold md:text-3xl">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-muted-foreground">
                      {step.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
            {selectedTimelineItem > 0 && (
              <button
                type="button"
                aria-label="Voltar um item na trajetória"
                onClick={() =>
                  setSelectedTimelineItem((selected) =>
                    Math.max(selected - 1, 0),
                  )
                }
                className="absolute left-0 top-0 bottom-4 flex w-12 items-center justify-start bg-gradient-to-r from-background to-transparent pl-2 text-foreground"
              >
                <ArrowLeft size={20} />
              </button>
            )}
            {selectedTimelineItem < timeline.length - 1 && (
              <button
                type="button"
                aria-label="Avançar um item na trajetória"
                onClick={() =>
                  setSelectedTimelineItem((selected) =>
                    Math.min(selected + 1, timeline.length - 1),
                  )
                }
                className="absolute right-0 top-0 bottom-4 flex w-12 items-center justify-end bg-gradient-to-l from-background to-transparent pr-2 text-foreground"
              >
                <ArrowRight size={20} />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Conquistas */}
      <section className="container-wide pb-16 md:pb-24">
        <div className="grid gap-10 md:grid-cols-[240px_1fr] md:gap-20">
          <h2 className="text-headline">
            Conquistas
            <br />
            e prêmios
          </h2>

          <ul className="border-t border-separator">
            {awards.map((award) => (
              <li
                key={award.title}
                className="grid grid-cols-1 gap-1 border-b border-separator py-5 md:grid-cols-[120px_1fr] md:gap-8"
              >
                <span className="text-label text-foreground">
                  {award.result}
                </span>
                <div>
                  <p className="text-lg">{award.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {award.org}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Mentoria */}
      <section className="container-wide pb-16 md:pb-24">
        <div className="grid gap-10 border-y border-separator py-10 md:grid-cols-[240px_1fr] md:gap-20 md:py-14">
          <h2 className="text-headline">Mentoria</h2>
          <div>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              {profile.mentorship}
            </p>
            <Link
              to="/contato"
              className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-foreground transition-colors hover:text-accent"
            >
              Falar sobre mentoria
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Mídia */}
      <section className="container-wide pb-16 md:pb-24">
        <div className="grid gap-10 md:grid-cols-[240px_1fr] md:gap-20">
          <h2 className="text-headline">Na mídia</h2>

          <ul className="border-t border-separator">
            {media.map((item) => (
              <li
                key={item.title}
                className="flex items-center justify-between gap-4 border-b border-separator py-4"
              >
                <div>
                  <p className="text-lg">{item.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.type} · {item.outlet}
                  </p>
                </div>
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-foreground hover:text-accent"
                  >
                    Ouvir
                    <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    Link em breve
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/*
      <section
        id="kit-de-imprensa"
        className="container-wide scroll-mt-28 pb-16 md:pb-24"
      >
        <div className="grid gap-10 md:grid-cols-[240px_1fr] md:gap-20">
          <div>
            <h2 className="text-headline">
              Kit de
              <br />
              imprensa
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Material para organizadores, jornalistas e parceiros.
            </p>
          </div>

          <div className="grid gap-px bg-separator sm:grid-cols-3">
            {pressKit.map((item) => (
              <div key={item.title} className="bg-background p-6">
                <p className="text-label">{item.format}</p>
                <p className="mt-3 text-lg">{item.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.description}
                </p>
                <span className="mt-6 inline-block border border-separator px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Em breve
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
      */}

      {/* Ecossistema */}
      <section className="container-wide pb-24">
        <div className="grid gap-10 md:grid-cols-[240px_1fr] md:gap-20">
          <h2 className="text-headline">Onde já passou</h2>
          <ul className="grid gap-x-12 sm:grid-cols-2">
            {profile.ecosystem.map((item) => (
              <li
                key={item}
                className="border-b border-separator py-3 text-lg"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Layout>
  );
};

export default About;
