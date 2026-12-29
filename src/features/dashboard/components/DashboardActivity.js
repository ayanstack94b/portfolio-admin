import {
  FiPlusCircle,
  FiEdit3,
  FiGlobe,
  FiActivity,
  FiFolder,
  FiFileText,
} from "react-icons/fi";

const activityConfig = {
  created: {
    label: "Created",
    icon: FiPlusCircle,
    color: "bg-[#C66A35]/10 text-[#C66A35]",
  },
  updated: {
    label: "Updated",
    icon: FiEdit3,
    color: "bg-[#8C5A42]/10 text-[#8C5A42]",
  },
  published: {
    label: "Published",
    icon: FiGlobe,
    color: "bg-green-900/10 text-green-800",
  },
};

function formatDate(date) {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function DashboardActivity({ activities = [] }) {
  return (
    <section className="mb-8">
      {/* SECTION HEADER */}

      <div className="mb-4">
        <h2 className="text-base font-semibold text-[#382820]">
          Recent Activity
        </h2>

        <p className="mt-1 text-sm text-[#382820]/55">
          A record of recent changes across your portfolio.
        </p>
      </div>

      {/* ACTIVITY CONTAINER */}

      <div className="rounded-xl border border-[#382820]/10 bg-[#EEE4D5] p-5 sm:p-6">
        {activities.length > 0 ? (
          <div className="relative">
            <div className="absolute bottom-5 left-[17px] top-5 w-px bg-[#D9C8AD]" />

            <div className="space-y-6">
              {activities.map((activity) => {
                const config = activityConfig[activity.action] || {
                  label: "Activity",
                  icon: FiActivity,
                  color: "bg-[#D9C8AD] text-[#8C5A42]",
                };

                const Icon = config.icon;

                const ContentIcon =
                  activity.entityType === "case-study" ? FiFileText : FiFolder;

                return (
                  <div key={activity._id} className="relative flex gap-4">
                    <div
                      className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${config.color}`}
                    >
                      <Icon size={16} />
                    </div>

                    <div className="min-w-0 flex-1 pb-1">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#382820]">
                            {config.label}{" "}
                            {activity.entityType === "case-study"
                              ? "case study"
                              : "project"}
                          </p>

                          <div className="mt-1 flex items-center gap-2">
                            <ContentIcon
                              size={13}
                              className="shrink-0 text-[#8C5A42]"
                            />

                            <p className="truncate text-xs text-[#382820]/60">
                              {activity.title || "Untitled content"}
                            </p>
                          </div>
                        </div>

                        <span className="whitespace-nowrap text-xs text-[#382820]/45">
                          {formatDate(activity.createdAt)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#D9C8AD] text-[#8C5A42]">
              <FiActivity size={22} />
            </div>

            <h3 className="text-sm font-semibold text-[#382820]">
              No recent activity
            </h3>

            <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#382820]/55">
              Administrative activities will appear here when supported by the
              backend.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
