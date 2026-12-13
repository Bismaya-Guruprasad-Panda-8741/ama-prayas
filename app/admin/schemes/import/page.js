
"use client";

import { useEffect, useState } from "react";

const CATEGORY_INFO = {
  education: {
    en: "Education",
    or: "ଶିକ୍ଷା",
  },
  pension: {
    en: "Pension",
    or: "ପେନ୍‌ସନ୍",
  },
  "social-security": {
    en: "Social Security",
    or: "ସାମାଜିକ ସୁରକ୍ଷା",
  },
  "food-security": {
    en: "Food Security",
    or: "ଖାଦ୍ୟ ସୁରକ୍ଷା",
  },
};

function cleanText(value) {
  if (typeof value !== "string") return "";
  if (/translation pending|pending official/i.test(value)) return "";
  return value.trim();
}

function localized(value) {
  return {
    en: cleanText(value?.en),
    or: cleanText(value?.or),
  };
}

function mapScheme(scheme, categoryId) {
  const eligibility = cleanText(scheme.eligibilitySummary);
  const benefit = cleanText(scheme.benefitSummary);

  const descriptionParts = [
    eligibility && `Eligibility information: ${eligibility}`,
    benefit && `Benefit information: ${benefit}`,
    scheme.academicYear && `Academic year reference: ${scheme.academicYear}`,
    scheme.portalStatus && `Portal status: ${scheme.portalStatus}`,
    scheme.importNote && `Import note: ${scheme.importNote}`,
  ].filter(Boolean);

  return {
    schemeCode: scheme.schemeCode,
    name: localized(scheme.name),
    shortDescription: {
      en: eligibility || benefit || scheme.name?.en || "Details pending verification.",
      or: "",
    },
    description: {
      en: descriptionParts.join("\n\n") || "Official scheme details require verification.",
      or: "",
    },
    category: categoryId,
    governmentLevel: scheme.governmentLevel,
    department: localized(scheme.department),
    benefits: [],
    eligibility: {
      logic: "AND",
      rules: [],
      additionalNotes: {
        en: eligibility || "Exact eligibility rules require official verification.",
        or: "",
      },
    },
    documentsRequired: [],
    applicationProcess: [],
    officialLinks: (scheme.officialLinks || [])
      .filter((link) => {
        try {
          return ["http:", "https:"].includes(new URL(link.url).protocol);
        } catch {
          return false;
        }
      })
      .map((link) => ({
        title: link.title || "Official source",
        url: link.url,
        type: "other",
      })),
    verification: {
      notes:
        scheme.verification?.verificationNote ||
        scheme.importNote ||
        "Imported from research catalog. Official verification pending.",
    },
  };
}

export default function SchemeImportPage() {
  const [categories, setCategories] = useState([]);
  const [schemes, setSchemes] = useState([]);
  const [results, setResults] = useState([]);
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [importing, setImporting] = useState(false);

  async function loadCategories() {
    const response = await fetch("/api/categories");
    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Categories load nahi hui.");
    }

    setCategories(result.data?.categories || []);
  }

  useEffect(() => {
    let cancelled = false;

    async function fetchCategories() {
      try {
        const response = await fetch("/api/categories");
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Categories load nahi hui.");
        }

        if (!cancelled) {
          setCategories(result.data?.categories || []);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchCategories();

    return () => {
      cancelled = true;
    };
  }, []);

  function handleFileChange(event) {
    const file = event.target.files?.[0];

    setSchemes([]);
    setResults([]);
    setError("");
    setFileName("");

    if (!file) return;

    try {
      if (!file.name.toLowerCase().endsWith(".json")) {
        throw new Error("Please select a JSON file.");
      }

      const parsed = JSON.parse(event.target.files[0] ? "" : "[]");
    } catch {
      // JSON is read asynchronously below.
    }

    file.text()
      .then((text) => {
        const parsed = JSON.parse(text);

        const normalizeCategory = (category) => {
          const normalized = String(category || "").replaceAll("_", "-");
          return normalized;
        };
        const records = Array.isArray(parsed)
          ? parsed
          : parsed.records;
        records.forEach((scheme) => {
          scheme.category = String(scheme.category || "").replaceAll("_", "-");
        });

        records.forEach((scheme) => {
          scheme.category = normalizeCategory(scheme.category);
        });

        if (!Array.isArray(records) || records.length === 0) {
          throw new Error("JSON must contain a non-empty records array.");
        }

        const codes = new Set();

        for (const scheme of records) {
          const code = String(scheme.schemeCode || "").trim().toUpperCase();

          if (
            !code ||
            !scheme.name?.en ||
            !["central", "state"].includes(scheme.governmentLevel) ||
            !CATEGORY_INFO[scheme.category]
          ) {
            throw new Error(
              `Invalid scheme data or unsupported category: ${code || "unknown"}`
            );
          }

          if (codes.has(code)) {
            throw new Error(`Duplicate scheme code: ${code}`);
          }

          codes.add(code);
        }

        setSchemes(records);
        setFileName(file.name);
      })
      .catch((err) => setError(err.message || "Invalid JSON file."));

    event.target.value = "";
  }

  async function getOrCreateCategory(slug, currentCategories) {
    const existing = currentCategories.find(
      (category) => category.slug === slug
    );

    if (existing) return existing.id;

    const info = CATEGORY_INFO[slug];

    if (!info) {
      throw new Error(`Unsupported category: ${slug}`);
    }

    const response = await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: info,
        slug,
        description: {
          en: `${info.en} government schemes`,
          or: "",
        },
      }),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(
        `Category ${slug}: ${result.message || "Creation failed"}`
      );
    }

    return result.data.category.id;
  }

  async function handleImport() {
    if (!schemes.length || importing) return;

    setImporting(true);
    setError("");
    setResults([]);

    const importResults = [];
    const categoryIds = {};

    try {
      const response = await fetch("/api/categories");
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error("Could not reload categories.");
      }

      const currentCategories = result.data.categories || [];

      for (const slug of [...new Set(schemes.map((s) => s.category))]) {
        categoryIds[slug] = await getOrCreateCategory(
          slug,
          currentCategories
        );
      }

      for (const scheme of schemes) {
        try {
          const payload = mapScheme(
            scheme,
            categoryIds[scheme.category]
          );

          const response = await fetch("/api/schemes", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });

          const result = await response.json();

          importResults.push({
            schemeCode: scheme.schemeCode,
            success: response.ok && result.success,
            skipped: response.status === 409,
            message:
              response.status === 409
                ? "Already exists — safely skipped."
                : result.message || "Unknown response",
          });
        } catch (err) {
          importResults.push({
            schemeCode: scheme.schemeCode,
            success: false,
            message: err.message,
          });
        }

        setResults([...importResults]);
      }

      await loadCategories();
    } catch (err) {
      setError(err.message);
    } finally {
      setImporting(false);
    }
  }

  const successCount = results.filter((r) => r.success).length;
  const failureCount = results.filter((r) => !r.success).length;

  const categoryCounts = schemes.reduce((counts, scheme) => {
    counts[scheme.category] = (counts[scheme.category] || 0) + 1;
    return counts;
  }, {});

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold">Import Government Schemes</h1>
        <p className="mt-2 text-sm text-gray-600">
          Import research catalog JSON. Imported schemes remain Draft
          and unverified until official verification.
        </p>
      </div>

      <section className="space-y-3 rounded-xl border p-5">
        <h2 className="font-semibold">1. Select research JSON</h2>
        <input
          type="file"
          accept=".json,application/json"
          onChange={handleFileChange}
          disabled={importing}
          className="block w-full rounded-lg border p-3"
        />
        {fileName && (
          <p className="text-sm text-green-700">Selected: {fileName}</p>
        )}
      </section>

      {loading ? (
        <p>Loading categories...</p>
      ) : (
        <section className="space-y-3 rounded-xl border p-5">
          <h2 className="font-semibold">2. Category mapping</h2>
          {Object.entries(CATEGORY_INFO).map(([slug, info]) => (
            <div key={slug} className="flex justify-between border-b py-2 text-sm">
              <span>{info.en} ({slug})</span>
              <span>
                {categories.some((c) => c.slug === slug)
                  ? "Existing"
                  : "Will be created"}
              </span>
            </div>
          ))}
        </section>
      )}

      {schemes.length > 0 && (
        <section className="space-y-3 rounded-xl border p-5">
          <h2 className="font-semibold">
            3. Preview ({schemes.length} schemes)
          </h2>

          {Object.entries(categoryCounts).map(([slug, count]) => (
            <p key={slug} className="text-sm">
              {CATEGORY_INFO[slug]?.en}: {count}
            </p>
          ))}

          <p className="text-sm text-amber-700">
            All records will be Draft and unverified.
          </p>

          <button
            type="button"
            onClick={handleImport}
            disabled={importing || loading}
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white disabled:opacity-50"
          >
            {importing ? "Importing..." : "Import All Schemes"}
          </button>
        </section>
      )}

      {error && (
        <div className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {results.length > 0 && (
        <section className="space-y-3 rounded-xl border p-5">
          <h2 className="font-semibold">4. Import results</h2>
          <p className="text-sm">
            Successful: {successCount} | Failed / skipped: {failureCount}
          </p>

          {results.map((item) => (
            <div key={item.schemeCode} className="rounded-lg border p-3 text-sm">
              <strong>
                {item.success
                  ? "Imported"
                  : item.skipped
                    ? "Skipped"
                    : "Failed"}: {item.schemeCode}
              </strong>
              <p>{item.message}</p>
            </div>
          ))}

          {!importing && results.length === schemes.length && (
            <p className="font-semibold">
              Import process completed.
            </p>
          )}
        </section>
      )}
    </main>
  );
}


