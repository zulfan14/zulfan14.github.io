import { useAge } from "../hooks/useAge";

const BIRTHDAY = new Date(1998, 10, 6); // November 6, 1998

export default function About() {
  const age = useAge(BIRTHDAY);

  return (
    <section
      id="about"
      className="flex flex-col gap-4 pt-8 border-t border-divider"
    >
      <h2 className="font-display text-label-md text-kicker uppercase">
        About Me
      </h2>
      <p className="font-body text-body-sm text-ink-muted text-pretty">
        Backend Developer &amp; Operational Manager based in Banda Aceh,
        Indonesia ({age} years old). Enthusiastic about solving real engineering
        problems cleanly.
      </p>
      <div className="flex flex-col gap-2.5 text-body-sm font-mono text-ink">
        <div className="flex items-center justify-between gap-4">
          <span className="text-ink-muted">Location</span>
          <span>Banda Aceh, ID</span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-ink-muted">Age</span>
          <span className="tabular-nums">{age} years old</span>
        </div>
        <div className="flex flex-col gap-0.5 pt-1">
          <span className="text-ink-muted">Email</span>
          <a
            href="mailto:muhammadzulfan48@gmail.com"
            className="text-emerald-brand hover:underline break-all"
          >
            muhammadzulfan48@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}
