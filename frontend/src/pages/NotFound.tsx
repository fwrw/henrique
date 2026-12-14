import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";

const NotFound = () => {
  return (
    <Layout>
      <section className="container-wide flex min-h-[60vh] flex-col items-start justify-center py-24">
        <p className="text-label">Erro 404</p>
        <h1 className="mt-4 font-display text-6xl font-bold tracking-tight md:text-8xl">
          Página não
          <br />
          encontrada.
        </h1>
        <p className="mt-6 max-w-md text-muted-foreground">
          O endereço que você tentou acessar não existe ou foi movido.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 border border-foreground px-5 py-3 text-[11px] uppercase tracking-[0.2em] transition-colors hover:bg-foreground hover:text-background"
        >
          Voltar para o início
        </Link>
      </section>
    </Layout>
  );
};

export default NotFound;
