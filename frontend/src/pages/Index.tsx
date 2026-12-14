import { useState } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { ProjectMarquee } from "@/components/ProjectMarquee";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

const Index = () => {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  return (
    <Layout hideFooter noPadding>
      <section className="relative h-screen min-h-[640px] overflow-hidden">
        {/* Dark band behind the project cards, keeps the hero legible in light mode */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 z-0 h-[36vh] -translate-y-1/2 bg-[#050a0b] sm:h-[39vh] md:h-[45vh]" />
        {/* Full-width content area */}
        <div className="absolute inset-y-0 left-0 z-0 w-full">
          {/* Title, above the project cards so it stays legible with larger cards */}
          <div
            className={cn(
              "pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-500",
              hoveredKey ? "opacity-0" : "opacity-100",
            )}
          >
            <h1 className="relative font-display text-[clamp(2.5rem,6vw,5.5rem)] font-bold leading-[0.95] tracking-tight text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.9),0_2px_24px_rgba(0,0,0,0.85)]">
              <span className="block">Prazer, eu sou</span>
              <span className="block">Henrique.</span>
            </h1>
            <p className="relative mt-5 text-sm tracking-wide text-white/85 lg:text-base [text-shadow:0_1px_2px_rgba(0,0,0,0.9),0_2px_16px_rgba(0,0,0,0.9)]">
              {profile.roles}
            </p>
            <p className="relative mt-2 text-[11px] tracking-[0.25em] text-white/[0.7] md:text-xs [text-shadow:0_1px_2px_rgba(0,0,0,0.9),0_2px_14px_rgba(0,0,0,0.9)]">
              — {profile.phrase}
            </p>
          </div>

          {/* Project cards, above the title overlay */}
          <div className="absolute inset-0 z-20 flex items-center">
            <ProjectMarquee
              projects={projects}
              hoveredKey={hoveredKey}
              onHover={setHoveredKey}
              className="hidden lg:block"
            />
            <ProjectMarquee
              projects={projects}
              interactive={false}
              className="lg:hidden"
            />
          </div>

          {/* Bio + CTAs stay above the cards */}
          <div className="absolute inset-x-0 bottom-6 z-30 px-6 lg:bottom-10 lg:px-12">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="hidden max-w-[220px] text-left lg:block">
                <p className="text-[10px] uppercase tracking-[0.3em] text-foreground/40">
                  {profile.locationShort}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-foreground/[0.65]">
                  {profile.shortBio}
                </p>
              </div>

              <div className="flex w-full flex-col items-center gap-3 sm:flex-row sm:justify-center lg:w-auto lg:flex-col lg:items-end xl:flex-row">
                <p className="text-[10px] uppercase tracking-[0.3em] text-foreground/40 lg:hidden">
                  {profile.locationShort}
                </p>
                <Link
                  to="/contato"
                  className="inline-flex w-full items-center justify-center whitespace-nowrap border border-foreground bg-foreground px-5 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-background transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-accent-foreground sm:w-auto"
                >
                  Entre em contato
                </Link>
                <Link
                  to="/agenda"
                  className="inline-flex w-full items-center justify-center whitespace-nowrap border border-foreground/25 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-foreground transition-colors duration-300 hover:border-foreground sm:w-auto"
                >
                  Ver agenda
                </Link>
                <Link
                  to="/sobre"
                  className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap border border-foreground/25 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-foreground transition-colors duration-300 hover:border-foreground sm:w-auto"
                >
                  Sobre
                  <svg
                    aria-hidden="true"
                    className="h-3 w-3"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <path
                      d="M3.5 8h9m0 0L9 4.5M12.5 8 9 11.5"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
