import Menu from "../components/Menu";
import ProjectSlider from "../components/ProjectSlider";
import Footer from "../components/Footer";

export default function Home() {
  return (
    // No desktop (lg+) a página ocupa exatamente a altura da tela, sem rolagem.
    // No celular/tablet ela continua rolando normalmente.
    <div className="flex min-h-screen flex-col bg-white dark:bg-slate-800 *:transition-colors duration-1000 ease-in-out lg:h-[100dvh] lg:min-h-0 lg:overflow-hidden">
      <Menu className="shrink-0" />
      <main className="lg:min-h-0 lg:flex-1">
        <ProjectSlider />
      </main>
      <div className="shrink-0">
        <Footer />
      </div>
    </div>
  );
}
