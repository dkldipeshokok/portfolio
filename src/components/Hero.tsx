
import { Cat, Mail } from "lucide-react";
import { portfolio } from "../data/portfolio";

const Hero = () => {
  return (
    <section className="flex min-h-screen items-center justify-center px-6 pt-24 text-center">
      <div className="max-w-3xl">

        <div className="mb-9 inline-flex items-center gap-2 text-sm text-gray-400">
          <span className="h-2 w-2 rounded-full bg-cyan-400"></span>
          {portfolio.title}
        </div>

        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl md:text-7xl">
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            {portfolio.name}
          </span>
        </h1>

        <h2 className="mt-6 text-xl font-medium text-gray-300 sm:text-2xl">
          Frontend Developer & Computer Science Student
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400">
          {portfolio.description}
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">

          <a
            href={`mailto:${portfolio.email}`}
            className="flex items-center gap-2 rounded-lg bg-cyan-400 px-7 py-3 font-semibold text-black transition hover:bg-cyan-300"
          >
            <Mail size={18} />
            Get in Touch
          </a>

          <a
            href="#projects"
            className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-7 py-3 font-semibold text-white transition hover:bg-white/10"
          >
            <Cat size={18} />
            View Projects
          </a>

        </div>

        <div className="mt-10 flex justify-center gap-5">
          <a
            href={portfolio.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-xl border border-white/10 bg-white/5 p-3 text-gray-400 transition hover:text-cyan-400"
          >
            <Cat />
          </a>

          <a
            href={`mailto:${portfolio.email}`}
            aria-label="Email"
            className="rounded-xl border border-white/10 bg-white/5 p-3 text-gray-400 transition hover:text-cyan-400"
          >
            <Mail />
          </a>
        </div>

      </div>
    </section>
  );
};

export default Hero;
