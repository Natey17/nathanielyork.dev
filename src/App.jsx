import { useEffect } from "react";
import { Nav } from "./components/Nav/Nav";
import { Hero } from "./components/Hero/Hero";
import { Experience } from "./components/Experience/Experience";
import { Projects } from "./components/Projects/Projects";
import { About } from "./components/About/About";
import { Footer } from "./components/Footer/Footer";

export default function App() {
  // React renders after the browser tries to jump to #hash, so jump again once mounted
  // (used by "Back to projects" links on the project pages).
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const go = () => document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
    requestAnimationFrame(go);
    setTimeout(go, 300);
  }, []);

  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <div className="rule">
          <div />
        </div>
        <Experience />
        <Projects />
        <div className="rule">
          <div />
        </div>
        <About />
      </main>
      <Footer />
    </>
  );
}
