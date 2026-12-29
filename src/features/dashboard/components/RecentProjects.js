import Link from "next/link";
import Image from "next/image";
import { FiArrowUpRight, FiFolder, FiPlus } from "react-icons/fi";
import StatusBadge from "@/components/ui/StatusBadge";

export default function RecentProjects({ projects = [] }) {
  return (
    <section className="mb-8">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-[#382820]">
            Recent Projects
          </h2>

          <p className="mt-1 text-sm text-[#382820]/55">
            Your recently created or updated projects.
          </p>
        </div>

        <Link
          href="/dashboard/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#C66A35] transition-colors hover:text-[#AD572B]"
        >
          View all projects
          <FiArrowUpRight size={16} />
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#382820]/10 bg-[#EEE4D5]">
        {projects.length > 0 ? (
          <div className="divide-y divide-[#382820]/10">
            {projects.map((project) => (
              <div
                key={project._id}
                className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5"
              >
                <div className="relative h-16 w-full overflow-hidden rounded-lg bg-[#D9C8AD] sm:h-14 sm:w-20 sm:shrink-0">
                  {project.thumbnail ? (
                    <Image
                      src={project.thumbnail}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 80px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <FiFolder size={22} className="text-[#8C5A42]/60" />
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-semibold text-[#382820]">
                    {project.title}
                  </h3>

                  <p className="mt-1 text-xs text-[#382820]/55">
                    {project.category || "Uncategorized"}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                  <StatusBadge status={project.status} />

                  <span className="text-xs text-[#382820]/50">
                    {project.updatedAt
                      ? new Date(project.updatedAt).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          },
                        )
                      : "Date unavailable"}
                  </span>

                  <Link
                    href={`/dashboard/projects/${project._id}/edit`}
                    aria-label={`Edit ${project.title}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#382820]/10 text-[#8C5A42] transition-colors hover:border-[#C66A35]/40 hover:bg-[#C66A35]/10 hover:text-[#C66A35]"
                  >
                    <FiArrowUpRight size={17} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center px-5 py-12 text-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#D9C8AD] text-[#8C5A42]">
              <FiFolder size={22} />
            </div>

            <h3 className="text-sm font-semibold text-[#382820]">
              No projects yet
            </h3>

            <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#382820]/55">
              Your recently created projects will appear here. Start by adding
              your first project.
            </p>

            <Link
              href="/dashboard/projects/new"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#C66A35] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#AD572B]"
            >
              <FiPlus size={15} />
              Add Project
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
