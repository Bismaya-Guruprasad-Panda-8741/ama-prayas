
"use client";

import Link from "next/link";

import {
  LayoutDashboard,
  SearchCheck,
  FileText,
  UserRound,
} from "lucide-react";

import { Dock, DockIcon } from "@/components/ui/dock";

const navigationItems = [
  {
    label: "Dashboard",
    href: "/citizen/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Check Eligibility",
    href: "/citizen/check-eligibility",
    icon: SearchCheck,
  },
  {
    label: "Schemes",
    href: "/citizen/schemes",
    icon: FileText,
  },
  {
    label: "Profile",
    href: "/citizen/profile",
    icon: UserRound,
  },
];

export default function CitizenDock() {
  return (
    <nav
      aria-label="Citizen navigation"
      className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-24px)] -translate-x-1/2 sm:w-auto"
    >
      <Dock
        iconSize={40}
        iconMagnification={54}
        iconDistance={120}
        className="mx-auto mt-0 max-w-full border-[#E5EAF0] bg-white/95 shadow-lg"
      >
        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <DockIcon
              key={item.href}
              className="group relative"
            >
              <Link
                href={item.href}
                aria-label={item.label}
                className="flex h-full w-full items-center justify-center rounded-full text-[#64748B] transition-colors hover:bg-gray-100 hover:text-[#1B365D]"
              >
                <Icon size={21} strokeWidth={2} />
              </Link>

              <span className="pointer-events-none absolute bottom-full left-1/2 mb-3 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#102A43] px-3 py-2 text-xs font-medium text-white opacity-0 shadow-lg transition-all duration-200 group-hover:-translate-y-1 group-hover:opacity-100">
                {item.label}
              </span>
            </DockIcon>
          );
        })}
      </Dock>
    </nav>
  );
}
