
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  FileText,
  FolderOpen,
  Users,
  CheckCircle2,
  Clock3,
  Archive,
  Plus,
  Layers3,
  RefreshCw,
} from "lucide-react";

const statistics = [
  {
    title: "Total Schemes",
    key: "totalSchemes",
    description: "All schemes in the system",
    icon: FileText,
    iconStyle: "bg-blue-50 text-[#1B365D] dark:bg-blue-950 dark:text-blue-300",
  },
  {
    title: "Published Schemes",
    key: "publishedSchemes",
    description: "Available to citizens",
    icon: CheckCircle2,
    iconStyle: "bg-green-50 text-[#138808] dark:bg-green-950 dark:text-green-300",
  },
  {
    title: "Draft Schemes",
    key: "draftSchemes",
    description: "Waiting to be published",
    icon: Clock3,
    iconStyle: "bg-orange-50 text-[#D97706] dark:bg-orange-950 dark:text-orange-300",
  },
  {
    title: "Archived Schemes",
    key: "archivedSchemes",
    description: "No longer active",
    icon: Archive,
    iconStyle: "bg-gray-100 text-gray-600 dark:bg-slate-700 dark:text-slate-300",
  },
  {
    title: "Total Categories",
    key: "totalCategories",
    description: "Scheme categories",
    icon: FolderOpen,
    iconStyle: "bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300",
  },
  {
    title: "Total Citizens",
    key: "totalCitizens",
    description: "Registered citizen accounts",
    icon: Users,
    iconStyle: "bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300",
  },
];

const quickActions = [
  {
    title: "Add New Scheme",
    description: "Create a government scheme entry",
    href: "/admin/schemes/add",
    icon: Plus,
  },
  {
    title: "Manage Schemes",
    description: "View and update existing schemes",
    href: "/admin/schemes",
    icon: Layers3,
  },
  {
    title: "Manage Categories",
    description: "Organize scheme categories",
    href: "/admin/categories",
    icon: FolderOpen,
  },
];

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchStatistics() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch("/api/admin/stats", {
          method: "GET",
          cache: "no-store",
          signal: controller.signal,
        });

        let result;

        try {
          result = await response.json();
        } catch {
          throw new Error(
            "The statistics API is unavailable or returned an invalid response."
          );
        }

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Unable to load dashboard statistics."
          );
        }

        setStats(result.data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchStatistics();

    return () => controller.abort();
  }, [retryCount]);

  function handleRetry() {
    setRetryCount((count) => count + 1);
  }

  return (
    <main className="min-h-screen bg-[#F7F9FC] px-4 py-8 text-[#172B4D] transition-colors duration-300 dark:bg-[#0B1727] dark:text-slate-100 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Page heading */}
        <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-medium text-[#64748B] dark:text-slate-400">
              AMA PRAYAS / Admin
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-[#1B365D] dark:text-white">
              Admin Dashboard
            </h1>

            <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300">
              Welcome to the AMA PRAYAS administration panel.
            </p>
          </div>

          <Link
            href="/admin/schemes/add"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1B365D] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#102A43]"
          >
            <Plus size={18} />
            Add New Scheme
          </Link>
        </section>

        {/* API error notice */}
        {error && (
          <section
            role="alert"
            className="rounded-xl border border-orange-300 bg-[#FFF3E5] p-4 dark:border-orange-800 dark:bg-orange-950/40"
          >
            <p className="text-sm font-semibold text-[#805018] dark:text-orange-200">
              Dashboard statistics unavailable
            </p>

            <p className="mt-1 text-sm text-[#805018] dark:text-orange-100">
              {error}
            </p>

            <p className="mt-1 text-sm text-[#805018] dark:text-orange-100">
              The Admin statistics API may still be under development.
            </p>

            <button
              type="button"
              onClick={handleRetry}
              className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#1B365D] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#102A43]"
            >
              <RefreshCw size={15} />
              Retry
            </button>
          </section>
        )}

        {/* Statistics */}
        <section>
          <div className="mb-4">
            <h2 className="text-xl font-bold text-[#1B365D] dark:text-white">
              Overview
            </h2>

            <p className="mt-1 text-sm text-[#64748B] dark:text-slate-300">
              A summary of scheme and citizen records.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {statistics.map((item) => {
              const Icon = item.icon;
              const value = stats?.[item.key];

              return (
                <article
                  key={item.key}
                  className="rounded-xl border border-[#E5EAF0] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-700 dark:bg-[#16263A]"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-[#64748B] dark:text-slate-300">
                        {item.title}
                      </p>

                      <p className="mt-3 text-3xl font-bold text-[#1B365D] dark:text-white">
                        {loading
                          ? "Loading..."
                          : typeof value === "number"
                            ? value.toLocaleString("en-IN")
                            : "--"}
                      </p>
                    </div>

                    <div className={`rounded-lg p-3 ${item.iconStyle}`}>
                      <Icon size={22} />
                    </div>
                  </div>

                  <p className="mt-4 text-xs text-[#64748B] dark:text-slate-400">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Quick actions */}
        <section>
          <div className="mb-4">
            <h2 className="text-xl font-bold text-[#1B365D] dark:text-white">
              Quick Actions
            </h2>

            <p className="mt-1 text-sm text-[#64748B] dark:text-slate-300">
              Access common administration tasks.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  key={action.title}
                  href={action.href}
                  className="group flex items-center justify-between rounded-xl border border-[#E5EAF0] bg-white p-5 shadow-sm transition hover:border-[#FF9933] hover:shadow-md dark:border-slate-700 dark:bg-[#16263A]"
                >
                  <div className="flex items-center gap-4">
                    <div className="rounded-lg bg-[#FFF3E5] p-3 text-[#1B365D] dark:bg-orange-950 dark:text-orange-200">
                      <Icon size={22} />
                    </div>

                    <div>
                      <h3 className="font-semibold text-[#1B365D] dark:text-white">
                        {action.title}
                      </h3>

                      <p className="mt-1 text-xs text-[#64748B] dark:text-slate-300">
                        {action.description}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-[#64748B] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#FF9933] dark:text-slate-400"
                  />
                </Link>
              );
            })}
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-[#E5EAF0] pt-5 text-center text-xs text-[#64748B] dark:border-slate-700 dark:text-slate-400">
          AMA PRAYAS &middot; Admin Portal
        </footer>

      </div>
    </main>
  );
}
