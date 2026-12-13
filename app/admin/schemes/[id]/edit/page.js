
"use client";

import { Suspense, use, useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  ShieldCheck,
  AlertCircle,
  Loader2,
  Globe,
  FileText,
  Languages,
  Building2,
  BookOpen,
  ClipboardList,
  Gift,
  RefreshCw,
} from "lucide-react";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-400/10 dark:border-slate-600 dark:bg-[#0B1727] dark:text-white";

const labelClass =
  "mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200";

const emptyLocalized = { en: "", or: "" };

function Field({ label, children }) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      {children}
    </div>
  );
}

function BilingualField({ label, value = {}, onChange, multiline = false }) {
  const Element = multiline ? "textarea" : "input";

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {["en", "or"].map((language) => (
        <Field
          key={language}
          label={`${label} (${language === "en" ? "English" : "Odia"})`}
        >
          <Element
            className={`${inputClass} ${multiline ? "min-h-28 resize-y" : ""}`}
            value={value?.[language] || ""}
            onChange={(e) =>
              onChange({ ...value, [language]: e.target.value })
            }
            placeholder={
              language === "en"
                ? `Enter ${label.toLowerCase()} in English`
                : "ଓଡ଼ିଆରେ ଲେଖନ୍ତୁ"
            }
            rows={multiline ? 4 : undefined}
          />
        </Field>
      ))}
    </div>
  );
}

function Section({ icon: Icon, title, description, children }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-[#16263A]">
      <div className="flex items-center gap-3 border-b border-slate-100 p-5 dark:border-slate-700">
        <div className="rounded-xl bg-orange-50 p-3 text-orange-600 dark:bg-orange-950/40">
          <Icon size={20} />
        </div>
        <div>
          <h2 className="font-bold text-[#1B365D] dark:text-white">
            {title}
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {description}
          </p>
        </div>
      </div>
      <div className="space-y-5 p-5 sm:p-7">{children}</div>
    </section>
  );
}

function JsonEditor({ label, value, onChange, help }) {
  return (
    <Field label={label}>
      <textarea
        className={`${inputClass} min-h-48 resize-y font-mono text-xs`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        spellCheck={false}
      />
      {help && (
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          {help}
        </p>
      )}
    </Field>
  );
}

const defaultScheme = {
  schemeCode: "",
  name: { ...emptyLocalized },
  shortDescription: { ...emptyLocalized },
  description: { ...emptyLocalized },
  category: "",
  governmentLevel: "state",
  department: { ...emptyLocalized },
  benefits: [],
  eligibility: {
    logic: "AND",
    rules: [],
    additionalNotes: { ...emptyLocalized },
  },
  documentsRequired: [],
  applicationProcess: [],
  officialLinks: [],
  status: "draft",
  verification: {
    isVerified: false,
    notes: "",
    verifiedAt: null,
    lastCheckedAt: null,
  },
};

function toJson(value) {
  return JSON.stringify(value ?? [], null, 2);
}

function EditSchemeContent({ params }) {
  const { id } = use(params);
  const router = useRouter();

  const [scheme, setScheme] = useState(defaultScheme);
  const [jsonFields, setJsonFields] = useState({
    benefits: "[]",
    eligibility: JSON.stringify(defaultScheme.eligibility, null, 2),
    documentsRequired: "[]",
    applicationProcess: "[]",
    officialLinks: "[]",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadScheme = useCallback(async () => {
    if (!id) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`/api/schemes/${id}`, {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load scheme.");
      }

      const data = result.data.scheme;

      const normalized = {
        ...defaultScheme,
        ...data,
        category:
          typeof data.category === "object"
            ? data.category?._id || ""
            : data.category || "",
        name: { ...emptyLocalized, ...data.name },
        shortDescription: {
          ...emptyLocalized,
          ...data.shortDescription,
        },
        description: { ...emptyLocalized, ...data.description },
        department: { ...emptyLocalized, ...data.department },
        benefits: data.benefits || [],
        eligibility: {
          ...defaultScheme.eligibility,
          ...data.eligibility,
        },
        documentsRequired: data.documentsRequired || [],
        applicationProcess: data.applicationProcess || [],
        officialLinks: data.officialLinks || [],
        verification: {
          ...defaultScheme.verification,
          ...data.verification,
        },
      };

      setScheme(normalized);

      setJsonFields({
        benefits: toJson(normalized.benefits),
        eligibility: toJson(normalized.eligibility),
        documentsRequired: toJson(normalized.documentsRequired),
        applicationProcess: toJson(normalized.applicationProcess),
        officialLinks: toJson(normalized.officialLinks),
      });
    } catch (err) {
      setError(err.message || "Unable to load scheme.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadScheme();
    }, 0);

    return () => clearTimeout(timer);
  }, [loadScheme]);

  const updateField = (field, value) => {
    setScheme((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const updateJsonField = (field, value) => {
    setJsonFields((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const buildPayload = () => {
    let parsed = {};

    for (const field of Object.keys(jsonFields)) {
      try {
        parsed[field] = JSON.parse(jsonFields[field]);
      } catch {
        throw new Error(`${field} contains invalid JSON. Please correct it.`);
      }
    }

    if (!Array.isArray(parsed.benefits)) {
      throw new Error("Benefits must be a JSON array.");
    }

    if (!Array.isArray(parsed.documentsRequired)) {
      throw new Error("Required documents must be a JSON array.");
    }

    if (!Array.isArray(parsed.applicationProcess)) {
      throw new Error("Application process must be a JSON array.");
    }

    if (!Array.isArray(parsed.officialLinks)) {
      throw new Error("Official links must be a JSON array.");
    }

    if (
      !parsed.eligibility ||
      typeof parsed.eligibility !== "object" ||
      !Array.isArray(parsed.eligibility.rules)
    ) {
      throw new Error("Eligibility must contain a rules array.");
    }

    return {
      schemeCode: scheme.schemeCode,
      name: scheme.name,
      shortDescription: scheme.shortDescription,
      description: scheme.description,
      category: scheme.category,
      governmentLevel: scheme.governmentLevel,
      department: scheme.department,
      benefits: parsed.benefits,
      eligibility: parsed.eligibility,
      documentsRequired: parsed.documentsRequired,
      applicationProcess: parsed.applicationProcess,
      officialLinks: parsed.officialLinks,
    };
  };

  const sendUpdate = async (payload, successMessage) => {
    const response = await fetch(`/api/schemes/${id}`, {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Update failed.");
    }

    setMessage(successMessage);
    await loadScheme();
  };

  const handleSave = async () => {
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const payload = buildPayload();
      payload.status = "draft";

      await sendUpdate(
        payload,
        "Scheme saved as Draft. Previous verification is no longer valid."
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleVerify = async () => {
    setVerifying(true);
    setError("");
    setMessage("");

    try {
      const notes = scheme.verification?.notes?.trim() || "";

      if (notes.length < 10) {
        throw new Error(
          "Add verification notes of at least 10 characters."
        );
      }

      const payload = buildPayload();

      const links = payload.officialLinks;
      const hasVerifiedSource = links.some(
        (link) =>
          link.isVerified === true &&
          typeof link.url === "string" &&
          link.url.startsWith("https://")
      );

      if (!hasVerifiedSource) {
        throw new Error(
          "Mark at least one HTTPS official source as isVerified: true in Official Links."
        );
      }

      payload.status = "draft";
      payload.verification = {
        isVerified: true,
        notes,
      };

      await sendUpdate(
        payload,
        "Verification request submitted successfully."
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setVerifying(false);
    }
  };

  const handlePublish = async () => {
    if (!scheme.verification?.isVerified) {
      setError("Verify the scheme before publishing.");
      return;
    }

    if (!window.confirm("Are you sure you want to publish this scheme?")) {
      return;
    }

    setPublishing(true);
    setError("");
    setMessage("");

    try {
      await sendUpdate(
        { status: "published" },
        "Scheme published successfully."
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setPublishing(false);
    }
  };

  const handleArchive = async () => {
    if (!window.confirm("Archive this scheme?")) return;

    setSaving(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch(`/api/schemes/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Archive failed.");
      }

      router.push("/admin/schemes");
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F4F7FB] dark:bg-[#0B1727]">
        <div className="flex items-center gap-3 text-sm font-semibold text-slate-600 dark:text-slate-200">
          <Loader2 className="animate-spin" size={22} />
          Loading scheme details...
        </div>
      </main>
    );
  }

  if (error && !scheme.schemeCode) {
    return (
      <main className="min-h-screen bg-[#F4F7FB] p-6 dark:bg-[#0B1727]">
        <div className="mx-auto max-w-3xl rounded-2xl border border-red-200 bg-white p-6 dark:border-red-900 dark:bg-[#16263A]">
          <p className="font-bold text-red-600">Unable to load scheme</p>
          <p className="mt-2 text-sm">{error}</p>
          <button
            onClick={() => router.push("/admin/schemes")}
            className="mt-5 rounded-xl bg-[#1B365D] px-5 py-3 text-sm font-bold text-white"
          >
            Back to Schemes
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F4F7FB] px-4 py-6 text-slate-800 dark:bg-[#0B1727] dark:text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => router.push("/admin/schemes")}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold dark:border-slate-700 dark:bg-[#16263A]"
          >
            <ArrowLeft size={17} />
            Back to Schemes
          </button>

          <button
            onClick={loadScheme}
            className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600"
          >
            <RefreshCw size={15} />
            Reload
          </button>
        </div>

        <section className="rounded-3xl bg-gradient-to-br from-[#102A43] via-[#1B365D] to-[#244D70] p-6 text-white shadow-xl sm:p-9">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="mb-3 text-xs font-semibold text-orange-200">
                AMA PRAYAS · ADMIN PORTAL
              </p>
              <h1 className="text-3xl font-extrabold">Edit Scheme</h1>
              <p className="mt-3 text-sm text-blue-100">
                Manage scheme details, official sources and verification.
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
              <p className="text-xs text-blue-100">Scheme Code</p>
              <p className="mt-1 break-all font-bold text-orange-200">
                {scheme.schemeCode}
              </p>
              <span className="mt-3 inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase">
                {scheme.status}
              </span>
            </div>
          </div>
        </section>

        {error && (
          <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-200">
            <AlertCircle size={19} className="shrink-0" />
            {error}
          </div>
        )}

        {message && (
          <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800 dark:border-green-900 dark:bg-green-950/30 dark:text-green-200">
            {message}
          </div>
        )}

        <Section
          icon={FileText}
          title="Basic Details"
          description="Edit the scheme identification and classification."
        >
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Scheme Code">
              <input
                className={inputClass}
                value={scheme.schemeCode}
                onChange={(e) => updateField("schemeCode", e.target.value)}
              />
            </Field>

            <Field label="Government Level">
              <select
                className={inputClass}
                value={scheme.governmentLevel}
                onChange={(e) =>
                  updateField("governmentLevel", e.target.value)
                }
              >
                <option value="central">Central Government</option>
                <option value="state">State Government</option>
              </select>
            </Field>
          </div>

          <Field label="Category">
            <input
              className={`${inputClass} opacity-70`}
              value={
                typeof scheme.category === "object"
                  ? scheme.category?.name?.en || scheme.category?.slug || ""
                  : scheme.category
              }
              readOnly
            />
            <p className="mt-1 text-xs text-slate-500">
              Existing category is preserved. Change category from the scheme
              API only if required.
            </p>
          </Field>
        </Section>

        <Section
          icon={Languages}
          title="Scheme Name"
          description="English and Odia scheme names."
        >
          <BilingualField
            label="Scheme Name"
            value={scheme.name}
            onChange={(value) => updateField("name", value)}
          />
        </Section>

        <Section
          icon={BookOpen}
          title="Descriptions"
          description="Edit short and detailed scheme descriptions."
        >
          <BilingualField
            label="Short Description"
            value={scheme.shortDescription}
            onChange={(value) => updateField("shortDescription", value)}
            multiline
          />
          <BilingualField
            label="Detailed Description"
            value={scheme.description}
            onChange={(value) => updateField("description", value)}
            multiline
          />
        </Section>

        <Section
          icon={Building2}
          title="Responsible Department"
          description="Department responsible for the scheme."
        >
          <BilingualField
            label="Department"
            value={scheme.department}
            onChange={(value) => updateField("department", value)}
          />
        </Section>

        <Section
          icon={Gift}
          title="Benefits"
          description="Edit benefits as schema-compatible JSON."
        >
          <JsonEditor
            label="Benefits JSON"
            value={jsonFields.benefits}
            onChange={(value) => updateJsonField("benefits", value)}
            help='Each item: {"title":{"en":"","or":""},"description":{"en":"","or":""}}'
          />
        </Section>

        <Section
          icon={ShieldCheck}
          title="Eligibility"
          description="Eligibility logic, rules and additional notes."
        >
          <JsonEditor
            label="Eligibility JSON"
            value={jsonFields.eligibility}
            onChange={(value) => updateJsonField("eligibility", value)}
            help='Use logic "AND" or "OR", with a rules array. Preserve valid field and operator enum values.'
          />
        </Section>

        <Section
          icon={ClipboardList}
          title="Required Documents"
          description="Manage documents required from applicants."
        >
          <JsonEditor
            label="Documents JSON"
            value={jsonFields.documentsRequired}
            onChange={(value) =>
              updateJsonField("documentsRequired", value)
            }
            help='Each item: {"name":{"en":"","or":""},"description":{"en":"","or":""},"isMandatory":true}'
          />
        </Section>

        <Section
          icon={ClipboardList}
          title="Application Procedure"
          description="Manage the application steps."
        >
          <JsonEditor
            label="Application Process JSON"
            value={jsonFields.applicationProcess}
            onChange={(value) =>
              updateJsonField("applicationProcess", value)
            }
            help='Each item: {"stepNumber":1,"title":{"en":"","or":""},"description":{"en":"","or":""}}'
          />
        </Section>

        <Section
          icon={Globe}
          title="Official Sources"
          description="Review and manage official government links."
        >
          <JsonEditor
            label="Official Links JSON"
            value={jsonFields.officialLinks}
            onChange={(value) => updateJsonField("officialLinks", value)}
            help='Each item: {"title":"Official source","url":"https://...","type":"official_website","isVerified":false}. Set isVerified true only after checking the source.'
          />
        </Section>

        <Section
          icon={ShieldCheck}
          title="Verification"
          description="Record the admin's official-source review."
        >
          <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
            <p className="text-sm font-bold">
              Current verification:{" "}
              <span
                className={
                  scheme.verification?.isVerified
                    ? "text-green-600"
                    : "text-orange-600"
                }
              >
                {scheme.verification?.isVerified ? "Verified" : "Not verified"}
              </span>
            </p>
            {scheme.verification?.verifiedAt && (
              <p className="mt-2 text-xs text-slate-500">
                Last verified:{" "}
                {new Date(scheme.verification.verifiedAt).toLocaleString()}
              </p>
            )}
            {scheme.verification?.verifiedBy && (
              <p className="mt-1 break-all text-xs text-slate-500">
                Verified by: {String(scheme.verification.verifiedBy)}
              </p>
            )}
          </div>

          <Field label="Verification Notes (minimum 10 characters)">
            <textarea
              className={`${inputClass} min-h-28 resize-y`}
              value={scheme.verification?.notes || ""}
              onChange={(e) =>
                setScheme((previous) => ({
                  ...previous,
                  verification: {
                    ...previous.verification,
                    notes: e.target.value,
                  },
                }))
              }
              placeholder="Describe which official documents, guidelines and links you checked."
            />
          </Field>

          <p className="text-xs leading-relaxed text-slate-500">
            Only mark a source verified after manually checking that it is
            an authentic government source and that the scheme information
            matches the official guidelines.
          </p>
        </Section>

        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-[#16263A]">
          <button
            type="button"
            disabled={saving || verifying || publishing}
            onClick={handleSave}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B365D] px-5 py-3 text-sm font-bold text-white disabled:opacity-50"
          >
            {saving ? <Loader2 className="animate-spin" size={17} /> : <Save size={17} />}
            Save as Draft
          </button>

          <button
            type="button"
            disabled={saving || verifying || publishing}
            onClick={handleVerify}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-bold text-white disabled:opacity-50"
          >
            {verifying ? (
              <Loader2 className="animate-spin" size={17} />
            ) : (
              <ShieldCheck size={17} />
            )}
            Verify Scheme
          </button>

          <button
            type="button"
            disabled={
              !scheme.verification?.isVerified ||
              saving ||
              verifying ||
              publishing
            }
            onClick={handlePublish}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            {publishing ? (
              <Loader2 className="animate-spin" size={17} />
            ) : (
              <Globe size={17} />
            )}
            Publish Scheme
          </button>

          <button
            type="button"
            disabled={saving || verifying || publishing}
            onClick={handleArchive}
            className="rounded-xl border border-red-200 px-5 py-3 text-sm font-bold text-red-600 disabled:opacity-50"
          >
            Archive Scheme
          </button>

          <button
            type="button"
            onClick={() => router.push("/admin/schemes")}
            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 dark:border-slate-600 dark:text-slate-300"
          >
            Cancel
          </button>
        </div>

        <footer className="border-t border-slate-200 py-5 text-center text-xs text-slate-400 dark:border-slate-700">
          AMA PRAYAS · Admin Portal · Scheme Management
        </footer>
      </div>
    </main>
  );
}
export default function EditSchemePage({ params }) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#F4F7FB] dark:bg-[#0B1727]">
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-200">
            Loading scheme editor...
          </p>
        </main>
      }
    >
      <EditSchemeContent params={params} />
    </Suspense>
  );
}