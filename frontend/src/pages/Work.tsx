import { Layout } from "@/components/Layout";
import { ProjectListItem } from "@/components/ProjectListItem";
import { projects } from "@/data/projects";

const Work = () => {
  return (
    <Layout showEchelonFooter>
      <section className="container-wide pt-16 pb-10 md:pt-24 md:pb-14">
        <h1 className="text-display animate-fade-in-up">Projetos</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground animate-fade-in-up">
          Iniciativas que conectam inovação, educação e impacto social.
        </p>
      </section>

      <section className="pb-24">
        {projects.map((project) => (
          <ProjectListItem
            key={project.id}
            id={project.id}
            title={project.title}
            tags={project.tags}
            meta={project.period}
            image={project.coverImage}
          />
        ))}
      </section>
    </Layout>
  );
};

export default Work;
