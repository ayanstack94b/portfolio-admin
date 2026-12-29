import { LuBell } from "react-icons/lu";

export default function AdminHeader() {
  return (
    <header className="flex min-h-20 items-center justify-between border-b border-[#382820]/10 bg-[#F4EFE5] px-6">
      <div>
        <p className="text-xs font-medium uppercase tracking-widest text-[#C66A35]">
          Workspace
        </p>

        <h1 className="mt-1 text-xl font-semibold text-[#382820]">
          Admin Dashboard
        </h1>
      </div>

      <button
        type="button"
        aria-label="Notifications"
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#382820]/10 text-[#382820] transition-colors hover:bg-[#EAE2D5]"
      >
        <LuBell size={19} />
      </button>
    </header>
  );
}
