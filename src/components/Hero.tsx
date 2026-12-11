import { MdOutlineMail, MdArrowDownward } from "react-icons/md";
import Navbar from "./Navbar";

export default function Hero() {
  function scrollTo(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div className="relative bg-gradient-to-b from-sky-top to-sky-mid overflow-hidden">
      <Navbar />

      <section id="hero" className="relative max-w-5xl mx-auto px-5 md:px-6">
        {/* Desktop Layout (lg+) */}
        <div className="hidden lg:grid grid-cols-12 gap-8 items-center pt-8 pb-32">
          <div className="relative z-30 col-span-7 flex flex-col gap-5">
            <span className="font-mono text-mono-sm text-emerald-brand">
              Backend Developer &amp; Operations Manager · Banda Aceh
            </span>
            <h1 className="font-display text-display-lg text-ink text-balance">
              I&apos;m Muhammad Zulfan, a Backend Developer building reliable web systems.
            </h1>
            <p className="font-body text-body-lg text-ink-muted max-w-2xl text-pretty">
              Crafting scalable APIs, relational databases, and smooth web applications with PHP, Laravel, Express.js, and MySQL.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("contact");
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-cta text-cta-ink font-body text-body-sm font-semibold hover:bg-emerald-cta-hover transition-colors"
              >
                <MdOutlineMail className="text-[18px]" aria-hidden="true" />
                <span>Discuss a Project</span>
              </a>
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("work");
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-pill text-ink font-body text-body-sm font-semibold hover:bg-pill-hover transition-colors"
              >
                <span>Browse Portfolio</span>
                <MdArrowDownward className="text-[18px]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Zulfan's Photo Centered Cleanly Inside the Wide Sweeping Rainbow Arch */}
          <div className="col-span-5 relative flex items-end justify-center min-h-[300px]">
            <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 z-10 w-[600px] xl:w-[680px] aspect-[680/360] pointer-events-none">
              <svg
                viewBox="0 0 680 360"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                <path
                  d="M 14 356 A 326 326 0 0 1 666 356"
                  fill="none"
                  stroke="#C084FC"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeDasharray="28 12"
                />
                <path
                  d="M 36 356 A 304 304 0 0 1 644 356"
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeDasharray="28 12"
                />
                <path
                  d="M 58 356 A 282 282 0 0 1 622 356"
                  fill="none"
                  stroke="#A3E635"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeDasharray="28 12"
                />
                <path
                  d="M 80 356 A 260 260 0 0 1 600 356"
                  fill="none"
                  stroke="#FACC15"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeDasharray="28 12"
                />
                <path
                  d="M 102 356 A 238 238 0 0 1 578 356"
                  fill="none"
                  stroke="#FF2E7E"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeDasharray="28 12"
                />
              </svg>
            </div>

            <div className="absolute left-1/2 -translate-x-1/2 -bottom-[56px] xl:-bottom-[49px] z-30 w-28 h-28 xl:w-32 xl:h-32 rounded-full overflow-hidden ring-4 ring-canvas bg-surface shadow-lg">
              <img
                src="/img/profile.jpeg"
                alt="Muhammad Zulfan"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Layout (<lg) */}
        <div className="lg:hidden relative z-20 pt-4 pb-24 flex flex-col gap-4 max-w-2xl mx-auto">
          <div className="relative flex items-end justify-center py-2">
            <div className="relative w-[340px] sm:w-[400px] max-w-full aspect-[360/205]">
              <svg
                viewBox="0 0 360 205"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                <path
                  d="M 6 195 A 174 174 0 0 1 354 195"
                  fill="none"
                  stroke="#C084FC"
                  strokeWidth="7.5"
                  strokeLinecap="round"
                  strokeDasharray="16 9"
                />
                <path
                  d="M 20 195 A 160 160 0 0 1 340 195"
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="7.5"
                  strokeLinecap="round"
                  strokeDasharray="16 9"
                />
                <path
                  d="M 34 195 A 146 146 0 0 1 326 195"
                  fill="none"
                  stroke="#A3E635"
                  strokeWidth="7.5"
                  strokeLinecap="round"
                  strokeDasharray="16 9"
                />
                <path
                  d="M 48 195 A 132 132 0 0 1 312 195"
                  fill="none"
                  stroke="#FACC15"
                  strokeWidth="7.5"
                  strokeLinecap="round"
                  strokeDasharray="16 9"
                />
                <path
                  d="M 62 195 A 118 118 0 0 1 298 195"
                  fill="none"
                  stroke="#FF2E7E"
                  strokeWidth="7.5"
                  strokeLinecap="round"
                  strokeDasharray="16 9"
                />
              </svg>
              <div className="absolute left-1/2 -translate-x-1/2 bottom-[10%] w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden ring-4 ring-sky-top bg-surface shadow-md">
                <img
                  src="/img/profile.jpeg"
                  alt="Muhammad Zulfan"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <span className="font-mono text-[12px] leading-[18px] font-medium text-emerald-brand">
            Backend Developer &amp; Operations Manager · Banda Aceh
          </span>

          <h1 className="font-display text-display-mobile sm:text-[34px] sm:leading-[42px] text-ink text-balance">
            Building dependable backend systems and web apps.
          </h1>
          <p className="font-body text-body-md text-ink-muted text-pretty">
            Specialized in PHP, Laravel, Express.js, MySQL, and REST APIs for teams and freelance clients.
          </p>
          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("contact");
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-emerald-cta text-cta-ink font-body text-body-sm font-semibold hover:bg-emerald-cta-hover transition-colors"
            >
              <MdOutlineMail className="text-[18px]" aria-hidden="true" />
              <span>Discuss a Project</span>
            </a>
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("work");
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-pill text-ink font-body text-body-sm font-semibold hover:bg-pill-hover transition-colors"
            >
              <span>Browse Portfolio</span>
              <MdArrowDownward className="text-[18px] hidden sm:inline" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Desktop Back Rolling Hills + Foreground Wave */}
      <div className="hidden lg:block absolute inset-x-0 bottom-0 z-0 pointer-events-none leading-none">
        <svg viewBox="0 0 1440 240" className="w-full h-56 block" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M0,115 C180,55 340,165 540,110 C720,60 880,145 1090,90 C1260,50 1370,105 1440,80 L1440,240 L0,240 Z"
            fill="var(--hill-back)"
          />
          <path
            d="M0,150 C240,85 430,175 680,115 C910,60 1140,165 1440,110 L1440,240 L0,240 Z"
            fill="var(--hill-mid)"
          />
        </svg>
      </div>

      <div className="hidden lg:block absolute inset-x-0 bottom-0 z-20 pointer-events-none leading-none">
        <svg viewBox="0 0 1440 160" className="w-full h-36 block" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M0,88 C280,28 620,38 860,96 C1030,136 1160,118 1280,76 C1355,50 1405,42 1440,46 L1440,160 L0,160 Z"
            fill="var(--canvas)"
          />
        </svg>
      </div>

      {/* Mobile Layered Hills + Smooth Wave */}
      <div className="lg:hidden absolute inset-x-0 bottom-0 z-10 pointer-events-none leading-none">
        <svg viewBox="0 0 390 80" className="w-full h-20 block" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M0,36 C90,12 180,54 270,28 C330,10 365,30 390,22 L390,80 L0,80 Z"
            fill="var(--hill-back)"
          />
          <path
            d="M0,48 C110,16 230,22 390,52 L390,80 L0,80 Z"
            fill="var(--canvas)"
          />
        </svg>
      </div>
    </div>
  );
}
