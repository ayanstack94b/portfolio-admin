import Link from "next/link";
import { FiInbox, FiArrowUpRight, FiMail } from "react-icons/fi";

const statusStyles = {
  new: "bg-red-700 text-white shadow-sm",
  read: "bg-[#D9C8AD] text-[#8C5A42]",
  replied: "bg-green-900/10 text-green-800",
  archived: "bg-[#382820]/5 text-[#382820]/50",
};

function formatDate(date) {
  if (!date) return "Date unavailable";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getInitials(name) {
  if (!name) return "?";

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function RecentEnquiries({ enquiries = [] }) {
  return (
    <section className="mb-8">
      {/* SECTION HEADER */}

      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-[#382820]">
            Recent Enquiries
          </h2>

          <p className="mt-1 text-sm text-[#382820]/55">
            Keep track of incoming messages.
          </p>
        </div>

        <Link
          href="/dashboard/enquiries"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#C66A35] transition-colors hover:text-[#AD572B]"
        >
          View all enquiries
          <FiArrowUpRight size={16} />
        </Link>
      </div>

      {/* ENQUIRY LIST */}

      <div className="overflow-hidden rounded-xl border border-[#382820]/10 bg-[#EEE4D5]">
        {enquiries.length > 0 ? (
          <div className="divide-y divide-[#382820]/10">
            {enquiries.map((enquiry) => {
              const status = enquiry.status?.toLowerCase() || "new";

              return (
                <div
                  key={enquiry._id}
                  className="flex flex-col gap-4 p-4 transition-colors hover:bg-[#E9DCC9]/60 sm:flex-row sm:items-center sm:p-5"
                >
                  {/* SENDER */}

                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C66A35]/10 text-xs font-semibold text-[#C66A35]">
                      {getInitials(enquiry.name)}
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold text-[#382820]">
                        {enquiry.name || "Unknown sender"}
                      </h3>

                      <p className="truncate text-xs text-[#382820]/55">
                        {enquiry.email || "Email unavailable"}
                      </p>
                    </div>
                  </div>

                  {/* SUBJECT */}

                  <div className="min-w-0 sm:w-1/3">
                    <p className="text-xs text-[#382820]/50 sm:hidden">
                      Subject
                    </p>

                    <p className="truncate text-sm text-[#382820]/80">
                      {enquiry.subject || enquiry.type || "General enquiry"}
                    </p>
                  </div>

                  {/* STATUS AND DATE */}

                  <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-semibold capitalize ${
                        statusStyles[status] ||
                        "bg-[#382820]/5 text-[#382820]/60"
                      }`}
                    >
                      {status}
                    </span>

                    <span className="whitespace-nowrap text-xs text-[#382820]/50">
                      {formatDate(enquiry.createdAt)}
                    </span>

                    <Link
                      href={`/dashboard/enquiries/${enquiry._id}`}
                      aria-label={`View enquiry from ${enquiry.name}`}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#382820]/10 text-[#8C5A42] transition-colors hover:border-[#C66A35]/40 hover:bg-[#C66A35]/10 hover:text-[#C66A35]"
                    >
                      <FiArrowUpRight size={17} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* EMPTY STATE */

          <div className="flex flex-col items-center justify-center px-5 py-12 text-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#D9C8AD] text-[#8C5A42]">
              <FiInbox size={22} />
            </div>

            <h3 className="text-sm font-semibold text-[#382820]">
              No enquiries yet
            </h3>

            <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#382820]/55">
              New messages from your portfolio website will appear here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
