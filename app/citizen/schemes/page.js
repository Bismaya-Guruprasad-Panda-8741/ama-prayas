
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  ArrowRight,
  BookOpen,
} from "lucide-react";

export default function SchemesPage() {
  const [schemes, setSchemes] = useState([]);
  const [categories, setCategories] = useState([]);

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [governmentLevel, setGovernmentLevel] = useState("");
  const [language, setLanguage] = useState("en");

  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getText = (value) => {
    if (typeof value === "string") return value;
    return value?.[language] || value?.en || value?.or || "";
  };

  // Fetch available categories.
  useEffect(() => {
    const controller = new AbortController();

    async function loadCategories() {
      try {
        const response = await fetch("/api/categories", {
          signal: controller.signal,
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to load categories.");
        }

        setCategories(result.data?.categories || []);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Category loading error:", err);
        }
      }
    }

    loadCategories();

    return () => controller.abort();
  }, []);

  // Fetch schemes whenever filters or page change.
  const loadSchemes = useCallback(async (signal) => {
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams({
        search,
        language,
        page: String(page),
        limit: "10",
      });

      if (category) params.set("category", category);
      if (governmentLevel) {
        params.set("governmentLevel", governmentLevel);
      }

      const response = await fetch(
        `/api/schemes?${params.toString()}`,
        { signal }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load schemes.");
      }

      setSchemes(result.data?.schemes || []);
      setPagination(
        result.data?.pagination || {
          page: 1,
          totalPages: 1,
          total: 0,
        }
      );
    } catch (err) {
      if (err.name !== "AbortError") {
        setError(err.message || "Something went wrong.");
        setSchemes([]);
      }
    } finally {
      if (!signal.aborted) {
        setLoading(false);
      }
    }
  }, [search, category, governmentLevel, language, page]);

  useEffect(() => {
    const controller = new AbortController();

    const timer = setTimeout(() => {
      loadSchemes(controller.signal);
    }, 0);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [loadSchemes]);

  function handleSearch(event) {
    event.preventDefault();
    setPage(1);
    setSearch(searchInput.trim());
  }

  function handleCategoryChange(event) {
    setCategory(event.target.value);
    setPage(1);
  }

  function handleGovernmentChange(event) {
    setGovernmentLevel(event.target.value);
    setPage(1);
  }

  function changeLanguage(value) {
    setLanguage(value);
    setPage(1);
  }

  return (
    <div className="space-y-8">
      {/* Page heading */}
      <section>
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-green-700 dark:text-green-400">
          AMA PRAYAS
        </p>

        <h1 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
          {language === "en" ? "Explore Government Schemes" : "ସରକାରୀ ଯୋଜନା ଖୋଜନ୍ତୁ"}
        </h1>

        <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">
          {language === "en"
            ? "Discover government schemes and find opportunities that match your needs."
            : "ଆପଣଙ୍କ ଆବଶ୍ୟକତା ଅନୁଯାୟୀ ସରକାରୀ ଯୋଜନା ଖୋଜନ୍ତୁ।"}
        </p>

        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={() => changeLanguage("en")}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${language === "en"
              ? "bg-[#1B365D] text-white"
              : "border border-slate-300 text-slate-700 dark:border-slate-600 dark:text-slate-200"
              }`}
          >
            English
          </button>

          <button
            type="button"
            onClick={() => changeLanguage("or")}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${language === "or"
              ? "bg-[#1B365D] text-white"
              : "border border-slate-300 text-slate-700 dark:border-slate-600 dark:text-slate-200"
              }`}
          >
            ଓଡ଼ିଆ
          </button>
        </div>
      </section>

      {/* Search and filters */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <form onSubmit={handleSearch}>
          <label
            htmlFor="scheme-search"
            className="mb-2 block text-sm font-semibold text-slate-800 dark:text-white"
          >
            {language === "en" ? "Search schemes" : "ଯୋଜନା ଖୋଜନ୍ତୁ"}
          </label>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

              <input
                id="scheme-search"
                type="search"
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                placeholder={
                  language === "en"
                    ? "Search by scheme name or keyword..."
                    : "ଯୋଜନାର ନାମ କିମ୍ବା ଶବ୍ଦ ଲେଖନ୍ତୁ..."
                }
                className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-600 dark:bg-slate-900 dark:text-white dark:focus:ring-blue-900"
              />
            </div>

            <button
              type="submit"
              className="rounded-xl bg-[#1B365D] px-6 py-3 font-semibold text-white transition hover:bg-[#254777]"
            >
              {language === "en" ? "Search" : "ଖୋଜନ୍ତୁ"}
            </button>
          </div>
        </form>

        <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
          <Filter className="h-4 w-4" />
          {language === "en" ? "Filter schemes" : "ଯୋଜନା ଫିଲ୍ଟର କରନ୍ତୁ"}
        </div>

        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="category-filter"
              className="mb-2 block text-sm text-slate-600 dark:text-slate-300"
            >
              {language === "en" ? "Category" : "ବର୍ଗ"}
            </label>

            <select
              id="category-filter"
              value={category}
              onChange={handleCategoryChange}
              className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
            >
              <option value="">
                {language === "en" ? "All categories" : "ସମସ୍ତ ବର୍ଗ"}
              </option>

              {categories.map((item) => (
                <option key={item.id} value={item.slug}>
                  {getText(item.name)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="government-filter"
              className="mb-2 block text-sm text-slate-600 dark:text-slate-300"
            >
              {language === "en" ? "Government level" : "ସରକାରୀ ସ୍ତର"}
            </label>

            <select
              id="government-filter"
              value={governmentLevel}
              onChange={handleGovernmentChange}
              className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
            >
              <option value="">
                {language === "en" ? "All levels" : "ସମସ୍ତ ସ୍ତର"}
              </option>
              <option value="central">
                {language === "en" ? "Central Government" : "କେନ୍ଦ୍ର ସରକାର"}
              </option>
              <option value="state">
                {language === "en" ? "Odisha State Government" : "ଓଡ଼ିଶା ରାଜ୍ୟ ସରକାର"}
              </option>
            </select>
          </div>
        </div>
      </section>

      {/* Results heading */}
      <section>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {language === "en" ? "Available Schemes" : "ଉପଲବ୍ଧ ଯୋଜନା"}
            </h2>

            {!loading && (
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {pagination.total}{" "}
                {language === "en" ? "schemes found" : "ଟି ଯୋଜନା ମିଳିଲା"}
              </p>
            )}
          </div>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-800">
            <RefreshCw className="mx-auto h-8 w-8 animate-spin text-blue-600" />
            <p className="mt-3 text-slate-600 dark:text-slate-300">
              {language === "en" ? "Loading schemes..." : "ଯୋଜନା ଲୋଡ୍ ହେଉଛି..."}
            </p>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-900 dark:bg-red-950">
            <p className="font-semibold text-red-700 dark:text-red-300">
              {error}
            </p>

            <button
              type="button"
              onClick={() => loadSchemes(new AbortController().signal)}
              className="mt-4 rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-700"
            >
              {language === "en" ? "Try again" : "ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ"}
            </button>
          </div>
        ) : schemes.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-800">
            <BookOpen className="mx-auto h-10 w-10 text-slate-400" />

            <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
              {language === "en" ? "No schemes found" : "କୌଣସି ଯୋଜନା ମିଳିଲା ନାହିଁ"}
            </h3>

            <p className="mt-2 text-slate-600 dark:text-slate-300">
              {language === "en"
                ? "Try changing your search or filters."
                : "ଆପଣଙ୍କ ସନ୍ଧାନ କିମ୍ବା ଫିଲ୍ଟର ପରିବର୍ତ୍ତନ କରନ୍ତୁ।"}
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {schemes.map((scheme) => (
              <article
                key={scheme._id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-700 dark:bg-slate-800"
              >
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                    {getText(scheme.category?.name) ||
                      (language === "en" ? "Government Scheme" : "ସରକାରୀ ଯୋଜନା")}
                  </span>

                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-800 dark:bg-green-950 dark:text-green-300">
                    {scheme.governmentLevel === "central"
                      ? language === "en" ? "Central" : "କେନ୍ଦ୍ରୀୟ"
                      : language === "en" ? "Odisha State" : "ଓଡ଼ିଶା ରାଜ୍ୟ"}
                  </span>
                  {scheme.verification?.isVerified ? (
                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-950/50 dark:text-green-300">
                      {language === "en" ? "Verified" : "Verified"}
                    </span>
                  ) : (
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-950/50 dark:text-amber-300">
                      {language === "en" ? "Verification Pending" : "Verification Pending"}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {getText(scheme.name) ||
                    (language === "en" ? "Untitled scheme" : "ନାମହୀନ ଯୋଜନା")}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {getText(scheme.shortDescription) ||
                    (language === "en"
                      ? "More information is available in the scheme details."
                      : "ଯୋଜନାର ବିବରଣୀରେ ଅଧିକ ସୂଚନା ଉପଲବ୍ଧ ଅଛି।")}
                </p>

                <Link
                  href={`/citizen/schemes/${scheme._id}`}
                  className="mt-5 inline-flex items-center gap-2 font-semibold text-green-700 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300"
                >
                  {language === "en" ? "View details" : "ବିବରଣୀ ଦେଖନ୍ତୁ"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Pagination */}
      {!loading && !error && pagination.totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((current) => current - 1)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:text-slate-200"
          >
            <ChevronLeft className="h-4 w-4" />
            {language === "en" ? "Previous" : "ପୂର୍ବବର୍ତ୍ତୀ"}
          </button>

          <span className="text-sm text-slate-600 dark:text-slate-300">
            {language === "en" ? "Page" : "ପୃଷ୍ଠା"} {pagination.page}{" "}
            {language === "en" ? "of" : "/"} {pagination.totalPages}
          </span>

          <button
            type="button"
            disabled={page >= pagination.totalPages}
            onClick={() => setPage((current) => current + 1)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:text-slate-200"
          >
            {language === "en" ? "Next" : "ପରବର୍ତ୍ତୀ"}
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
