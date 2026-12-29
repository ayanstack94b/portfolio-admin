export default function DashboardWelcome() {
  return (
    <section className="flex h-full flex-col justify-between rounded-xl border border-[#382820]/10 bg-[#EEE4D5] p-6 sm:p-8">
      <div>
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C66A35]">
          Overview
        </span>

        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-[#382820] sm:text-3xl">
          Welcome back, Ayon.
        </h1>

        <p className="mt-3 max-w-md text-sm leading-relaxed text-[#382820]/60">
          Manage your projects, case studies and portfolio enquiries from one
          place.
        </p>
      </div>

      <div className="mt-10 border-t border-[#382820]/10 pt-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C66A35]">
          Your Creative Workspace
        </p>

        <p className="mt-2 text-xs text-[#382820]/55">
          Build. Manage. Publish.
        </p>
      </div>
    </section>
  );
}
