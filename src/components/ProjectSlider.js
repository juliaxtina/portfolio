import { Link } from "react-router-dom";
import { ArrowRightIcon } from "@heroicons/react/20/solid";
import { allProjects } from "./Content";

const slugify = (title) => title.toLowerCase().replace(/\s+/g, "-");

// Quantos projetos aparecem empilhados no celular
const MOBILE_LIMIT = 4;

function SliderCard({ title, description, thumb, color, status }) {
  return (
    <article>
      {/* O card cresce com scale (sem mexer no layout), a partir da base */}
      <div className="relative mb-5 origin-bottom transition-transform duration-500 ease-out group-hover:scale-[1.05]">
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

export default function ProjectSlider() {
  if (allProjects.length === 0) return null;

  // Repete a lista até a metade da fita ser mais larga que a tela,
  // e duplica a fita para o loop não ter emenda.
  const repeat = Math.max(1, Math.ceil(4 / allProjects.length));
  const half = Array.from({ length: repeat }, () => allProjects).flat();
  const items = [...half, ...half];
  const duration = half.length * 8; // segundos para um ciclo completo

  return (
    <section
      className="flex flex-col justify-between gap-10 py-8 lg:h-full lg:gap-0"
      style={{ "--card-h": "clamp(160px, min(38vh, 62vw), 420px)" }}
    >
      <style>{`
        @keyframes project-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .project-marquee__track {
          width: max-content;
          animation: project-marquee var(--marquee-duration) linear infinite;
        }
        .project-marquee:hover .project-marquee__track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .project-marquee__track { animation: none; }
          .project-marquee { overflow-x: auto !important; }
        }
      `}</style>

      <div className="mx-auto flex w-full max-w-screen-2xl items-end justify-between px-6 md:px-10">
    <h1 className="text-7xl font-medium leading-none tracking-tight text-slate-900 dark:text-white lg:text-[clamp(4.5rem,15vh,9rem)]">
          Work
        </h1>
        {/* <Link
          to="/projects"
          className="mb-2 hidden items-center rounded-full border border-slate-400 bg-transparent px-5 py-2.5 text-sm font-medium text-slate-900 hover:bg-white focus:outline-none focus:ring-4 focus:ring-slate-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white dark:focus:ring-slate-700 lg:inline-flex"
        >
          See more
          <ArrowRightIcon className="ms-2 h-5 w-5" aria-hidden="true" />
        </Link> */}
      </div>

      {/* Celular/tablet: projetos empilhados, um embaixo do outro */}
      <ul className="flex flex-col gap-10 px-6 md:px-10 lg:hidden">
        {allProjects.slice(0, MOBILE_LIMIT).map((project) => (
          <li key={project.title}>
            <Link to={`/projects/${slugify(project.title)}`} className="block">
              <SliderCard {...project} />
            </Link>
          </li>
        ))}
      </ul>

      {allProjects.length > MOBILE_LIMIT && (
        <div className="text-center lg:hidden">
          <Link
            to="/projects"
            className="inline-flex items-center rounded-full border border-slate-400 bg-transparent px-5 py-2.5 text-sm font-medium text-slate-900 hover:bg-white focus:outline-none focus:ring-4 focus:ring-slate-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white dark:focus:ring-slate-700"
          >
            See more
            <ArrowRightIcon className="ms-2 h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      )}

      {/* o padding no topo dá espaço para o card crescer sem ser cortado pelo overflow */}
      <div
        className="project-marquee hidden overflow-hidden lg:block"
        style={{ paddingTop: "calc(var(--card-h) * 0.14)" }}
      >
        <ul
          className="project-marquee__track flex"
          style={{ "--marquee-duration": `${duration}s` }}
        >
          {items.map((project, i) => {
            const isClone = i >= half.length;
            return (
              <li
                key={`${project.title}-${i}`}
                className="group relative hover:z-10 shrink-0 pr-8"
                style={{ width: "calc(var(--card-h) * 4 / 3 + 2rem)" }}
                aria-hidden={isClone || undefined}
              >
                <Link
                  to={`/projects/${slugify(project.title)}`}
                  tabIndex={isClone ? -1 : undefined}
                  className="block"
                >
                  <SliderCard {...project} />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

    </section>
  );
}
