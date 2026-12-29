const chartSegments = [
  {
    key: "published",
    label: "Published",
    color: "#C66A35",
  },
  {
    key: "draft",
    label: "Draft",
    color: "#8C5A42",
  },
  {
    key: "archived",
    label: "Archived",
    color: "#D9C8AD",
  },
];

const radius = 65;
const circumference = 2 * Math.PI * radius;

export default function ContentDistributionChart({ distribution = null }) {
  const hasDistribution =
    distribution !== null &&
    typeof distribution === "object" &&
    !Array.isArray(distribution);

  const values = chartSegments.map((segment) => ({
    ...segment,
    value: Math.max(0, Number(distribution?.[segment.key]) || 0),
  }));

  const total = values.reduce((sum, segment) => sum + segment.value, 0);

  const chartData = values.map((segment, index) => {
    const length = total > 0 ? (segment.value / total) * circumference : 0;

    const offset = values
      .slice(0, index)
      .reduce(
        (sum, previous) =>
          sum + (total > 0 ? (previous.value / total) * circumference : 0),
        0,
      );

    return {
      ...segment,
      length,
      offset,
      percentage: total > 0 ? Math.round((segment.value / total) * 100) : 0,
    };
  });

  return (
    <section className="flex h-full min-h-[300px] flex-col rounded-xl border border-[#382820]/10 bg-[#EEE4D5] p-6 sm:p-8">
      {/* HEADER */}

      <div>
        <h2 className="text-base font-semibold text-[#382820]">
          Content Distribution
        </h2>

        <p className="mt-1 text-sm text-[#382820]/55">
          Overview of your project publication status.
        </p>
      </div>

      {/* CHART CONTENT */}

      <div className="mt-6 grid flex-1 grid-cols-1 items-center gap-6 sm:grid-cols-2">
        {/* DONUT CHART */}

        <div className="flex justify-center">
          <div className="relative h-40 w-40 sm:h-44 sm:w-44">
            <svg
              viewBox="0 0 160 160"
              className="h-full w-full -rotate-90"
              role="img"
              aria-label={
                total > 0
                  ? `Distribution of ${total} projects`
                  : "No project distribution data available"
              }
            >
              <circle
                cx="80"
                cy="80"
                r={radius}
                fill="none"
                stroke="#D9C8AD"
                strokeWidth="15"
              />

              {total > 0 &&
                chartData.map((segment) =>
                  segment.value > 0 ? (
                    <circle
                      key={segment.key}
                      cx="80"
                      cy="80"
                      r={radius}
                      fill="none"
                      stroke={segment.color}
                      strokeWidth="15"
                      strokeDasharray={`${segment.length} ${
                        circumference - segment.length
                      }`}
                      strokeDashoffset={-segment.offset}
                    />
                  ) : null,
                )}
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-semibold text-[#382820]">
                {total > 0 ? total : "—"}
              </span>

              <span className="mt-1 text-xs text-[#382820]/55">
                Total Projects
              </span>
            </div>
          </div>
        </div>

        {/* LEGEND */}

        <div className="space-y-5">
          {chartData.map((segment) => (
            <div
              key={segment.key}
              className="flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <span
                  className="h-3 w-3 shrink-0 rounded-sm"
                  style={{ backgroundColor: segment.color }}
                />

                <span className="text-sm text-[#382820]/75">
                  {segment.label}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-[#382820]">
                  {hasDistribution ? segment.value : "—"}
                </span>

                <span className="w-10 text-right text-xs text-[#382820]/50">
                  {hasDistribution ? `${segment.percentage}%` : "—"}
                </span>
              </div>
            </div>
          ))}

          {total === 0 && (
            <p className="border-t border-[#382820]/10 pt-4 text-xs leading-relaxed text-[#382820]/50">
              {hasDistribution
                ? "No projects available yet."
                : "Project statistics will appear here once backend data is connected."}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
