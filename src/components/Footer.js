import { trackGAEvent } from "./google-analytics";

const EMAIL = "juliacristinap.santos@gmail.com";

const links = [
  { name: "Home", href: "/" },
  { name: "About me", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

const iconProps = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  strokeWidth: 1.35,
  stroke: "currentColor",
  fill: "none",
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const socials = [
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/juliacristina",
    track: true,
    paths: [
      "M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z",
      "M8 11l0 5",
      "M8 8l0 .01",
      "M12 16l0 -5",
      "M16 16v-3a2 2 0 0 0 -4 0",
    ],
  },
  {
    name: "Instagram",
    href: "https://instagram.com/juliaxtina",
    paths: [
      "M4 4m0 4a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4z",
      "M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M16.5 7.5l0 .01",
    ],
  },
  {
    name: "Dribbble",
    href: "https://dribbble.com/juliaxtina",
    paths: [
      "M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",
      "M9 3.6c5 6 7 10.5 7.5 16.2",
      "M6.4 19c3.5 -3.5 6 -6.5 14.5 -6.4",
      "M3.1 10.75c5 0 9.814 -.38 15.314 -5",
    ],
  },
  {
    name: "Behance",
    href: "https://be.net/juliaxtina",
    paths: [
      "M3 18v-12h4.5a3 3 0 0 1 0 6a3 3 0 0 1 0 6h-4.5",
      "M3 12l4.5 0",
      "M14 13h7a3.5 3.5 0 0 0 -7 0v2a3.5 3.5 0 0 0 6.64 1",
      "M16 6l3 0",
    ],
  },
];

export default function Footer() {
  function handleSubmit(category, action, label) {
    trackGAEvent(category, action, label);
  }

  const linkClass =
    "text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white";

  return (
    <footer className="bg-white dark:bg-slate-800 transition-colors duration-1000 ease-in-out">
      <div className="mx-auto flex max-w-screen-2xl flex-col gap-4 px-6 py-6 text-sm md:px-10 lg:flex-row lg:items-center lg:justify-between">
        <span className="text-gray-500 dark:text-gray-400">
          © 2026 Júlia Pantaleão™
        </span>

        

        <div className="flex gap-4">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
         
          {/* <a href={`mailto:${EMAIL}`} className={linkClass}>
            {EMAIL}
          </a> */}
        </nav>
          
        </div>
      </div>
    </footer>
  );
}
