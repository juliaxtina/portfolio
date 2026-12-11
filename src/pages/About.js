import Menu from "../components/Menu";
import Footer from "../components/Footer";
import ImageCarousel from "../components/ImageCarousel";
import { ArrowDownTrayIcon, ArrowTopRightOnSquareIcon } from "@heroicons/react/20/solid";
import "/node_modules/flag-icons/css/flag-icons.min.css";
import { useEffect } from "react";
import { trackGAEvent } from "../components/google-analytics";

// Fotos do carrossel: para incluir mais, é só adicionar um item na lista
const galleryImages = [
  {
    src: `${process.env.PUBLIC_URL}/img/photos/julia.jpeg`,
    alt: "me",
    title: "A photo of me in Florence, Italy",
    position: "center 25%",
    size: "xl",
  },
  {
    src: `${process.env.PUBLIC_URL}/img/photos/ilustra4.png`,
    alt: "Illustration",
    title: "Digital Illustration I made",
    caption: "",
    size: "sm",
  },
  {
    src: `${process.env.PUBLIC_URL}/img/photos/desktop2.jpeg`,
    alt: "Workspace",
    title: "My workspace",
    caption: "Where I spend most of my day",
    size: "xl",
  },
  {
    src: `${process.env.PUBLIC_URL}/img/photos/ilustra3.png`,
    alt: "Illustration",
    title: "Digital Illustration",
    size: "md",
  },
  {
    src: `${process.env.PUBLIC_URL}/img/photos/books.png`,
    alt: "Books",
    title: "Graphic novels I like to read",
    size: "sm",
  },
];

const languages = [
  { flag: "fi-br", label: "Native language" },
  { flag: "fi-us", label: "Advanced", id: "us" },
  { flag: "fi-es", label: "Basic", id: "es" },
];

const sectionTitleClass =
  "mb-4 mt-8 text-2xl tracking-tight font-extrabold text-gray-900 dark:text-white";

const About = () => {
  useEffect(() => {
    document.title = "Julia Pantaleão - About me";
  }, []);

  function handleSubmit(category, action, label) {
    trackGAEvent(category, action, label);
  }

  return (
    <>
      <div className="overflow-x-hidden bg-white dark:bg-slate-800 transition-colors duration-1000 ease-in-out">
        <Menu />

        {/* Hero compacta, só com o título */}
        <header className="mx-auto max-w-screen-xl px-5 pt-8 pb-6 lg:pt-12 lg:pb-10">
          <h1 className="text-5xl font-medium leading-none tracking-tight text-slate-900 dark:text-white lg:text-7xl">
            About me
          </h1>
        </header>

        <section className="text-gray-600 text-md bg-white dark:bg-slate-900/50 py-8 lg:py-24 transition-colors duration-1000 ease-in-out">
          <div className="max-w-screen-xl px-5 mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:gap-24">
              <div className="col-span-2">
                <p className="mt-3 mb-8 sm:text-xl leading-relaxed text-base dark:text-gray-400 text-balance">
                  I'm a product designer with a background in UX/UI, focused on creating thoughtful digital experiences that balance user needs, business goals, and high-quality visual design.
                </p>

                <p className="mt-3 mb-8 sm:text-xl leading-relaxed text-base dark:text-gray-400 text-balance">
                  I enjoy exploring ideas, solving complex problems, and turning them into intuitive interfaces. My experience spans startups, agencies, and fintech, working across discovery, research, and interaction design.
                </p>


                <p className="mt-3 mb-8 sm:text-xl leading-relaxed text-base dark:text-gray-400 text-balance">
                  Outside of designing, I like to make digital illustrations, read graphic novels, watch movies, and explore new music and destinations.
                </p>
              </div>

              <div>
                {/* línguas */}
                <div className="flex gap-4 mt-6">
                  {languages.map((language) => (
                    <div key={language.flag} className="group relative h-full cursor-pointer align-middle">
                      <div className="absolute invisible bottom-7 group-hover:visible w-max bg-slate-700 text-black px-4 mb-6 -ms-2 py-1.5 text-sm rounded-md">
                        <p className="leading-2 text-gray-200 pt-2 pb-2">{language.label}</p>
                        <svg
                          className="absolute z-10 bottom-[-10px]"
                          width="16"
                          height="10"
                          viewBox="0 0 16 10"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M8 10L0 0L16 1.41326e-06L8 10Z" className="fill-slate-700" />
                        </svg>
                      </div>
                      <span
                        className={`${language.flag} rounded-md aspect-[4/3] w-8 inline-block bg-no-repeat`}
                        id={language.id}
                      ></span>
                    </div>
                  ))}
                </div>

                <p className="lg:text-lg leading-relaxed font-medium my-6 dark:text-gray-400">
                  Júlia Pantaleão
                  <br />
                  <a
                    href="mailto:juliacristinap.santos@gmail.com"
                    className="text-gray-600 underline dark:text-gray-400 hover:no-underline"
                  >
                    juliacristinap.santos@gmail.com
                  </a>
                  <br />
                  São Paulo, Brazil
                </p>

                <a
                  className="inline-flex items-center py-2.5 px-5 me-2 text-sm font-medium text-gray-900 focus:outline-none bg-transparent rounded-full border border-slate-200 hover:bg-white focus:z-10 focus:ring-4 focus:ring-slate-200 dark:focus:ring-slate-700 dark:bg-slate-800 dark:text-gray-400 dark:border-slate-600 dark:hover:text-white dark:hover:bg-slate-700"
                  href="../pdf/CV julia.pdf"
                  target="_blank"
                  onClick={() => handleSubmit("About", "cv-download", "button-cv")}
                  download
                >
                  Download my CV
                  <ArrowDownTrayIcon className="h-6 w-6 ms-2" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Work Experience ao lado de Academic */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 mt-24 dark:text-gray-400">
              <div>
                <h3 className={sectionTitleClass}>Work Experience</h3>

                <h5 className="font-bold mt-4">Product Designer</h5>
                <p>Opea Capital (Fintech)</p>

                <h5 className="font-bold mt-4">User Interface Designer</h5>
                <p>Smarthis (RPA & AI Startup)</p>

                <h5 className="font-bold mt-4">UX/UI Designer</h5>
                <p>SuperOpa</p>

                <h5 className="font-bold mt-4">Digital Designer</h5>
                <p>Degrau Publicidade</p>

                <h5 className="font-bold mt-4">Digital Designer</h5>
                <p>Brand Connect</p>

                <h5 className="font-bold mt-4">Front-End Developer</h5>
                <p>Groove Company</p>
              </div>

              <div>
                <h3 className={sectionTitleClass}>Bachelor Degree</h3>

                <h5 className="font-bold mt-4">Graphic Design</h5>
                <p>Universidade Cidade de São Paulo</p>
                <a
                  href="https://drive.google.com/file/d/1ingvqO-H30rRh2wvJZOjPqBgGcmVoVzL/view?usp=sharing"
                  className="underline inline-flex gap-1 items-center"
                  target="_blank"
                  rel="noreferrer"
                >
                  Diploma
                  <ArrowTopRightOnSquareIcon className="w-4 h-4" aria-hidden="true" />
                </a>

                <h3 className={sectionTitleClass}>Post Graduation</h3>
                <h5 className="font-bold mt-4">Digital Business Management and Artificial Intelligence</h5>
                <p>USP - Universidade de São Paulo - Esalq</p>
                <p>MBA - In progress</p>

                <h3 className={sectionTitleClass}>Professional courses</h3>

                <h5 className="font-bold mt-4">Google UX Design</h5>
                <p>
                  Coursera{" "}
                  <a
                    href="https://www.coursera.org/account/accomplishments/professional-cert/X73BFG4TU7JR"
                    className="underline inline-flex gap-1 items-center"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Credential
                    <ArrowTopRightOnSquareIcon className="w-4 h-4" aria-hidden="true" />
                  </a>
                </p>

                <h5 className="font-bold mt-4">Programming and Webdesign</h5>
                <p>Etec de Praia Grande</p>
              </div>
            </div>
          </div>

          {/* Carrossel de fotos fora do max-w-screen-xl para encostar nas bordas da tela */}
          <div className="mt-24 w-full">
            <ImageCarousel images={galleryImages} />
          </div>
        </section>
        <Footer />
      </div>
    </>
  );
};

export default About;