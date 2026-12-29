import { LuLayoutDashboard } from "react-icons/lu";

export default function SidebarBrand() {
  return (
    <div className="flex items-center gap-3 px-6 py-6">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C66A35] text-white">
        <LuLayoutDashboard size={20} />
      </div>

      <div>
        <h1 className="text-sm font-bold tracking-wide text-[#382820]">
          PORTFOLIO
        </h1>
        <p className="text-xs text-[#382820]/55">Admin Workspace</p>
      </div>
    </div>
  );
}
