import { useEffect, useState } from "react";
import Hero from "./components/Hero";
import Portfolio from "./components/Portfolio";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import About from "./components/About";
import GitHub from "./components/GitHub";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

export default function App() {
  const [activeStack, setActiveStack] = useState<string>("all");

  useEffect(() => {
    const rawPath = window.location.pathname.replace(/^\/|\/$/g, "");
    const targetId = rawPath === "portfolio" ? "work" : rawPath;
    if (targetId && targetId !== "hero") {
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 250);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Hero />

      {/* Open, Borderless, Smooth Editorial Canvas */}
      <main id="main" className="flex-1 bg-canvas">
        <div className="max-w-5xl mx-auto px-5 md:px-6 py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Mobile Stack Filter (matches Stitch mobile ordering above Portfolio) */}
          <div className="lg:hidden">
            <Skills
              id="skills-mobile"
              activeStack={activeStack}
              onSelectStack={setActiveStack}
            />
          </div>

          {/* Left Primary Column (8 cols) */}
          <div className="lg:col-span-8 flex flex-col gap-14 lg:gap-16">
            <Portfolio
              activeStack={activeStack}
              onResetStack={() => setActiveStack("all")}
            />
            <Experience />
          </div>

          {/* Right Sidebar Rail (4 cols) — Sticky, Open, Airy, Borderless */}
          <aside className="lg:col-span-4 lg:sticky lg:top-8 flex flex-col gap-10">
            <div className="hidden lg:block">
              <Skills
                id="skills"
                activeStack={activeStack}
                onSelectStack={setActiveStack}
              />
            </div>

            <About />
            <GitHub />
            <Contact />
          </aside>
        </div>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
