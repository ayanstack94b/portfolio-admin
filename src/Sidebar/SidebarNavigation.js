"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LuLayoutDashboard,
  LuFolderKanban,
  LuBookOpen,
  LuBot,
} from "react-icons/lu";

const navigationItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LuLayoutDashboard,
  },
  {
    label: "Projects",
    href: "/dashboard/projects",
    icon: LuFolderKanban,
  },
  {
    label: "Case Studies",
    href: "/dashboard/case-studies",
    icon: LuBookOpen,
  },
  {
    label: "Chatbot",
    href: "/dashboard/chatbot",
    icon: LuBot,
  },
];

export default function SidebarNavigation() {
  const pathname = usePathname();

  return (
    <nav className="flex-1 px-4 py-5">
      <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#382820]/40">
        Workspace
      </p>

      <ul className="space-y-1.5">
        {navigationItems.map((item) => {
          const Icon = item.icon;

          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" &&
              pathname.startsWith(`${item.href}/`));

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#C66A35] text-white shadow-sm"
                    : "text-[#382820]/70 hover:bg-[#382820]/5 hover:text-[#382820]"
                }`}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
