import { LuUserRound } from "react-icons/lu";

export default function SidebarFooter() {
  return (
    <div className="border-t border-[#382820]/10 p-4">
      <div className="flex items-center gap-3 rounded-xl p-2">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#382820] text-[#F4EFE5]">
          <LuUserRound size={19} />
        </div>

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[#382820]">
            Ayan Banerjee
          </p>

          <p className="text-xs text-[#382820]/50">Administrator</p>
        </div>
      </div>
    </div>
  );
}
