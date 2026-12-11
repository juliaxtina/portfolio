import React, { useEffect } from "react";
import { useState } from "react";
import { Dialog } from "@headlessui/react";
import { useParams } from "react-router-dom";
import { trackGAEvent } from "./google-analytics";
import {
  Bars3Icon,
  XMarkIcon,
  SunIcon,
  MoonIcon,
} from "@heroicons/react/24/outline";

// Nome ao lado do logo
const NAME = "Júlia Pantaleão, Product Designer";
const EMAIL = "juliacristinap.santos@gmail.com";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}
function handleSubmit(category, action, label) {
  trackGAEvent(category, action, label);
}

const Menu = ({ className }) => {
  const [theme, setTheme] = useState(
    localStorage.getItem("color-theme") || "light"
  );

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
      document.documentElement.style.setProperty('--color-scheme-background', 'dark');     
    } else {
      setTheme("light");
      localStorage.setItem("color-theme", "light");
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
      document.documentElement.style.setProperty('--color-scheme-background', 'light');
    }
  }, []);

  const handleThemeClick = () => {
    try {
      if (theme === "dark") {
        document.documentElement.classList.add("light");
        document.documentElement.classList.remove("dark");
        localStorage.setItem("color-theme", "light");
        setTheme("light");
        document.documentElement.style.setProperty('--color-scheme-background', 'light');
      } else {
        document.documentElement.classList.add("dark");
        document.documentElement.classList.remove("light");
        localStorage.setItem("color-theme", "dark");
        setTheme("dark");
        document.documentElement.style.setProperty('--color-scheme-background', 'dark');
      }
    } catch (error) {
      console.error("Error setting theme in local storage:", error);
    }
  };

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { projectName } = useParams();

  const navLinkClass = `text-sm font-normal leading-6 transition-colors hover:text-slate-500 dark:hover:text-slate-300 ${
    projectName ? "text-white" : "text-slate-900 dark:text-white"
  }`;
  const mutedLinkClass = `text-sm font-normal leading-6 transition-colors ${
    projectName
      ? "text-white/70 hover:text-white"
      : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
  }`;
  return (
    <header className={`${className}`}>
      <nav
        className="relative mx-auto flex max-w-screen-2xl items-center justify-between px-6 py-4 md:px-10"
        aria-label="Global"
      >
        {/* Esquerda: logo + nome */}
        <a href="/" className="flex items-center gap-3">
          <img
            className={`h-10 w-auto transition-all duration-1000 ease-in-out ${
              projectName ? "" : "dark:brightness-110"
            }`}
            src="/img/photos/flaticonlogo.png"
            alt=""
            onClick={() => handleSubmit("Menu", "menu-logo", "button-home")}
          />
          <span
            className={`text-sm font-medium whitespace-nowrap ${
              projectName ? "text-white" : "text-slate-900 dark:text-white"
            }`}
          >
            {NAME}
          </span>
        </a>

        {/* Direita: botão do menu (mobile) */}
        <div className="ml-auto flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 "
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon className="h-5 w-5 " aria-hidden="true" />
          </button>
        </div>

        {/* Centro: links principais (desktop) */}
        <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-x-8 whitespace-nowrap lg:flex">
          <a href="/" className={navLinkClass}>
            Projects
          </a>
          <a href="/about" className={navLinkClass}>
            About me
          </a>
          <a href="/contact" className={navLinkClass}>
            Contact
          </a>
        </div>

        {/* Direita: e-mail, LinkedIn e tema (desktop) */}
        <div className="hidden items-center justify-end gap-x-5 whitespace-nowrap lg:flex">
          <a
          href={`mailto:${EMAIL}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`hidden xl:inline ${mutedLinkClass}`}
        >
          {EMAIL}
</a>
          <a
            href="https://linkedin.com/in/juliacristina" target="_blank"
            className={navLinkClass}
            onClick={() => handleSubmit("Menu", "social-linkedin", "social-icon")}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              strokeWidth="1.35"
              stroke="currentColor"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z" />
              <path d="M8 11l0 5" />
              <path d="M8 8l0 .01" />
              <path d="M12 16l0 -5" />
              <path d="M16 16v-3a2 2 0 0 0 -4 0" />
            </svg>
            <span className="sr-only">LinkedIn</span>
          </a>
          <SunIcon
            className="h-5 w-5 cursor-pointer hidden dark:block dark:text-white"
            aria-hidden="true"
            id="light"
            onClick={handleThemeClick}
          />
          <MoonIcon
            className="h-5 w-5 cursor-pointer dark:hidden block"
            aria-hidden="true"
            id="dark"
            onClick={handleThemeClick}
          />
        </div>
      </nav>
      <Dialog
        as="div"
        className="lg:hidden"
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
      >
        <div className="fixed inset-0 z-10" />
        <Dialog.Panel className="fixed inset-y-0 right-0 z-10 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10 dark:bg-slate-800 text-base">
          <div className="flex items-center justify-between ">
            {mobileMenuOpen ? (
              <div>
                <SunIcon
                  className="h-6 w-6 text-gray-400 cursor-pointer hidden dark:block"
                  aria-hidden="true"
                  id="lightmobile"
                  onClick={handleThemeClick}
                />
                <MoonIcon
                  className="h-6 w-6 cursor-pointer dark:hidden block"
                  aria-hidden="true"
                  id="darkmobile"
                  onClick={handleThemeClick}
                />
              </div>
            ) : null}

            <a href="/" className="-m-1.5 p-1.5">
              <span className="sr-only">Júlia Pantaleão</span>
              <img
                className="h-8 w-auto"
                src="/img/photos/flaticonlogo.png"
                alt=""
              />
            </a>
            <button
              type="button"
              className="-m-2.5 rounded-md p-2.5 text-gray-700 dark:text-gray-400"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon className="h-6 w-6 " aria-hidden="true" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-500/10">
              <div className="space-y-2 py-6">
                <a
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 dark:text-gray-400 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors duration-1000 ease-in-out"
                >
                  Projects
                </a>
                <a
                  href="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 dark:text-gray-400 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors duration-1000 ease-in-out"
                >
                  About me
                </a>
              </div>
              <div className="py-6">
                <a
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-gray-900 dark:text-gray-400 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors duration-1000 ease-in-out"
                >
                  Contact
                </a>
              </div>
            </div>
          </div>
        </Dialog.Panel>
      </Dialog>
    </header>
  );
};

export default Menu;
