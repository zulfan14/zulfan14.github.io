export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-sky-top border-t border-divider">
      <div className="max-w-5xl mx-auto px-5 md:px-6 py-8 md:py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <span className="font-body text-body-sm text-ink-muted order-3 md:order-1">
          © {year} Muhammad Zulfan. All Rights Reserved.
        </span>

        {/* Visitor Counter */}
        <div className="order-2 opacity-85 hover:opacity-100 transition-opacity">
          <img
            src="https://komarev.com/ghpvc/?username=zulfan14-portfolio&label=visitors&color=047857&style=flat"
            alt="Visitor Count"
            loading="lazy"
          />
        </div>

        <div className="flex items-center gap-6 order-1 md:order-3">
          <a
            href="https://github.com/zulfan14"
            target="_blank"
            rel="noreferrer"
            className="font-body text-body-sm font-semibold text-ink hover:text-emerald-brand transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/muhammad-zulfan/"
            target="_blank"
            rel="noreferrer"
            className="font-body text-body-sm font-semibold text-ink hover:text-emerald-brand transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://www.instagram.com/mhzulfan/?hl=id"
            target="_blank"
            rel="noreferrer"
            className="font-body text-body-sm font-semibold text-ink hover:text-emerald-brand transition-colors"
          >
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
