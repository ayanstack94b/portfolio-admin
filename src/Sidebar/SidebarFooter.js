"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LuUserRound, LuLogOut, LuLoaderCircle } from "react-icons/lu";

import { logoutAdmin } from "@/features/auth/services/authService";

export default function SidebarFooter() {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [error, setError] = useState("");

  const handleLogout = async () => {
    setError("");
    setIsLoggingOut(true);

    try {
      await logoutAdmin();
      router.replace("/login");
      router.refresh();
    } catch {
      setError("Logout failed. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="border-t border-[#382820]/10 p-4">
      {/* Existing profile section — preserved */}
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

      {/* Logout button */}
      <button
        type="button"
        onClick={handleLogout}
        disabled={isLoggingOut}
        className="mt-3 flex w-full items-center justify-center gap-3 rounded-xl bg-[#382820] px-3 py-2.5 text-sm font-semibold text-[#F4EFE5] shadow-sm transition-colors hover:bg-[#C66A35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C66A35] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isLoggingOut ? (
          <LuLoaderCircle size={18} className="animate-spin" />
        ) : (
          <LuLogOut size={18} />
        )}

        <span>{isLoggingOut ? "Logging out..." : "Logout"}</span>
      </button>

      {error && (
        <p role="alert" className="mt-2 px-3 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
