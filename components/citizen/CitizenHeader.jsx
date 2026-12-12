
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Languages,
  UserRound,
  ShieldCheck,
  Moon,
  Sun,
  LogOut,
} from "lucide-react";

export default function CitizenHeader() {
  const router = useRouter();

  const [language, setLanguage] = useState("en");
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  // Restore the saved theme and update the document.
  useEffect(() => {
    const savedTheme = localStorage.getItem("citizen-theme");
    const darkMode = savedTheme === "dark";

    document.documentElement.classList.toggle("dark", darkMode);
  }, []);

  // Toggle between light and dark themes.
  function toggleTheme() {
    const nextTheme =
      !document.documentElement.classList.contains("dark");

    document.documentElement.classList.toggle("dark", nextTheme);

    localStorage.setItem(
      "citizen-theme",
      nextTheme ? "dark" : "light"
    );
  }

  // Log out using the existing backend API.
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
      console.error("Logout error:", error);
      setLogoutError("Unable to log out. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5EAF0] bg-white/95 px-4 py-3 shadow-sm backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/95 sm:px-6 lg:px-10">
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
            <h2 className="truncate text-base font-bold text-[#1B365D] dark:text-white">
              AMA PRAYAS
            </h2>
            <p className="text-xs text-[#64748B] dark:text-slate-400">
              Citizen Portal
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

          {/* Dark mode toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            title="Toggle color theme"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5EAF0] text-[#1B365D] transition hover:bg-slate-100 dark:border-slate-600 dark:text-yellow-300 dark:hover:bg-slate-800"
          >
            <Moon size={19} className="dark:hidden" />
            <Sun size={19} className="hidden dark:block" />
          </button>

          {/* Citizen profile */}
          <Link
            href="/citizen/profile"
            aria-label="Citizen profile"
            title="My Profile"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF3E5] text-[#1B365D] transition hover:bg-[#FFE4C2]"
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
            className="flex h-10 items-center justify-center gap-2 rounded-lg bg-red-50 px-3 text-sm font-medium text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-red-950 dark:text-red-300 dark:hover:bg-red-900"
          >
            <LogOut size={18} />
            <span className="hidden sm:inline">
              {isLoggingOut ? "Logging out..." : "Logout"}
            </span>
          </button>
        </div>
      </div>

      {logoutError && (
        <p
          role="alert"
          className="mx-auto mt-2 max-w-7xl text-right text-xs text-red-600"
        >
          {logoutError}
        </p>
      )}
    </header>
  );
}
