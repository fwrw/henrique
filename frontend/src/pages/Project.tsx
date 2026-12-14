import { useParams, Navigate, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Layout } from "@/components/Layout";
import { projects } from "@/data/projects";

const Project = () => {
  const { id } = useParams();
  const project = projects.find((item) => item.id === id);

  if (!project) {
    return <Navigate to="/projetos" replace />;
  }

  const hasLogoCover = project.coverType === "logo";

  return (
    <Layout noPadding headerRevealMode showEchelonFooter>
      {hasLogoCover ? (
        /* Brand cover hero */
        <section className="relative flex min-h-screen items-center overflow-hidden">
          <img
            src={project.coverImage}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full scale-125 object-cover opacity-40 blur-3xl"
          />
          <div className="absolute inset-0 bg-background/65" />

          <div className="container-wide relative z-10 grid w-full items-center gap-10 py-28 md:py-32 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div className="animate-fade-in">
              <p className="text-label">{project.category}</p>
              <h1 className="mt-4 font-display text-5xl font-bold leading-[0.95] tracking-tight md:text-7xl lg:text-8xl">
                {project.title}
              </h1>
              <p className="mt-5 text-xs uppercase tracking-[0.3em] text-foreground/70 md:text-sm">
                {project.subtitle}
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-foreground/30 px-3 py-1 text-[10px] uppercase tracking-widest text-foreground/80 md:text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[300px] justify-self-center sm:max-w-[340px] lg:justify-self-end lg:max-w-[380px] xl:max-w-[440px]">
              <img
                src={project.coverImage}
                alt={`${project.title} — identidade visual`}
                className="aspect-[3/4] w-full object-cover shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]"
              />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-foreground/10" />
            </div>
          </div>
        </section>
      ) : (
        /* Photo hero - Full Screen */
        <section className="relative h-screen overflow-hidden">
          <img
            src={project.coverImage}
            alt={project.title}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-background/50" />

          {/* Centered Title */}
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center">
            <h1 className="animate-fade-in font-display text-5xl font-bold tracking-tight text-foreground md:text-7xl lg:text-8xl xl:text-9xl">
              {project.title}
            </h1>
            <p className="mt-4 text-xs uppercase tracking-[0.3em] text-foreground/70 animate-fade-in">
              {project.subtitle}
            </p>
          </div>

          {/* Bottom Info */}
          <div className="container-wide absolute bottom-8 left-0 right-0 z-10">
            <div className="flex items-end justify-between">
              <div className="text-label">{project.period}</div>

              <div className="flex gap-3">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-foreground/30 px-3 py-1 text-[10px] uppercase tracking-widest text-foreground/80 md:text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Project Info */}
      <section className="container-wide py-16 md:py-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-20">
          {/* Details */}
          <div className="space-y-8">
            <div>
              <p className="text-label mb-2">Papel</p>
              <p>{project.role}</p>
            </div>
            <div>
              <p className="text-label mb-2">Período</p>
              <p>{project.period}</p>
            </div>
            <div>
              <p className="text-label mb-2">Frentes</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-separator px-3 py-1 text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <p className="text-xl leading-relaxed text-muted-foreground md:text-2xl">
              {project.description}
            </p>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="container-wide pb-24">
        <div className="space-y-8 md:space-y-12">
          {project.images.map((image, index) => (
            <div
              key={`${image}-${index}`}
              className="image-reveal animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img
                src={image}
                alt={`${project.title} - ${index + 1}`}
                className="w-full"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Back Link */}
      <section className="container-wide pb-24">
        <Link
          to="/projetos"
          className="hover-highlight group inline-flex items-center gap-3 text-muted-foreground"
        >
          <ArrowLeft
            size={20}
            className="transition-transform group-hover:-translate-x-1"
          />
          <span>Voltar para projetos</span>
        </Link>
      </section>
    </Layout>
  );
};

export default Project;
