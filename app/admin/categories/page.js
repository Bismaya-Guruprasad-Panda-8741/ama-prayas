
"use client";

import { useMemo, useState } from "react";
import {
  FolderOpen,
  Plus,
  Search,
  Pencil,
  Power,
  X,
  Languages,
  Tags,
} from "lucide-react";

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    nameEn: "",
    nameOr: "",
    slug: "",
    descriptionEn: "",
    descriptionOr: "",
    isActive: true,
  };

  const [form, setForm] = useState(emptyForm);

  const filteredCategories = useMemo(() => {
    return categories.filter((category) =>
      `${category.nameEn} ${category.nameOr} ${category.slug}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [categories, search]);

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const createSlug = (value) => {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  };

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (category) => {
    setEditingId(category.id);
    setForm({
      nameEn: category.nameEn,
      nameOr: category.nameOr,
      slug: category.slug,
      descriptionEn: category.descriptionEn,
      descriptionOr: category.descriptionOr,
      isActive: category.isActive,
    });
    setShowForm(true);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.nameEn.trim() || !form.nameOr.trim() || !form.slug.trim()) {
      return;
    }

    if (editingId) {
      setCategories((previous) =>
        previous.map((category) =>
          category.id === editingId
            ? { ...form, id: editingId }
            : category
        )
      );
    } else {
      setCategories((previous) => [
        ...previous,
        {
          ...form,
          id: Date.now().toString(),
        },
      ]);
    }

    setShowForm(false);
    setForm(emptyForm);
    setEditingId(null);
  };

  const toggleStatus = (id) => {
    setCategories((previous) =>
      previous.map((category) =>
        category.id === id
          ? { ...category, isActive: !category.isActive }
          : category
      )
    );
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

          <button
            onClick={openAddForm}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#FF9933] px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-orange-600"
          >
            <Plus size={19} />
            Add Category
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-7 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-[#16263A]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#64748B] dark:text-slate-400">
                  Total Categories
                </p>
                <p className="mt-2 text-3xl font-bold">
                  {categories.length}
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
                  {activeCount}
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
                {filteredCategories.map((category) => (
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
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          category.isActive
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {category.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => openEditForm(category)}
                          title="Edit category"
                          className="rounded-lg p-2 text-[#64748B] transition hover:bg-orange-50 hover:text-[#FF9933]"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() => toggleStatus(category.id)}
                          title="Change status"
                          className="rounded-lg p-2 text-[#64748B] transition hover:bg-green-50 hover:text-[#138808]"
                        >
                          <Power size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredCategories.length === 0 && (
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

        {/* Add / Edit Modal */}
        {showForm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
            <div className="my-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl dark:bg-[#16263A]">

              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold">
                    {editingId ? "Edit Category" : "Add New Category"}
                  </h2>
                  <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
                    Enter category details in both languages.
                  </p>
                </div>

                <button
                  onClick={() => setShowForm(false)}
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
                        slug: editingId
                          ? previous.slug
                          : createSlug(value),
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

                {/* Status */}
                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#E5EAF0] p-4 dark:border-slate-600">
                  <input
                    type="checkbox"
                    checked={form.isActive}
                    onChange={(event) =>
                      updateField("isActive", event.target.checked)
                    }
                    className="h-4 w-4 accent-[#138808]"
                  />
                  <span className="text-sm font-medium">
                    Category is active
                  </span>
                </label>

                {/* Buttons */}
                <div className="flex flex-col-reverse gap-3 border-t border-[#E5EAF0] pt-5 dark:border-slate-700 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="rounded-xl border border-[#E5EAF0] px-5 py-3 text-sm font-semibold hover:bg-gray-50 dark:border-slate-600 dark:hover:bg-slate-700"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="rounded-xl bg-[#FF9933] px-5 py-3 text-sm font-semibold text-white hover:bg-orange-600"
                  >
                    {editingId ? "Save Changes" : "Add Category"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <p className="mt-5 text-center text-xs text-[#64748B] dark:text-slate-500">
          Preview mode: category changes are temporary and are not saved to the database.
        </p>
      </div>
    </main>
  );
}
