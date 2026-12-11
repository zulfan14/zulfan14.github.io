import { useState, useEffect } from "react";
import { MdMenu, MdClose, MdLightMode, MdDarkMode } from "react-icons/md";
import { useScrollspy } from "../hooks/useScrollspy";

const NAV_ITEMS = [
  { id: "work", label: "Portfolio" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
];

const SCROLLSPY_IDS = ["hero", "work", "skills", "experience", "about", "contact"];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    try {
      return localStorage.getItem("theme") === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  const activeId = useScrollspy(SCROLLSPY_IDS, 180);

  function handleNavClick(id: string) {
    setMobileOpen(false);
    const path = id === "hero" ? "/" : `/${id}`;
    if (window.location.pathname !== path) {
      window.history.pushState(null, "", path);
    }
    let el = document.getElementById(id);
    if (!el || el.offsetParent === null) {
      el = document.getElementById(`${id}-mobile`) || el;
    }
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  function toggleTheme() {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }

  return (
    <>
      <header className="relative z-30 max-w-5xl mx-auto px-5 md:px-6 h-16 md:h-20 flex items-center justify-between gap-3 md:gap-6">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("hero");
          }}
          className="font-display text-title-md md:text-title-lg text-ink tracking-tight"
        >
          MZ<span className="text-emerald-brand">.</span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`font-body text-body-sm font-semibold transition-colors ${
                  isActive
                    ? "text-emerald-brand"
                    : item.id === "work" && activeId === "hero"
                      ? "text-ink hover:text-emerald-brand"
                      : "text-ink-muted hover:text-ink"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 md:gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-pill text-ink hover:bg-pill-hover transition-colors cursor-pointer"
          >
            {theme === "dark" ? (
              <MdLightMode className="text-[18px]" aria-hidden="true" />
            ) : (
              <MdDarkMode className="text-[18px]" aria-hidden="true" />
            )}
          </button>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("contact");
            }}
            className="inline-flex items-center gap-2 px-4 py-1.5 md:px-5 md:py-2 rounded-full bg-emerald-cta text-cta-ink font-body text-body-sm font-semibold hover:bg-emerald-cta-hover transition-colors"
          >
            <span>Hire Me</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-pill text-ink hover:bg-pill-hover transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <MdClose className="text-[20px]" aria-hidden="true" />
            ) : (
              <MdMenu className="text-[20px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden relative z-30 px-5 pb-4"
        >
          <div className="p-4 rounded-2xl bg-surface flex flex-col gap-1 border border-divider">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`py-2 px-2 rounded-lg font-body text-body-sm font-semibold transition-colors ${
                  activeId === item.id
                    ? "text-emerald-brand"
                    : "text-ink hover:text-emerald-brand"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </>
  );
}
