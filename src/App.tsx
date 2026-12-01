import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Credentials } from "./components/Credentials";
import { Experience } from "./components/Experience";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { useGlow } from "./hooks/useGlow";
import { useScrollProgress } from "./hooks/useScrollProgress";

export default function App() {
  useScrollProgress();
  useGlow();

  return (
    <>
      <div className="progress" aria-hidden="true" />
      <div className="glow" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Credentials />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
