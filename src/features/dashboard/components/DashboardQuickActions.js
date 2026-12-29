import Link from "next/link";
import { FiPlus, FiFileText, FiInbox, FiArrowUpRight } from "react-icons/fi";

const actions = [
  {
    label: "Add Project",
    description: "Create a new portfolio project",
    href: "/dashboard/projects/new",
    icon: FiPlus,
    primary: true,
    disabled: false,
  },
  {
    label: "Add Case Study",
    description: "Create a new case study",
    href: "/dashboard/case-studies/new",
    icon: FiFileText,
    primary: false,
    disabled: false,
  },
  {
    label: "View Enquiries",
    description: "Manage incoming enquiries",
    href: "/dashboard/enquiries",
    icon: FiInbox,
    primary: false,
    disabled: true,
  },
];

export default function DashboardQuickActions() {
  return (
    <section className="mb-8">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-[#382820]">
          Quick Actions
        </h2>

        <p className="mt-1 text-sm text-[#382820]/55">
          Common tasks to manage your portfolio.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {actions.map((action) => {
          const Icon = action.icon;

          const content = (
            <>
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                  action.primary
                    ? "bg-white/15 text-white"
                    : "bg-[#C66A35]/10 text-[#C66A35]"
                }`}
              >
                <Icon size={19} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold">{action.label}</h3>

                <p
                  className={`mt-1 text-xs ${
                    action.primary ? "text-white/75" : "text-[#382820]/55"
                  }`}
                >
                  {action.description}
                </p>
              </div>

              <FiArrowUpRight size={17} className="shrink-0" />
            </>
          );

          const className = `flex items-center gap-3 rounded-xl border p-4 text-left transition-colors ${
            action.disabled
              ? "cursor-not-allowed border-[#382820]/10 bg-[#EEE4D5]/60 text-[#382820]/40"
              : action.primary
                ? "border-[#C66A35] bg-[#C66A35] text-white hover:bg-[#AD572B]"
                : "border-[#382820]/10 bg-[#EEE4D5] text-[#382820] hover:border-[#C66A35]/40 hover:bg-[#E9DCC9]"
          }`;

          return action.disabled ? (
            <div
              key={action.label}
              className={className}
              aria-disabled="true"
              title="Enquiries module is not available yet"
            >
              {content}
            </div>
          ) : (
            <Link key={action.label} href={action.href} className={className}>
              {content}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
