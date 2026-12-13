
"use client";

import { useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Languages,
  Sun,
  Moon,
  UserRound,
  ShieldCheck,
  LogOut,
} from "lucide-react";

export default function AdminHeader() {
  const router = useRouter();
  const { language, setLanguage } = useLanguage();

  const [darkMode, setDarkMode] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const toggleTheme = () => {
    const nextMode = !darkMode;
    setDarkMode(nextMode);
    document.documentElement.classList.toggle("dark", nextMode);
  };

  async function handleLogout() {
    try {
      setIsLoggingOut(true);
      setLogoutError("");

      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      const result = await response.json().catch(() => ({}));

      if ((response.ok && result.success) || response.status === 401) {
        router.push("/");
        return;
      }

      setLogoutError(
        result.message || "Logout failed. Please try again."
      );
    } catch (error) {
      console.error("Admin logout error:", error);
      setLogoutError("Unable to log out. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-md backdrop-blur-md dark:border-slate-700 dark:bg-[#102A43]/95">

      {/* Saffron Tricolour Strip */}
      <div className="h-1.5 w-full bg-[#FF9933]" />

      <div className="px-4 py-3 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">

          {/* Brand */}
          <Link
            href="/admin/dashboard"
            className="flex min-w-0 items-center gap-3"
          >
            <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#1B365D] text-white shadow-md">
              <ShieldCheck size={23} />

              <div className="absolute bottom-0 left-0 h-1 w-full bg-[#138808]" />
            </div>

            <div className="min-w-0">
              <h2 className="truncate text-base font-extrabold tracking-wide text-[#1B365D] dark:text-white sm:text-lg">
                AMA PRAYAS
              </h2>

              <p className="text-[11px] font-medium tracking-wide text-slate-500 dark:text-slate-300 sm:text-xs">
                Administration Panel
              </p>
            </div>
          </Link>

          {/* Header Controls */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">

            {/* Language Selector */}
            <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-2 transition hover:border-[#FF9933] dark:border-slate-600 dark:bg-slate-800">
              <Languages
                size={17}
                className="text-[#1B365D] dark:text-slate-200"
              />

              <select
                aria-label="Select language"
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
                className="w-[68px] cursor-pointer bg-transparent text-xs font-semibold text-[#1B365D] outline-none dark:text-white"
              >
                <option value="en">English</option>
                <option value="or">ଓଡ଼ିଆ</option>
              </select>
            </div>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                darkMode
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              title={darkMode ? "Light mode" : "Dark mode"}
              className="rounded-lg border border-slate-200 bg-white p-2.5 text-[#1B365D] transition hover:border-[#FF9933] hover:bg-orange-50 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
            >
              {darkMode ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            {/* Admin Profile */}
            <Link
              href="/admin/profile"
              aria-label="Admin profile"
              title="Admin Profile"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-orange-200 bg-orange-50 text-[#1B365D] transition hover:border-[#FF9933] hover:bg-orange-100 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
            >
              <UserRound size={20} />
            </Link>

            {/* Logout */}
            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              title="Logout"
              aria-label="Logout"
              className="flex h-10 items-center justify-center gap-2 rounded-lg bg-[#138808] px-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0F7006] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <LogOut size={18} />

              <span className="hidden sm:inline">
                {isLoggingOut ? "Logging out..." : "Logout"}
              </span>
            </button>
          </div>
        </div>

        {/* Logout Error */}
        {logoutError && (
          <p
            role="alert"
            className="mx-auto mt-2 max-w-7xl text-right text-xs text-red-600"
          >
            {logoutError}
          </p>
        )}
      </div>

      {/* Green Tricolour Strip */}
      <div className="h-1 w-full bg-[#138808]" />
    </header>
  );
}
