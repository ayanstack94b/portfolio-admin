import { LuSearch, LuRefreshCw } from "react-icons/lu";

const filterOptions = [
  { value: "all", label: "All Nodes" },
  { value: "published", label: "Published" },
  { value: "draft", label: "Drafts" },
  { value: "archived", label: "Archived" },
];

export default function NodeFilters({
  search = "",
  onSearchChange,
  activeFilter = "all",
  onFilterChange,
  onRefresh,
  isLoading = false,
  resultCount = 0,
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-[#382820]/10 p-5">
      {/* Section Heading */}
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-semibold text-[#382820]">
            All Conversation Nodes
          </h2>

          <p className="mt-1 text-xs text-[#382820]/50">
            {resultCount} {resultCount === 1 ? "node" : "nodes"} found
          </p>
        </div>
      </div>

      {/* Search and Filter Controls */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Search */}
        <div className="relative w-full lg:max-w-sm">
          <LuSearch
            size={17}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#382820]/40"
          />

          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange?.(event.target.value)}
            placeholder="Search node key or category..."
            aria-label="Search conversation nodes"
            className="w-full rounded-xl border border-[#382820]/10 bg-[#FDFBF9] py-2.5 pl-10 pr-4 text-sm text-[#382820] outline-none transition placeholder:text-[#382820]/35 focus:border-[#C66A35]"
          />
        </div>

        {/* Filter and Refresh */}
        <div className="flex flex-col gap-2 sm:flex-row">
          <select
            value={activeFilter}
            onChange={(event) => onFilterChange?.(event.target.value)}
            aria-label="Filter nodes by status"
            className="rounded-xl border border-[#382820]/10 bg-white px-4 py-2.5 text-sm text-[#382820] outline-none transition focus:border-[#C66A35]"
          >
            {filterOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={onRefresh}
            disabled={isLoading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#382820]/10 px-4 py-2.5 text-sm font-medium text-[#382820]/70 transition hover:border-[#C66A35]/40 hover:bg-[#C66A35]/5 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <LuRefreshCw
              size={15}
              className={isLoading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>
      </div>
    </div>
  );
}
