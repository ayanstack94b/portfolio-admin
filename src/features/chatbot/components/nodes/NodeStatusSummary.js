import {
  LuMessageSquare,
  LuCircleCheck,
  LuGitBranch,
  LuArchive,
} from "react-icons/lu";

const summaryItems = [
  {
    key: "all",
    label: "Total Nodes",
    icon: LuMessageSquare,
  },
  {
    key: "published",
    label: "Published",
    icon: LuCircleCheck,
  },
  {
    key: "draft",
    label: "Drafts",
    icon: LuGitBranch,
  },
  {
    key: "archived",
    label: "Archived",
    icon: LuArchive,
  },
];

export default function NodeStatusSummary({
  nodes = [],
  activeFilter = "all",
  onFilterChange,
}) {
  const counts = {
    all: nodes.length,
    published: nodes.filter((node) => node.status === "published").length,
    draft: nodes.filter((node) => node.status === "draft").length,
    archived: nodes.filter((node) => node.status === "archived").length,
  };

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {summaryItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeFilter === item.key;

        return (
          <button
            key={item.key}
            type="button"
            onClick={() => onFilterChange?.(item.key)}
            aria-pressed={isActive}
            className={`rounded-2xl border bg-white p-5 text-left transition ${
              isActive
                ? "border-[#C66A35]/50 bg-[#C66A35]/[0.04]"
                : "border-[#382820]/10 hover:border-[#C66A35]/40"
            }`}
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-[#382820]/60">
                {item.label}
              </p>

              <div className="rounded-xl bg-[#C66A35]/10 p-2.5 text-[#C66A35]">
                <Icon size={19} />
              </div>
            </div>

            <p className="mt-5 text-3xl font-semibold text-[#382820] tabular-nums">
              {counts[item.key]}
            </p>
          </button>
        );
      })}
    </div>
  );
}
