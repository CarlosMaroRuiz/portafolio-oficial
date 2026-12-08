import Footer from "./common/components/Footer";
import Marquee from "./common/components/Marquee";
import Navbar from "./common/components/Navbar";
import { useScrollReveal } from "./common/hooks/useScrollReveal";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Education from "./pages/Education";
import Experience from "./pages/Experience";
import Hero from "./pages/Hero";
import Projects from "./pages/Projects";
import Stack from "./pages/Stack";

function App() {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-bg text-ink">
      <Navbar />

      <main id="contenido-principal">
        <div className="flex min-h-[calc(100dvh-var(--header-height))] flex-col justify-between">
          <Hero />
          <Marquee />
        </div>
        <Projects />
        <About />
        <Experience />
        <Stack />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
