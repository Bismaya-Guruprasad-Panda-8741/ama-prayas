
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Languages,
  UserRound,
  ShieldCheck,
} from "lucide-react";

export default function CitizenHeader() {
  const [language, setLanguage] = useState("en");

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5EAF0] bg-white/95 px-4 py-3 shadow-sm backdrop-blur-md sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">

        {/* Brand */}
        <Link
          href="/citizen/dashboard"
          className="flex min-w-0 items-center gap-3"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1B365D] text-white">
            <ShieldCheck size={22} />
          </div>

          <div className="min-w-0">
            <h2 className="truncate text-base font-bold text-[#1B365D]">
              AMA PRAYAS
            </h2>
            <p className="text-xs text-[#64748B]">
              Citizen Portal
            </p>
          </div>
        </Link>

        {/* Header controls */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">

          {/* Language selector */}
          <div className="flex items-center gap-1 rounded-lg border border-[#E5EAF0] px-2 py-2">
            <Languages size={17} className="text-[#64748B]" />

            <select
              aria-label="Select language"
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              className="w-[68px] cursor-pointer bg-transparent text-xs font-medium text-[#1B365D] outline-none"
            >
              <option value="en">English</option>
              <option value="or">ଓଡ଼ିଆ</option>
            </select>
          </div>

          {/* Citizen profile */}
          <Link
            href="/citizen/profile"
            aria-label="Citizen profile"
            title="My Profile"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF3E5] text-[#1B365D] transition hover:bg-[#FFE4C2]"
          >
            <UserRound size={20} />
          </Link>

        </div>
      </div>
    </header>
  );
}
