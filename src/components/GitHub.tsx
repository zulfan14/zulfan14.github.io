import { useEffect, useState } from "react";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionApiResponse {
  total?: Record<string, number>;
  contributions?: ContributionDay[];
}

const FALLBACK_LEVELS: Array<0 | 1 | 2 | 3> = [
  0, 1, 2, 1, 3, 2, 1, 0, 1, 2, 3, 2,
  1, 2, 3, 2, 1, 0, 2, 3, 2, 1, 2, 3,
  0, 1, 1, 2, 3, 2, 1, 2, 3, 1, 0, 2,
  2, 3, 2, 1, 2, 3, 2, 1, 0, 2, 3, 2,
];

const FALLBACK_DAYS: ContributionDay[] = FALLBACK_LEVELS.map((level, idx) => ({
  date: `day-${idx}`,
  count: level,
  level,
}));

const LEVEL_COLORS: Record<number, string> = {
  0: "var(--heat-0)",
  1: "var(--heat-1)",
  2: "var(--heat-2)",
  3: "var(--heat-3)",
  4: "var(--heat-4)",
};

export default function GitHub() {
  const [days, setDays] = useState<ContributionDay[]>(FALLBACK_DAYS);
  const [totalLastYear, setTotalLastYear] = useState<number | null>(null);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadContributions() {
      try {
        const res = await fetch(
          "https://github-contributions-api.jogruber.de/v4/zulfan14?y=last",
          { signal: controller.signal }
        );
        if (!res.ok) return;
        const data = (await res.json()) as ContributionApiResponse;
        if (Array.isArray(data.contributions) && data.contributions.length > 0) {
          setDays(data.contributions.slice(-48));
          const yearlyTotal =
            data.total?.lastYear ??
            data.contributions.reduce((acc, item) => acc + item.count, 0);
          setTotalLastYear(yearlyTotal);
          setIsLive(true);
        }
      } catch {
        // Silently keep fallback Stitch heatmap grid when offline or aborted
      }
    }

    loadContributions();
    return () => controller.abort();
  }, []);

  return (
    <section
      id="github"
      className="flex flex-col gap-4 pt-8 border-t border-divider"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-label-md text-kicker uppercase">
          GitHub Activity
        </h2>
        <a
          href="https://github.com/zulfan14"
          target="_blank"
          rel="noreferrer"
          className="font-mono text-mono-sm text-emerald-brand hover:underline"
        >
          @zulfan14
        </a>
      </div>

      <div
        className="grid grid-cols-12 gap-1.5"
        aria-label="GitHub contribution heatmap (last 48 days)"
      >
        {days.map((day, idx) => (
          <span
            key={day.date || idx}
            style={{ backgroundColor: LEVEL_COLORS[day.level] ?? LEVEL_COLORS[0] }}
            title={
              isLive
                ? `${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`
                : "GitHub activity"
            }
            className="w-full aspect-square rounded-sm transition-transform duration-150 hover:scale-110"
          />
        ))}
      </div>

      <span className="font-mono text-mono-sm text-ink-muted">
        {isLive && totalLastYear !== null
          ? `${totalLastYear.toLocaleString()} contributions in the last year`
          : "Consistent open-source & backend commits"}
      </span>
    </section>
  );
}
