import { Link } from "react-router-dom";
import { ArrowRightIcon } from "@heroicons/react/20/solid";

// Carrega todos os projetos de ../projects/uxui (uma vez, fora do componente)
const uxuiContext = require.context("../projects/uxui", false, /\.js$/);

export const allProjects = uxuiContext
  .keys()
  .map((filePath) => uxuiContext(filePath).default)
  .sort((a, b) => parseInt(b.year, 10) - parseInt(a.year, 10)); // mais novos primeiro

const slugify = (title) => title.toLowerCase().replace(/\s+/g, "-");

export function ProjectCard({ title, description, thumb, color, status }) {
  return (
    <article className="group">
      <div className="relative mb-5 overflow-hidden transition ease-in duration-300 group-hover:-translate-y-2">
        <img
          src={thumb}
          alt={title}
          className={`w-full aspect-[4/3] object-cover object-center ${color} transition ease-in duration-300 group-hover:opacity-80 group-hover:saturate-[.5]`}
        />
        {status && (
          <span className="absolute top-4 right-4 inline-flex items-center rounded-full bg-amber-400 px-4 py-2 text-slate-800">
            <svg
              className="animate-spin -ml-1 mr-2 h-5 w-5 text-slate-800"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            {status}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="font-medium text-slate-900 dark:text-white">{title}</h3>
        <p className="text-slate-500 dark:text-slate-400">{description}</p>
      </div>
    </article>
  );
}

// <Content limit={4} />  -> home (com botão "See more")
// <Content />            -> página de projects (todos)
export default function Content({ limit }) {
  const projects = limit ? allProjects.slice(0, limit) : allProjects;
  const hasMore = limit && allProjects.length > limit;

  return (
    <section className="bg-slate-50 dark:bg-slate-900/50 transition-colors duration-1000 ease-in-out py-16 md:py-24">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-10">
        <div className="pb-12 md:pb-20">
          <h1 className="text-6xl md:text-8xl font-medium tracking-tight text-slate-900 dark:text-white">
            Work
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 lg:gap-x-12 gap-y-16">
          {projects.map((project) => (
            <Link key={project.title} to={`/projects/${slugify(project.title)}`}>
              <ProjectCard {...project} />
            </Link>
          ))}
        </div>

        {hasMore && (
          <div className="mt-20 text-center">
            <Link
              to="/projects"
              className="inline-flex items-center rounded-full border border-slate-400 bg-transparent px-5 py-2.5 text-sm font-medium text-slate-900 hover:bg-white focus:outline-none focus:ring-4 focus:ring-slate-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white dark:focus:ring-slate-700"
            >
              See more
              <ArrowRightIcon className="ms-2 h-6 w-6" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
