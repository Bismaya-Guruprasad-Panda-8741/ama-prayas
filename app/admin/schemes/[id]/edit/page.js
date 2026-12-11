
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  FileText,
  Languages,
  Building2,
  Gift,
  ShieldCheck,
  ClipboardList,
  Globe,
  BookOpen,
  Plus,
  Trash2,
  Info,
  AlertCircle,
} from "lucide-react";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-400/10 dark:border-slate-600 dark:bg-[#0B1727] dark:text-white";

const labelClass =
  "mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200";

const socialCategoryOptions = [
  { value: "general", label: "General" },
  { value: "obc", label: "OBC" },
  { value: "st", label: "ST" },
  { value: "sc", label: "SC" },
];

function Field({ label, children }) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      {children}
    </div>
  );
}

function BilingualField({
  label,
  valueEn,
  valueOr,
  onChangeEn,
  onChangeOr,
  multiline = false,
}) {
  const Element = multiline ? "textarea" : "input";

  return (
    <div className="grid gap-5 md:grid-cols-2">
      <Field label={`${label} (English)`}>
        <Element
          className={`${inputClass} ${multiline ? "min-h-28 resize-y" : ""}`}
          value={valueEn}
          onChange={(e) => onChangeEn(e.target.value)}
          placeholder={`Enter ${label.toLowerCase()} in English`}
          rows={multiline ? 4 : undefined}
        />
      </Field>

      <Field label={`${label} (Odia)`}>
        <Element
          className={`${inputClass} ${multiline ? "min-h-28 resize-y" : ""}`}
          value={valueOr}
          onChange={(e) => onChangeOr(e.target.value)}
          placeholder="ଓଡ଼ିଆରେ ଲେଖନ୍ତୁ"
          rows={multiline ? 4 : undefined}
        />
      </Field>
    </div>
  );
}

function Section({ id, icon: Icon, title, description, children }) {
  return (
    <section
      id={id}
      className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-[#16263A]"
    >
      <div className="flex items-center gap-4 border-b border-slate-100 p-5 dark:border-slate-700">
        <div className="rounded-xl bg-orange-50 p-3 text-orange-600 dark:bg-orange-950/40 dark:text-orange-300">
          <Icon size={21} />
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

export default function EditSchemePage() {
  const router = useRouter();

  // Preview data only. This will be replaced by the API response later.
  const [form, setForm] = useState({
    code: "SCHEME-001",
    nameEn: "Sample Government Scheme",
    nameOr: "ନମୁନା ସରକାରୀ ଯୋଜନା",
    shortEn: "A sample scheme description for preview.",
    shortOr: "ଯୋଜନାର ଏକ ନମୁନା ବିବରଣୀ।",
    descriptionEn:
      "This is sample scheme information. Replace it with verified official information when editing a real scheme.",
    descriptionOr: "ଏହା ନମୁନା ଯୋଜନା ସୂଚନା।",
    departmentEn: "",
    departmentOr: "",
    level: "state",
    status: "draft",
  });

  const [benefits, setBenefits] = useState([
    { titleEn: "Sample Benefit", titleOr: "ନମୁନା ସୁବିଧା" },
  ]);

  const [rules, setRules] = useState([
    { field: "age", operator: "greaterThanOrEqual", value: "" },
  ]);

  const [eligibleSocialCategories, setEligibleSocialCategories] = useState(
    []
  );

  const [documents, setDocuments] = useState([
    { nameEn: "Identity Proof", nameOr: "ପରିଚୟ ପ୍ରମାଣ", mandatory: true },
  ]);

  const [steps, setSteps] = useState([
    { titleEn: "Sample Application Step", titleOr: "ନମୁନା ଆବେଦନ ପଦକ୍ଷେପ" },
  ]);

  const [sources, setSources] = useState([{ title: "", url: "" }]);

  const updateForm = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const updateArray = (setter, array, index, field, value) => {
    setter(
      array.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  };

  const removeArrayItem = (setter, array, index) => {
    setter(array.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    alert(
      "This is a UI preview. Saving will be enabled after backend API integration."
    );
  };

  const toggleSocialCategory = (categoryValue, checked) => {
    setEligibleSocialCategories((previous) =>
      checked
        ? [...previous, categoryValue]
        : previous.filter((item) => item !== categoryValue)
    );
  };

  return (
    <main className="min-h-screen bg-[#F4F7FB] px-4 py-6 text-slate-800 dark:bg-[#0B1727] dark:text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-7">
        {/* Top navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => router.push("/admin/schemes")}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:border-orange-300 hover:text-orange-600 dark:border-slate-700 dark:bg-[#16263A] dark:text-slate-300"
          >
            <ArrowLeft size={17} />
            Back to Schemes
          </button>

          <span className="text-xs font-semibold text-slate-400">
            Admin / Schemes / Edit Scheme
          </span>
        </div>

        {/* Hero */}
        <section className="rounded-3xl bg-gradient-to-br from-[#102A43] via-[#1B365D] to-[#244D70] p-6 text-white shadow-xl sm:p-9">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-orange-200">
                <FileText size={14} />
                AMA PRAYAS · ADMIN PORTAL
              </div>

              <h1 className="text-3xl font-extrabold sm:text-4xl">
                Edit Scheme
              </h1>

              <p className="mt-3 text-sm text-blue-100">
                Update and review government scheme information.
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 sm:min-w-52">
              <p className="text-xs text-blue-100">Scheme ID</p>

              <p className="mt-1 break-all text-sm font-bold text-orange-200">
                Preview Mode
              </p>

              <span className="mt-3 inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                {form.status.toUpperCase()}
              </span>
            </div>
          </div>
        </section>

        {/* Preview warning */}
        <div className="flex items-start gap-3 rounded-2xl border border-orange-200 bg-orange-50 p-4 dark:border-orange-900 dark:bg-orange-950/30">
          <Info className="mt-0.5 shrink-0 text-orange-600" size={20} />

          <div>
            <p className="text-sm font-bold text-orange-900 dark:text-orange-200">
              Sample preview data
            </p>

            <p className="mt-1 text-xs leading-relaxed text-orange-800 dark:text-orange-100/80">
              This page currently displays sample information. It does not
              fetch or update a real scheme. API integration will connect
              this form to the database later.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Basic details */}
          <Section
            id="basic"
            icon={FileText}
            title="Basic Details"
            description="Edit the scheme identification and government classification."
          >
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Scheme Code">
                <input
                  className={inputClass}
                  value={form.code}
                  onChange={(e) => updateForm("code", e.target.value)}
                />
              </Field>

              <Field label="Government Level">
                <select
                  className={inputClass}
                  value={form.level}
                  onChange={(e) => updateForm("level", e.target.value)}
                >
                  <option value="central">Central Government</option>
                  <option value="state">State Government</option>
                </select>
              </Field>
            </div>
          </Section>

          {/* Name */}
          <Section
            id="name"
            icon={Languages}
            title="Scheme Name"
            description="Update the official name in English and Odia."
          >
            <BilingualField
              label="Scheme Name"
              valueEn={form.nameEn}
              valueOr={form.nameOr}
              onChangeEn={(v) => updateForm("nameEn", v)}
              onChangeOr={(v) => updateForm("nameOr", v)}
            />
          </Section>

          {/* Description */}
          <Section
            id="description"
            icon={BookOpen}
            title="Scheme Description"
            description="Edit the short and detailed scheme descriptions."
          >
            <BilingualField
              label="Short Description"
              valueEn={form.shortEn}
              valueOr={form.shortOr}
              onChangeEn={(v) => updateForm("shortEn", v)}
              onChangeOr={(v) => updateForm("shortOr", v)}
              multiline
            />

            <div className="border-t border-slate-100 pt-5 dark:border-slate-700">
              <BilingualField
                label="Detailed Description"
                valueEn={form.descriptionEn}
                valueOr={form.descriptionOr}
                onChangeEn={(v) => updateForm("descriptionEn", v)}
                onChangeOr={(v) => updateForm("descriptionOr", v)}
                multiline
              />
            </div>
          </Section>

          {/* Department */}
          <Section
            id="department"
            icon={Building2}
            title="Responsible Department"
            description="Update the department responsible for the scheme."
          >
            <BilingualField
              label="Department"
              valueEn={form.departmentEn}
              valueOr={form.departmentOr}
              onChangeEn={(v) => updateForm("departmentEn", v)}
              onChangeOr={(v) => updateForm("departmentOr", v)}
            />
          </Section>

          {/* Benefits */}
          <Section
            id="benefits"
            icon={Gift}
            title="Scheme Benefits"
            description="Edit or add the benefits offered by the scheme."
          >
            {benefits.map((item, index) => (
              <div
                key={index}
                className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-[#0B1727]"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold">Benefit {index + 1}</p>

                  <button
                    type="button"
                    onClick={() =>
                      removeArrayItem(setBenefits, benefits, index)
                    }
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <BilingualField
                  label="Benefit Title"
                  valueEn={item.titleEn}
                  valueOr={item.titleOr}
                  onChangeEn={(v) =>
                    updateArray(setBenefits, benefits, index, "titleEn", v)
                  }
                  onChangeOr={(v) =>
                    updateArray(setBenefits, benefits, index, "titleOr", v)
                  }
                />
              </div>
            ))}

            <button
              type="button"
              onClick={() =>
                setBenefits([...benefits, { titleEn: "", titleOr: "" }])
              }
              className="inline-flex items-center gap-2 rounded-xl border border-dashed border-orange-300 bg-orange-50 px-4 py-3 text-sm font-bold text-orange-700 hover:bg-orange-100 dark:border-orange-800 dark:bg-orange-950/30 dark:text-orange-300"
            >
              <Plus size={17} />
              Add Benefit
            </button>
          </Section>

          {/* Eligibility */}
          <Section
            id="eligibility"
            icon={ShieldCheck}
            title="Eligibility Rules"
            description="Edit the conditions applicants must satisfy."
          >
            {/* Eligible Social Categories */}
            <div className="rounded-xl border border-orange-200 bg-orange-50/50 p-5 dark:border-orange-900 dark:bg-orange-950/20">
              <h3 className="mb-2 font-semibold text-[#1B365D] dark:text-white">
                Eligible Social Categories
              </h3>

              <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
                Select the social categories eligible under the official scheme
                guidelines.
              </p>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {socialCategoryOptions.map((category) => (
                  <label
                    key={category.value}
                    className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white p-3 text-sm font-medium dark:border-slate-600 dark:bg-[#16263A]"
                  >
                    <input
                      type="checkbox"
                      checked={eligibleSocialCategories.includes(
                        category.value
                      )}
                      onChange={(e) =>
                        toggleSocialCategory(
                          category.value,
                          e.target.checked
                        )
                      }
                      className="h-4 w-4 accent-orange-500"
                    />

                    {category.label}
                  </label>
                ))}
              </div>
            </div>

            {/* Eligibility Rules */}
            {rules.map((item, index) => (
              <div
                key={index}
                className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-[#0B1727]"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold">Rule {index + 1}</p>

                  <button
                    type="button"
                    onClick={() => removeArrayItem(setRules, rules, index)}
                    className="text-red-500"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <Field label="Applicant Field">
                    <select
                      className={inputClass}
                      value={item.field}
                      onChange={(e) =>
                        updateArray(
                          setRules,
                          rules,
                          index,
                          "field",
                          e.target.value
                        )
                      }
                    >
                      {[
                        "age",
                        "annualIncome",
                        "gender",
                        "category",
                        "occupation",
                        "isStudent",
                        "district",
                        "isFarmer",
                        "disabilityStatus",
                      ].map((field) => (
                        <option key={field} value={field}>
                          {field}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Operator">
                    <select
                      className={inputClass}
                      value={item.operator}
                      onChange={(e) =>
                        updateArray(
                          setRules,
                          rules,
                          index,
                          "operator",
                          e.target.value
                        )
                      }
                    >
                      {[
                        "equals",
                        "notEquals",
                        "greaterThan",
                        "greaterThanOrEqual",
                        "lessThan",
                        "lessThanOrEqual",
                        "in",
                        "notIn",
                      ].map((operator) => (
                        <option key={operator} value={operator}>
                          {operator}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Value">
                    <input
                      className={inputClass}
                      value={item.value}
                      onChange={(e) =>
                        updateArray(
                          setRules,
                          rules,
                          index,
                          "value",
                          e.target.value
                        )
                      }
                      placeholder="Enter value"
                    />
                  </Field>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={() =>
                setRules([
                  ...rules,
                  { field: "age", operator: "equals", value: "" },
                ])
              }
              className="inline-flex items-center gap-2 rounded-xl border border-dashed border-orange-300 bg-orange-50 px-4 py-3 text-sm font-bold text-orange-700 dark:border-orange-800 dark:bg-orange-950/30 dark:text-orange-300"
            >
              <Plus size={17} />
              Add Eligibility Rule
            </button>
          </Section>

          {/* Documents */}
          <Section
            id="documents"
            icon={ClipboardList}
            title="Required Documents"
            description="Manage the documents applicants need to provide."
          >
            {documents.map((item, index) => (
              <div
                key={index}
                className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-[#0B1727]"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold">Document {index + 1}</p>

                  <button
                    type="button"
                    onClick={() =>
                      removeArrayItem(setDocuments, documents, index)
                    }
                    className="text-red-500"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <BilingualField
                  label="Document Name"
                  valueEn={item.nameEn}
                  valueOr={item.nameOr}
                  onChangeEn={(v) =>
                    updateArray(setDocuments, documents, index, "nameEn", v)
                  }
                  onChangeOr={(v) =>
                    updateArray(setDocuments, documents, index, "nameOr", v)
                  }
                />

                <label className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={item.mandatory}
                    onChange={(e) =>
                      updateArray(
                        setDocuments,
                        documents,
                        index,
                        "mandatory",
                        e.target.checked
                      )
                    }
                    className="h-4 w-4 accent-orange-500"
                  />

                  Mandatory document
                </label>
              </div>
            ))}

            <button
              type="button"
              onClick={() =>
                setDocuments([
                  ...documents,
                  { nameEn: "", nameOr: "", mandatory: true },
                ])
              }
              className="inline-flex items-center gap-2 rounded-xl border border-dashed border-orange-300 bg-orange-50 px-4 py-3 text-sm font-bold text-orange-700 dark:border-orange-800 dark:bg-orange-950/30 dark:text-orange-300"
            >
              <Plus size={17} />
              Add Document
            </button>
          </Section>

          {/* Application steps */}
          <Section
            id="procedure"
            icon={ClipboardList}
            title="Application Procedure"
            description="Edit the steps citizens should follow to apply."
          >
            {steps.map((item, index) => (
              <div
                key={index}
                className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-[#0B1727]"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold">Step {index + 1}</p>

                  <button
                    type="button"
                    onClick={() => removeArrayItem(setSteps, steps, index)}
                    className="text-red-500"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <BilingualField
                  label="Step Title"
                  valueEn={item.titleEn}
                  valueOr={item.titleOr}
                  onChangeEn={(v) =>
                    updateArray(setSteps, steps, index, "titleEn", v)
                  }
                  onChangeOr={(v) =>
                    updateArray(setSteps, steps, index, "titleOr", v)
                  }
                />
              </div>
            ))}

            <button
              type="button"
              onClick={() =>
                setSteps([
                  ...steps,
                  { titleEn: "", titleOr: "" },
                ])
              }
              className="inline-flex items-center gap-2 rounded-xl border border-dashed border-orange-300 bg-orange-50 px-4 py-3 text-sm font-bold text-orange-700 dark:border-orange-800 dark:bg-orange-950/30 dark:text-orange-300"
            >
              <Plus size={17} />
              Add Application Step
            </button>
          </Section>

          {/* Sources */}
          <Section
            id="sources"
            icon={Globe}
            title="Official Sources"
            description="Update the official government links for this scheme."
          >
            {sources.map((item, index) => (
              <div
                key={index}
                className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-[#0B1727]"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold">Source {index + 1}</p>

                  <button
                    type="button"
                    onClick={() =>
                      removeArrayItem(setSources, sources, index)
                    }
                    className="text-red-500"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <Field label="Source Title">
                  <input
                    className={inputClass}
                    value={item.title}
                    onChange={(e) =>
                      updateArray(
                        setSources,
                        sources,
                        index,
                        "title",
                        e.target.value
                      )
                    }
                    placeholder="Official government website"
                  />
                </Field>

                <Field label="Official URL">
                  <input
                    type="url"
                    className={inputClass}
                    value={item.url}
                    onChange={(e) =>
                      updateArray(
                        setSources,
                        sources,
                        index,
                        "url",
                        e.target.value
                      )
                    }
                    placeholder="https://example.gov.in"
                  />
                </Field>
              </div>
            ))}

            <button
              type="button"
              onClick={() =>
                setSources([...sources, { title: "", url: "" }])
              }
              className="inline-flex items-center gap-2 rounded-xl border border-dashed border-orange-300 bg-orange-50 px-4 py-3 text-sm font-bold text-orange-700 dark:border-orange-800 dark:bg-orange-950/30 dark:text-orange-300"
            >
              <Plus size={17} />
              Add Official Source
            </button>
          </Section>

          {/* Status */}
          <Section
            id="status"
            icon={ShieldCheck}
            title="Scheme Status"
            description="Review the current publishing status."
          >
            <Field label="Status">
              <select
                className={inputClass}
                value={form.status}
                onChange={(e) => updateForm("status", e.target.value)}
              >
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
                <option value="published" disabled>
                  Published (backend verification required)
                </option>
              </select>
            </Field>

            <div className="flex items-start gap-3 rounded-xl bg-orange-50 p-4 dark:bg-orange-950/30">
              <AlertCircle
                className="mt-0.5 shrink-0 text-orange-600"
                size={19}
              />

              <p className="text-xs leading-relaxed text-orange-800 dark:text-orange-200">
                Publishing and archiving actions will be connected to the
                backend with proper authorization during integration.
              </p>
            </div>
          </Section>

          {/* Actions */}
          <div className="flex flex-col-reverse justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row dark:border-slate-700 dark:bg-[#16263A]">
            <button
              type="button"
              onClick={() => router.push("/admin/schemes")}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <ArrowLeft size={16} />
              Cancel
            </button>

            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B365D] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#102A43]"
            >
              <Save size={17} />
              Save Changes
            </button>
          </div>
        </div>

        <footer className="border-t border-slate-200 py-5 text-center text-xs text-slate-400 dark:border-slate-700">
          AMA PRAYAS · Admin Portal · Scheme Management
        </footer>
      </div>
    </main>
  );
}
