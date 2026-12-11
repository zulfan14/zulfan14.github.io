import { useState } from "react";
import { experiences, education } from "../data/experience";

type TabKey = "career" | "education";

export default function Experience() {
  const [activeTab, setActiveTab] = useState<TabKey>("career");

  return (
    <section
      id="experience"
      className="flex flex-col gap-8 pt-8 border-t border-divider"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-display text-label-md text-kicker uppercase">
          Career &amp; Education
        </h2>
        <div
          className="inline-flex bg-pill p-1 rounded-full"
          role="tablist"
          aria-label="Career or Education view"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "career"}
            onClick={() => setActiveTab("career")}
            className={`px-4 py-1 rounded-full font-body text-body-sm font-semibold transition-colors cursor-pointer ${
              activeTab === "career"
                ? "bg-emerald-cta text-cta-ink"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            Experience
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "education"}
            onClick={() => setActiveTab("education")}
            className={`px-4 py-1 rounded-full font-body text-body-sm font-semibold transition-colors cursor-pointer ${
              activeTab === "education"
                ? "bg-emerald-cta text-cta-ink"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            Education
          </button>
        </div>
      </div>

      {activeTab === "career" ? (
        <div role="tabpanel" className="flex flex-col gap-6">
          {experiences.map((exp, index) => (
            <div
              key={`${exp.company}-${exp.date}`}
              className={`flex flex-col gap-1 ${
                index > 0 ? "pt-5 border-t border-divider-subtle" : ""
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-4">
                <h3 className="font-display text-title-md text-ink">
                  {exp.role} · {exp.company}
                </h3>
                <span
                  className={`font-mono text-mono-sm tabular-nums shrink-0 ${
                    exp.current ? "text-emerald-brand" : "text-ink-muted"
                  }`}
                >
                  {exp.date}
                </span>
              </div>
              <p className="font-body text-body-sm text-ink-muted text-pretty">
                {exp.summary}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div role="tabpanel" className="flex flex-col gap-6">
          {education.map((edu) => (
            <div key={edu.school} className="flex flex-col gap-2">
              <span className="font-mono text-mono-sm text-emerald-brand tabular-nums">
                {edu.date} · GPA {edu.gpa}
              </span>
              <h3 className="font-display text-title-lg text-ink">
                {edu.degree}
              </h3>
              <span className="font-body text-body-md font-semibold text-ink-muted">
                {edu.school}
              </span>
              <p className="font-body text-body-sm text-ink-muted pt-1 text-pretty">
                {edu.description}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
