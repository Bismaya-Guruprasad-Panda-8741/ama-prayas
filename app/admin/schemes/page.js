
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Plus,
  Search,
  Filter,
  FileText,
  FolderOpen,
  ShieldCheck,
  Archive,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  Pencil,
} from "lucide-react";

const tableHeaders = [
  "Scheme Name",
  "Scheme Code",
  "Category",
  "Government Level",
  "Status",
  "Last Updated",
  "Actions",
];

function getLocalizedText(value) {
  if (!value) return "—";
  if (typeof value === "string") return value;
  return value.en || value.or || "—";
}

function getStatusClass(status) {
  const styles = {
    draft: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
    published: "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300",
    archived: "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300",
  };

  return styles[status] || styles.draft;
}

export default function AdminSchemesPage() {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);

  const [pagination, setPagination] = useState({
    page: 1,
    total: 0,
    totalPages: 0,
  });

  const [refreshKey, setRefreshKey] = useState(0);
  const [archivingId, setArchivingId] = useState(null);

  const fetchSchemes = useCallback(async () => {
    const params = new URLSearchParams({
      status,
      page: String(page),
      limit: "10",
      language: "en",
    });

    if (search.trim()) {
      params.set("search", search.trim());
    }

    if (category) {
      params.set("category", category);
    }

    try {
      const response = await fetch(`/api/schemes?${params.toString()}`, {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load schemes.");
      }

      setSchemes(result.data?.schemes || []);
      setPagination(
        result.data?.pagination || {
          page: 1,
          total: 0,
          totalPages: 0,
        }
      );
      setError("");
    } catch (err) {
      setSchemes([]);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, [status, search, category, page]);

  useEffect(() => {
    let isActive = true;

    const loadSchemes = async () => {
      await Promise.resolve();

      if (isActive) {
        fetchSchemes();
      }
    };

    loadSchemes();

    return () => {
      isActive = false;
    };
  }, [fetchSchemes, refreshKey]);

  const categories = Array.from(
    new Map(
      schemes
        .filter((scheme) => scheme.category?._id)
        .map((scheme) => [
          scheme.category._id,
          {
            id: scheme.category._id,
            name: getLocalizedText(scheme.category.name),
          },
        ])
    ).values()
  );

  const handleArchive = async (scheme) => {
    const confirmed = window.confirm(
      `Are you sure you want to archive "${getLocalizedText(scheme.name)}"?`
    );

    if (!confirmed) return;

    setArchivingId(scheme._id);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`/api/schemes/${scheme._id}`, {
        method: "DELETE",
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to archive scheme.");
      }

      setSuccess("Scheme archived successfully.");
      setRefreshKey((current) => current + 1);
    } catch (err) {
      setError(err.message || "Unable to archive scheme.");
    } finally {
      setArchivingId(null);
    }
  };

  const handleSearchChange = (value) => {
    setSearch(value);
    setPage(1);
  };

  const handleStatusChange = (value) => {
    setStatus(value);
    setPage(1);
  };

  const handleCategoryChange = (value) => {
    setCategory(value);
    setPage(1);
  };

  return (
    <main className="min-h-screen bg-[#F7F9FC] px-4 py-8 text-[#172B4D] transition-colors duration-300 dark:bg-[#0B1727] dark:text-slate-100 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Page heading */}
        <section className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              href="/admin/dashboard"
              className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-[#64748B] transition hover:text-[#FF9933] dark:text-slate-300"
            >
              <ArrowLeft size={17} />
              Return to Dashboard
            </Link>

            <p className="mb-2 text-sm font-medium text-[#64748B] dark:text-slate-400">
              AMA PRAYAS / Admin / Schemes
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-[#1B365D] dark:text-white">
              Manage Schemes
            </h1>

            <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300">
              View and manage government scheme information.
            </p>
          </div>

          <Link
            href="/admin/schemes/add"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF9933] px-5 py-3 text-sm font-semibold text-[#172B4D] shadow-sm transition hover:bg-[#F28B20] focus:outline-none focus:ring-2 focus:ring-[#FF9933] focus:ring-offset-2"
          >
            <Plus size={18} />
            Add New Scheme
          </Link>
        </section>

        {/* API status notice */}
        {error && (
          <section className="flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-4 dark:border-red-900 dark:bg-red-950/40">
            <AlertCircle size={21} className="mt-0.5 shrink-0 text-red-600" />
            <div>
              <p className="text-sm font-semibold text-red-700 dark:text-red-300">
                Something went wrong
              </p>
              <p className="mt-1 text-sm text-red-700 dark:text-red-200">
                {error}
              </p>
              <button
                type="button"
                onClick={() => {
                  setLoading(true);
                  setRefreshKey((current) => current + 1);
                }}
                className="mt-2 text-sm font-semibold text-red-700 underline dark:text-red-300"
              >
                Try again
              </button>
            </div>
          </section>
        )}

        {success && (
          <section className="flex items-center gap-3 rounded-xl border border-green-300 bg-green-50 p-4 dark:border-green-900 dark:bg-green-950/40">
            <CheckCircle2 size={20} className="text-green-600" />
            <p className="text-sm font-medium text-green-700 dark:text-green-300">
              {success}
            </p>
          </section>
        )}

        {/* Search and filters */}
        <section className="rounded-xl border border-[#E5EAF0] bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-[#16263A]">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            <div className="relative w-full lg:max-w-md">
              <Search
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B] dark:text-slate-400"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => handleSearchChange(event.target.value)}
                placeholder="Search schemes by name or code..."
                aria-label="Search schemes"
                className="w-full rounded-lg border border-[#E5EAF0] bg-[#F7F9FC] py-3 pl-10 pr-4 text-sm text-[#172B4D] outline-none focus:border-[#FF9933] dark:border-slate-600 dark:bg-[#0B1727] dark:text-white"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">

              <div className="relative">
                <Filter
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]"
                />

                <select
                  value={status}
                  onChange={(event) => handleStatusChange(event.target.value)}
                  aria-label="Filter by status"
                  className="rounded-lg border border-[#E5EAF0] bg-white py-3 pl-9 pr-4 text-sm font-medium text-[#64748B] outline-none focus:border-[#FF9933] dark:border-slate-600 dark:bg-[#16263A] dark:text-slate-200"
                >
                  <option value="all">All Statuses</option>
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
              </div>

              <select
                value={category}
                onChange={(event) => handleCategoryChange(event.target.value)}
                aria-label="Filter by category"
                className="rounded-lg border border-[#E5EAF0] bg-white px-4 py-3 text-sm font-medium text-[#64748B] outline-none focus:border-[#FF9933] dark:border-slate-600 dark:bg-[#16263A] dark:text-slate-200"
              >
                <option value="">All Categories</option>
                {categories.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="mt-3 text-xs text-[#64748B] dark:text-slate-400">
            Search and filters are connected to the schemes API.
          </p>
        </section>

        {/* Schemes table */}
        <section className="overflow-hidden rounded-xl border border-[#E5EAF0] bg-white shadow-sm dark:border-slate-700 dark:bg-[#16263A]">

          <div className="flex flex-col gap-2 border-b border-[#E5EAF0] px-5 py-4 dark:border-slate-700 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#1B365D] dark:text-white">
                All Schemes
              </h2>
              <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                Scheme records from the shared database.
              </p>
            </div>

            <span className="w-fit rounded-full bg-[#F1F5F9] px-3 py-1 text-xs font-semibold text-[#64748B] dark:bg-slate-700 dark:text-slate-200">
              {loading ? "Loading..." : `${pagination.total} Records`}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead className="bg-[#F7F9FC] dark:bg-[#0B1727]">
                <tr>
                  {tableHeaders.map((header) => (
                    <th
                      key={header}
                      className="whitespace-nowrap px-5 py-4 text-xs font-semibold uppercase tracking-wide text-[#64748B] dark:text-slate-300"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-[#E5EAF0] dark:divide-slate-700">

                {loading && (
                  <tr>
                    <td colSpan={tableHeaders.length} className="px-5 py-16 text-center">
                      <RefreshCw className="mx-auto mb-3 animate-spin text-[#FF9933]" size={28} />
                      <p className="text-sm text-[#64748B] dark:text-slate-300">
                        Loading schemes from database...
                      </p>
                    </td>
                  </tr>
                )}

                {!loading && schemes.map((scheme) => (
                  <tr
                    key={scheme._id}
                    className="transition hover:bg-[#F7F9FC] dark:hover:bg-slate-800/50"
                  >
                    <td className="px-5 py-4">
                      <p className="max-w-[220px] font-semibold text-[#1B365D] dark:text-white">
                        {getLocalizedText(scheme.name)}
                      </p>
                      <p className="mt-1 max-w-[220px] truncate text-xs text-[#64748B] dark:text-slate-400">
                        {getLocalizedText(scheme.shortDescription)}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm font-medium">
                      {scheme.schemeCode || "—"}
                    </td>

                    <td className="px-5 py-4 text-sm">
                      {getLocalizedText(scheme.category?.name)}
                    </td>

                    <td className="px-5 py-4 text-sm capitalize">
                      {scheme.governmentLevel || "—"}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusClass(scheme.status)}`}
                      >
                        {scheme.status || "unknown"}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-[#64748B] dark:text-slate-300">
                      {scheme.updatedAt
                        ? new Date(scheme.updatedAt).toLocaleDateString("en-IN")
                        : "—"}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        {scheme.status !== "archived" && (
                          <>
                            <Link
                              href={`/admin/schemes/${scheme._id}/edit`}
                              className="inline-flex items-center gap-2 rounded-lg border border-blue-200 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-50 dark:border-blue-900 dark:text-blue-300 dark:hover:bg-blue-950"
                            >
                              <Pencil size={15} />
                              Edit
                            </Link>

                            <button
                              type="button"
                              onClick={() => handleArchive(scheme)}
                              disabled={archivingId === scheme._id}
                              className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950"
                            >
                              <Archive size={15} />
                              {archivingId === scheme._id ? "Archiving..." : "Archive"}
                            </button>
                          </>
                        )}

                        {scheme.status === "archived" && (
                          <span className="text-xs text-slate-500">
                            Archived
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}

                {!loading && schemes.length === 0 && (
                  <tr>
                    <td colSpan={tableHeaders.length} className="px-5 py-16">
                      <div className="mx-auto flex max-w-md flex-col items-center text-center">

                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF3E5] text-[#1B365D] dark:bg-orange-950 dark:text-orange-200">
                          <FileText size={30} />
                        </div>

                        <h3 className="text-lg font-bold text-[#1B365D] dark:text-white">
                          No scheme records found
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-[#64748B] dark:text-slate-300">
                          No schemes match your current search or filters.
                          You can add a new scheme using the button below.
                        </p>

                        <Link
                          href="/admin/schemes/add"
                          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#1B365D] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#102A43]"
                        >
                          <Plus size={17} />
                          Add New Scheme
                        </Link>

                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {!loading && pagination.totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-[#E5EAF0] px-5 py-4 dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">
                Page {pagination.page} of {pagination.totalPages}
              </p>

              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((current) => current - 1)}
                  className="rounded-lg border border-[#E5EAF0] px-4 py-2 text-sm font-medium disabled:opacity-40 dark:border-slate-600"
                >
                  Previous
                </button>

                <button
                  type="button"
                  disabled={page >= pagination.totalPages}
                  onClick={() => setPage((current) => current + 1)}
                  className="rounded-lg border border-[#E5EAF0] px-4 py-2 text-sm font-medium disabled:opacity-40 dark:border-slate-600"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Information footer */}
        <footer className="flex items-center justify-center gap-2 border-t border-[#E5EAF0] pt-5 text-center text-xs text-[#64748B] dark:border-slate-700 dark:text-slate-400">
          <FolderOpen size={15} />
          AMA PRAYAS · Scheme Management
        </footer>

      </div>
    </main>
  );
}
