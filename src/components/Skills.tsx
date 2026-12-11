import { stackFilters } from "../data/skills";

interface SkillsProps {
  id: string;
  activeStack: string;
  onSelectStack: (id: string) => void;
}

export default function Skills({
  id,
  activeStack,
  onSelectStack,
}: SkillsProps) {
  return (
    <section id={id} className="flex flex-col gap-4">
      <h2 className="font-display text-label-md text-kicker uppercase">
        Browse by Stack
      </h2>
      <div className="flex flex-wrap gap-2">
        {stackFilters.map((item) => {
          const isActive = activeStack === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectStack(item.id)}
              aria-pressed={isActive}
              className={`px-3.5 py-1.5 rounded-full font-body text-body-sm transition-colors cursor-pointer ${
                isActive
                  ? "bg-emerald-cta text-cta-ink font-semibold"
                  : "bg-pill text-ink font-medium hover:bg-pill-hover"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
