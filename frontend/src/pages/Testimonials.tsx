import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { testimonials } from "@/data/testimonials";

const Testimonials = () => (
  <Layout showEchelonFooter>
    <section className="container-wide pb-16 pt-16 md:pb-24 md:pt-24">
      <header className="max-w-3xl">
        <p className="text-label">Depoimentos</p>
        <h1 className="mt-4 font-display text-5xl font-bold tracking-tight md:text-7xl">
          Ideias que ficam.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
          Um espaço para compartilhar o impacto de conversas, encontros e
          aprendizados.
        </p>
        <p className="mt-5 border-l border-accent pl-4 text-sm leading-relaxed text-muted-foreground">
          Conteúdo demonstrativo: todos os relatos e nomes abaixo são fictícios.
        </p>
      </header>

      <div className="mt-12 grid grid-cols-1 gap-5 md:mt-16 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
        {testimonials.map((testimonial) => (
          <figure
            key={testimonial.name}
            className="flex h-full flex-col border border-separator p-6 transition-colors hover:border-foreground/40 md:p-8"
          >
            <span
              aria-hidden="true"
              className="font-display text-5xl leading-none text-accent"
            >
              “
            </span>
            <blockquote className="mt-4 flex-1 text-base leading-relaxed text-foreground/80 md:text-lg">
              {testimonial.quote}
            </blockquote>
            <figcaption className="mt-8 border-t border-separator pt-4">
              <p className="text-sm font-medium text-foreground">
                {testimonial.name}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {testimonial.role}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-14 flex flex-col items-start gap-5 border-t border-separator pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
          Quer conversar sobre uma palestra, mentoria ou parceria?
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center border border-foreground/25 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-foreground transition-colors duration-300 hover:border-foreground"
          >
            Voltar ao início
          </Link>
          <Link
            to="/contato"
            className="inline-flex items-center justify-center border border-foreground bg-foreground px-5 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-background transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-accent-foreground"
          >
            Entrar em contato
          </Link>
        </div>
      </div>
    </section>
  </Layout>
);

export default Testimonials;
