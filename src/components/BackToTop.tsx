import { useState, useEffect } from "react";
import { MdArrowUpward } from "react-icons/md";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 400);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleClick() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Back to top"
      className={`fixed bottom-6 right-6 w-11 h-11 rounded-full bg-emerald-cta hover:bg-emerald-cta-hover text-cta-ink flex items-center justify-center text-xl z-40 shadow-lg transition-all duration-300 cursor-pointer ${
        visible
          ? "opacity-100 visible translate-y-0"
          : "opacity-0 invisible translate-y-2.5 pointer-events-none"
      }`}
    >
      <MdArrowUpward aria-hidden="true" />
    </button>
  );
}
