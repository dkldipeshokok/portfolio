
import { Code2, ExternalLink, Cat } from "lucide-react";
import { portfolio } from "../data/portfolio";

const Projects = () => {
  return (
    <section id="projects" className="scroll-mt-24 bg-[#0c1424] px-6 py-24">
      <div className="mx-auto max-w-5xl">

        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
            My recent work
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white">
            Featured Projects
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {portfolio.projects.map((project) => (
            <div
              key={project.title}
              className="rounded-2xl border border-white/10 bg-[#080d19] p-7 transition hover:-translate-y-1 hover:border-cyan-400/40"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                <Code2 size={25} />
              </div>

              <h3 className="text-xl font-bold text-white">
                {project.title}
              </h3>

              <p className="mt-4 min-h-20 leading-7 text-gray-400">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-white/5 px-3 py-2 text-xs text-cyan-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300"
              >
                <Cat size={17} />
                View on GitHub
                <ExternalLink size={14} />
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
