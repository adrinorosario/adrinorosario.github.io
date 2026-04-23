import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionLabel } from "@/components/SectionLabel";
import { Seo } from "@/components/Seo";
import { projects } from "@/data/projects";

const Projects = () => (
  <>
    <Seo
      title="Projects — Portfolio"
      description="Selected projects in AI/ML and high-performance systems engineering."
      path="/projects"
    />
    <Navbar />
    <main className="pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <p className="font-mono text-xs text-ink-muted tracking-widest mb-6">
          ALL · WORK
        </p>
        <h1 className="font-display text-5xl md:text-7xl font-extrabold leading-[1.05] text-ink mb-4">
          Projects.
        </h1>
        <p className="text-lg text-ink-secondary max-w-2xl mb-16">
          Case studies in AI infrastructure and high-performance systems. Each
          one started as a constraint and ended as a deployed thing.
        </p>
        <SectionLabel>Index</SectionLabel>
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </div>
    </main>
    <Footer />
  </>
);

export default Projects;