
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Languages,
  Sun,
  Moon,
  UserRound,
  ShieldCheck,
} from "lucide-react";

export default function AdminHeader() {
  const [language, setLanguage] = useState("en");
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    const nextMode = !darkMode;
    setDarkMode(nextMode);

    document.documentElement.classList.toggle("dark", nextMode);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5EAF0] bg-white/95 px-4 py-3 shadow-sm backdrop-blur-md dark:border-slate-700 dark:bg-[#102A43]/95 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        {/* Brand */}
        <Link
          href="/admin/dashboard"
          className="flex min-w-0 items-center gap-3"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1B365D] text-white">
            <ShieldCheck size={22} />
          </div>

          <div className="min-w-0">
            <h2 className="truncate text-base font-bold text-[#1B365D] dark:text-white">
              AMA PRAYAS
            </h2>
            <p className="text-xs text-[#64748B] dark:text-slate-300">
              Administration Panel
            </p>
          </div>
        </Link>

        {/* Header controls */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Language selector */}
          <div className="flex items-center gap-1 rounded-lg border border-[#E5EAF0] px-2 py-2 dark:border-slate-600">
            <Languages
              size={17}
              className="text-[#64748B] dark:text-slate-300"
            />

            <select
              aria-label="Select language"
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              className="w-[68px] cursor-pointer bg-transparent text-xs font-medium text-[#1B365D] outline-none dark:text-white"
            >
              <option value="en">English</option>
              <option value="or">ଓଡ଼ିଆ</option>
            </select>
          </div>

          {/* Theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            title={darkMode ? "Light mode" : "Dark mode"}
            className="rounded-lg border border-[#E5EAF0] p-2.5 text-[#1B365D] transition hover:bg-[#FFF3E5] dark:border-slate-600 dark:text-white dark:hover:bg-slate-700"
          >
            {darkMode ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          {/* Admin profile */}
          <Link
            href="/admin/profile"
            aria-label="Admin profile"
            title="Admin Profile"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF3E5] text-[#1B365D] transition hover:bg-[#FFE4C2]"
          >
            <UserRound size={20} />
          </Link>
        </div>
      </div>
    </header>
  );
}
