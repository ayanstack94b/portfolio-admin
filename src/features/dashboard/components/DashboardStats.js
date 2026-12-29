const stats = [
  {
    label: "Total Projects",
    value: "—",
    icon: "📁",
  },
  {
    label: "Published Projects",
    value: "—",
    icon: "🌐",
  },
  {
    label: "Case Studies",
    value: "—",
    icon: "📄",
  },
  {
    label: "New Enquiries",
    value: "—",
    icon: "✉",
  },
];

export default function DashboardStats() {
  return (
    <section className="mb-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-[#382820]/10 bg-[#EEE4D5] p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-[#382820]/65">
                {stat.label}
              </p>

              <span className="text-lg">{stat.icon}</span>
            </div>

            <h2 className="mt-5 text-3xl font-semibold text-[#382820]">
              {stat.value}
            </h2>
          </div>
        ))}
      </div>
    </section>
  );
}
