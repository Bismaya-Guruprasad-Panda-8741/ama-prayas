
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  FolderOpen,
  Plus,
  Search,
  Pencil,
  Power,
  X,
  Languages,
  Tags,
  RefreshCw,
} from "lucide-react";

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const emptyForm = {
    nameEn: "",
    nameOr: "",
    slug: "",
    descriptionEn: "",
    descriptionOr: "",
  };

  const [form, setForm] = useState(emptyForm);

  // Fetch active categories from the database.
  const fetchCategories = useCallback(async () => {
    try {
      const response = await fetch("/api/categories", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      setError("");

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to load categories."
        );
      }

      const formattedCategories = (
        result.data?.categories || []
      ).map((category) => ({
        id: category.id,
        nameEn: category.name?.en || "",
        nameOr: category.name?.or || "",
        slug: category.slug || "",
        descriptionEn: category.description?.en || "",
        descriptionOr: category.description?.or || "",
        isActive: true,
      }));

      setCategories(formattedCategories);
    } catch (err) {
      setError(err.message || "Unable to load categories.");
    } finally {
      setLoading(false);
    }
  }, []);


  // Fetch categories when the page loads.
  useEffect(() => {
    let cancelled = false;

    async function loadCategories() {
      try {
        const response = await fetch("/api/categories", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Failed to load categories."
          );
        }

        const formattedCategories = (
          result.data?.categories || []
        ).map((category) => ({
          id: category.id,
          nameEn: category.name?.en || "",
          nameOr: category.name?.or || "",
          slug: category.slug || "",
          descriptionEn: category.description?.en || "",
          descriptionOr: category.description?.or || "",
          isActive: true,
        }));

        if (!cancelled) {
          setCategories(formattedCategories);
          setError("");
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unable to load categories.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadCategories();

    return () => {
      cancelled = true;
    };
  }, []);

  // Filter categories using the search field.
  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return categories;

    return categories.filter((category) =>
      `${category.nameEn} ${category.nameOr} ${category.slug}`
        .toLowerCase()
        .includes(query)
    );
  }, [categories, search]);

  // Update form fields.
  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // Generate URL-friendly slug.
  const createSlug = (value) => {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  };

  // Open category creation form.
  const openAddForm = () => {
    setForm(emptyForm);
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  // Close form.
  const closeForm = () => {
    if (saving) return;

    setShowForm(false);
    setForm(emptyForm);
  };

  // Create category through the backend API.
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (saving) return;

    if (
      !form.nameEn.trim() ||
      !form.nameOr.trim() ||
      !form.slug.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    const normalizedSlug = form.slug.trim().toLowerCase();

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(normalizedSlug)) {
      setError(
        "Slug must contain lowercase letters, numbers and hyphens only."
      );
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const response = await fetch("/api/categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          name: {
            en: form.nameEn.trim(),
            or: form.nameOr.trim(),
          },
          slug: normalizedSlug,
          description: {
            en: form.descriptionEn.trim(),
            or: form.descriptionOr.trim(),
          },
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to create category."
        );
      }

      setShowForm(false);
      setForm(emptyForm);
      setSuccess("Category created successfully!");

      // Refresh categories after successful creation.
      const refreshResponse = await fetch("/api/categories", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const refreshResult = await refreshResponse.json();

      if (!refreshResponse.ok || !refreshResult.success) {
        throw new Error(
          refreshResult.message || "Category created, but refresh failed."
        );
      }

      const refreshedCategories = (
        refreshResult.data?.categories || []
      ).map((category) => ({
        id: category.id,
        nameEn: category.name?.en || "",
        nameOr: category.name?.or || "",
        slug: category.slug || "",
        descriptionEn: category.description?.en || "",
        descriptionOr: category.description?.or || "",
        isActive: true,                                                     
      }));

      setCategories(refreshedCategories);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };


  const activeCount = categories.filter(
    (category) => category.isActive
  ).length;

  return (
    <main className="min-h-screen bg-[#F7F9FC] px-4 py-8 text-[#172B4D] dark:bg-[#0B1727] dark:text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-[#138808]">
              <FolderOpen size={17} />
              Admin Management
            </div>

            <h1 className="text-3xl font-bold tracking-tight">
              Categories
            </h1>

            <p className="mt-2 text-sm text-[#64748B] dark:text-slate-400">
              Manage government scheme categories in English and Odia.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={fetchCategories}
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-xl border border-[#E5EAF0] bg-white px-4 py-3 font-semibold text-[#1B365D] transition hover:bg-gray-50 disabled:opacity-50 dark:border-slate-700 dark:bg-[#16263A] dark:text-white"
            >
              <RefreshCw
                size={17}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <button
              type="button"
              onClick={openAddForm}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#FF9933] px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-orange-600"
            >
              <Plus size={19} />
              Add Category
            </button>
          </div>
        </div>

        {/* Success Message */}
        {success && (
          <div
            role="status"
            className="mb-5 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700"
          >
            {success}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div
            role="alert"
            className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <div className="flex items-center justify-between gap-3">
              <span>{error}</span>

              <button
                type="button"
                onClick={() => setError("")}
                aria-label="Dismiss error"
              >
                <X size={17} />
              </button>
            </div>
          </div>
        )}

        {/* Statistics */}
        <div className="mb-7 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-[#16263A]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#64748B] dark:text-slate-400">
                  Total Active Categories
                </p>
                <p className="mt-2 text-3xl font-bold">
                  {loading ? "..." : categories.length}
                </p>
              </div>

              <div className="rounded-xl bg-orange-50 p-3 text-[#FF9933]">
                <Tags size={25} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-[#16263A]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#64748B] dark:text-slate-400">
                  Active Categories
                </p>
                <p className="mt-2 text-3xl font-bold">
                  {loading ? "..." : activeCount}
                </p>
              </div>

              <div className="rounded-xl bg-green-50 p-3 text-[#138808]">
                <FolderOpen size={25} />
              </div>
            </div>
          </div>
        </div>

        {/* Categories Table */}
        <section className="overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white shadow-sm dark:border-slate-700 dark:bg-[#16263A]">

          <div className="flex flex-col justify-between gap-4 border-b border-[#E5EAF0] p-5 dark:border-slate-700 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold">
                All Categories
              </h2>

              <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
                View and manage your scheme categories.
              </p>
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search categories..."
                className="w-full rounded-xl border border-[#E5EAF0] bg-[#F7F9FC] py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#FF9933] dark:border-slate-600 dark:bg-[#0B1727]"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead className="bg-[#F7F9FC] text-xs uppercase tracking-wider text-[#64748B] dark:bg-[#0B1727] dark:text-slate-400">
                <tr>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Slug</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#E5EAF0] dark:divide-slate-700">
                {loading ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-6 py-12 text-center text-sm text-[#64748B]"
                    >
                      Loading categories...
                    </td>
                  </tr>
                ) : (
                  filteredCategories.map((category) => (
                    <tr key={category.id}>
                      <td className="px-6 py-5">
                        <p className="font-semibold">
                          {category.nameEn}
                        </p>

                        <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
                          {category.nameOr}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <span className="rounded-md bg-[#F7F9FC] px-2 py-1 text-sm text-[#64748B] dark:bg-[#0B1727]">
                          {category.slug}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                          Active
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            disabled
                            title="Editing requires the backend update API."
                            className="cursor-not-allowed rounded-lg p-2 text-gray-400 opacity-50"
                          >
                            <Pencil size={18} />
                          </button>

                          <button
                            type="button"
                            disabled
                            title="Changing status requires the backend update API."
                            className="cursor-not-allowed rounded-lg p-2 text-gray-400 opacity-50"
                          >
                            <Power size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {!loading && filteredCategories.length === 0 && (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-[#FF9933]">
                <FolderOpen size={30} />
              </div>

              <h3 className="text-lg font-semibold">
                {search ? "No categories found" : "No categories yet"}
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm text-[#64748B] dark:text-slate-400">
                {search
                  ? "Try searching with a different keyword."
                  : "Categories will appear here once they are added."}
              </p>

              {!search && (
                <button
                  type="button"
                  onClick={openAddForm}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#FF9933] px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
                >
                  <Plus size={17} />
                  Add First Category
                </button>
              )}
            </div>
          )}
        </section>

        {/* Add Category Modal */}
        {showForm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
            <div className="my-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl dark:bg-[#16263A]">

              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold">
                    Add New Category
                  </h2>

                  <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
                    Enter category details in both languages.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={closeForm}
                  disabled={saving}
                  className="rounded-lg p-2 text-[#64748B] hover:bg-gray-100 dark:hover:bg-slate-700"
                  aria-label="Close form"
                >
                  <X size={21} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

                {/* English Name */}
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Category Name (English) *
                  </label>

                  <input
                    required
                    value={form.nameEn}
                    onChange={(event) => {
                      const value = event.target.value;

                      setForm((previous) => ({
                        ...previous,
                        nameEn: value,
                        slug: createSlug(value),
                      }));
                    }}
                    placeholder="Enter English category name"
                    className="w-full rounded-xl border border-[#E5EAF0] bg-white px-4 py-3 text-sm outline-none focus:border-[#FF9933] dark:border-slate-600 dark:bg-[#0B1727]"
                  />
                </div>

                {/* Odia Name */}
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
                    <Languages size={16} />
                    Category Name (Odia) *
                  </label>

                  <input
                    required
                    value={form.nameOr}
                    onChange={(event) =>
                      updateField("nameOr", event.target.value)
                    }
                    placeholder="ଓଡ଼ିଆରେ ବର୍ଗର ନାମ ଲେଖନ୍ତୁ"
                    className="w-full rounded-xl border border-[#E5EAF0] bg-white px-4 py-3 text-sm outline-none focus:border-[#FF9933] dark:border-slate-600 dark:bg-[#0B1727]"
                  />
                </div>

                {/* Slug */}
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Category Slug *
                  </label>

                  <input
                    required
                    value={form.slug}
                    onChange={(event) =>
                      updateField("slug", createSlug(event.target.value))
                    }
                    placeholder="category-slug"
                    className="w-full rounded-xl border border-[#E5EAF0] bg-white px-4 py-3 text-sm outline-none focus:border-[#FF9933] dark:border-slate-600 dark:bg-[#0B1727]"
                  />

                  <p className="mt-1 text-xs text-[#64748B]">
                    A unique URL-friendly identifier.
                  </p>
                </div>

                {/* English Description */}
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Description (English)
                  </label>

                  <textarea
                    rows={3}
                    value={form.descriptionEn}
                    onChange={(event) =>
                      updateField("descriptionEn", event.target.value)
                    }
                    placeholder="Enter category description"
                    className="w-full resize-none rounded-xl border border-[#E5EAF0] bg-white px-4 py-3 text-sm outline-none focus:border-[#FF9933] dark:border-slate-600 dark:bg-[#0B1727]"
                  />
                </div>

                {/* Odia Description */}
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Description (Odia)
                  </label>

                  <textarea
                    rows={3}
                    value={form.descriptionOr}
                    onChange={(event) =>
                      updateField("descriptionOr", event.target.value)
                    }
                    placeholder="ଓଡ଼ିଆରେ ବର୍ଣ୍ଣନା ଲେଖନ୍ତୁ"
                    className="w-full resize-none rounded-xl border border-[#E5EAF0] bg-white px-4 py-3 text-sm outline-none focus:border-[#FF9933] dark:border-slate-600 dark:bg-[#0B1727]"
                  />
                </div>

                {/* Form Buttons */}
                <div className="flex flex-col-reverse gap-3 border-t border-[#E5EAF0] pt-5 dark:border-slate-700 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={closeForm}
                    disabled={saving}
                    className="rounded-xl border border-[#E5EAF0] px-5 py-3 text-sm font-semibold hover:bg-gray-50 disabled:opacity-50 dark:border-slate-600 dark:hover:bg-slate-700"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#FF9933] px-5 py-3 text-sm font-semibold text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {saving ? "Saving..." : "Add Category"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
