
import Link from "next/link";
import {
  ArrowLeft,
  Plus,
  Search,
  Filter,
  FileText,
  FolderOpen,
  ShieldCheck,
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

export default function AdminSchemesPage() {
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

        {/* Preview notice */}
        <section className="flex items-start gap-3 rounded-xl border border-[#FF9933]/40 bg-[#FFF3E5] p-4 dark:border-orange-800 dark:bg-orange-950/40">
          <ShieldCheck
            size={21}
            className="mt-0.5 shrink-0 text-[#805018] dark:text-orange-300"
          />

          <div>
            <p className="text-sm font-semibold text-[#805018] dark:text-orange-200">
              Preview mode
            </p>
            <p className="mt-1 text-sm text-[#805018] dark:text-orange-100">
              Scheme records will appear here after backend API integration.
              No sample government schemes are being displayed as real data.
            </p>
          </div>
        </section>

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
                disabled
                placeholder="Search schemes by name or code..."
                aria-label="Search schemes"
                className="w-full rounded-lg border border-[#E5EAF0] bg-[#F7F9FC] py-3 pl-10 pr-4 text-sm text-[#172B4D] outline-none placeholder:text-[#94A3B8] disabled:cursor-not-allowed disabled:opacity-70 dark:border-slate-600 dark:bg-[#0B1727] dark:text-white dark:placeholder:text-slate-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled
                className="inline-flex items-center gap-2 rounded-lg border border-[#E5EAF0] bg-white px-4 py-3 text-sm font-medium text-[#64748B] disabled:cursor-not-allowed disabled:opacity-70 dark:border-slate-600 dark:bg-[#16263A] dark:text-slate-300"
              >
                <Filter size={17} />
                All Statuses
              </button>

              <button
                type="button"
                disabled
                className="rounded-lg border border-[#E5EAF0] bg-white px-4 py-3 text-sm font-medium text-[#64748B] disabled:cursor-not-allowed disabled:opacity-70 dark:border-slate-600 dark:bg-[#16263A] dark:text-slate-300"
              >
                All Categories
              </button>
            </div>

          </div>

          <p className="mt-3 text-xs text-[#64748B] dark:text-slate-400">
            Search and filters will become available after API integration.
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
              Records unavailable
            </span>
          </div>

          {/* Table header */}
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

              <tbody>
                <tr>
                  <td colSpan={tableHeaders.length} className="px-5 py-16">
                    <div className="mx-auto flex max-w-md flex-col items-center text-center">

                      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF3E5] text-[#1B365D] dark:bg-orange-950 dark:text-orange-200">
                        <FileText size={30} />
                      </div>

                      <h3 className="text-lg font-bold text-[#1B365D] dark:text-white">
                        No scheme records loaded
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-[#64748B] dark:text-slate-300">
                        Your scheme management table is ready. Existing
                        government schemes will appear here when the
                        backend is connected.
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
              </tbody>
            </table>
          </div>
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
