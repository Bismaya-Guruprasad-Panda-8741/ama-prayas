
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, Plus, Trash2, FileText, Languages, Building2,
  Gift, ShieldCheck, ClipboardList, Globe, BookOpen, Info,
  CheckCircle2, Circle, Save, Eye, ChevronRight, Sparkles,
  FileCheck2, ListChecks, ExternalLink, Layers3,
} from "lucide-react";

const eligibilityFields = [
  "age", "annualIncome", "gender", "category", "occupation",
  "isStudent", "district", "state", "isFarmer", "landHolding",
  "disabilityStatus", "maritalStatus",
];
const socialCategoryOptions = [
  { value: "general", label: "General" },
  { value: "obc", label: "OBC" },
  { value: "st", label: "ST" },
  { value: "sc", label: "SC" },
];

const operators = [
  "equals", "notEquals", "greaterThan", "greaterThanOrEqual",
  "lessThan", "lessThanOrEqual", "in", "notIn", "includes", "exists",
];

const sections = [
  { id: "basic", label: "Basic Details", icon: FileText },
  { id: "name", label: "Scheme Name", icon: Languages },
  { id: "description", label: "Description", icon: BookOpen },
  { id: "department", label: "Department", icon: Building2 },
  { id: "benefits", label: "Benefits", icon: Gift },
  { id: "eligibility", label: "Eligibility Rules", icon: ShieldCheck },
  { id: "documents", label: "Documents", icon: ClipboardList },
  { id: "procedure", label: "Application Steps", icon: ListChecks },
  { id: "sources", label: "Official Sources", icon: Globe },
  { id: "verification", label: "Verification", icon: FileCheck2 },
];

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-orange-400 focus:ring-4 focus:ring-orange-400/10 dark:border-slate-600 dark:bg-[#0B1727] dark:text-white dark:placeholder:text-slate-500 dark:hover:border-slate-500";

const labelClass =
  "mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200";

const initialBenefit = {
  titleEn: "", titleOr: "", descriptionEn: "", descriptionOr: "",
};

const initialRule = {
  field: "age",
  operator: "greaterThanOrEqual",
  value: "",
  required: true,
  descriptionEn: "",
  descriptionOr: "",
};

const initialDocument = {
  nameEn: "", nameOr: "", descriptionEn: "", descriptionOr: "",
  isMandatory: true,
};

const initialStep = {
  titleEn: "", titleOr: "", descriptionEn: "", descriptionOr: "",
};

const initialLink = {
  title: "", url: "", type: "official_website", isVerified: false,
};

function Section({ id, number, icon: Icon, title, description, children }) {
  return (
    <section
      id={id}
      className="scroll-mt-28 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:shadow-md dark:border-slate-700 dark:bg-[#16263A]"
    >
      <div className="flex items-start gap-4 border-b border-slate-100 px-5 py-5 sm:px-7 dark:border-slate-700">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600 dark:bg-orange-950/60 dark:text-orange-300">
          <Icon size={21} />
        </div>
        <div className="min-w-0 flex-1">
          <span className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-300">
            Section {number}
          </span>
          <h2 className="mt-1 text-lg font-bold text-[#1B365D] dark:text-white">
            {title}
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            {description}
          </p>
        </div>
      </div>
      <div className="space-y-6 p-5 sm:p-7">{children}</div>
    </section>
  );
}

function Field({ label, hint, children, className = "" }) {
  return (
    <div className={className}>
      <label className={labelClass}>{label}</label>
      {children}
      {hint && (
        <p className="mt-2 text-xs leading-relaxed text-slate-400 dark:text-slate-500">
          {hint}
        </p>
      )}
    </div>
  );
}

function BilingualFields({
  englishLabel = "English",
  odiaLabel = "Odia",
  englishValue = "",
  odiaValue = "",
  onEnglishChange,
  onOdiaChange,
  multiline = false,
  placeholder = "",
}) {
  const Element = multiline ? "textarea" : "input";

  return (
    <div className="grid gap-5 md:grid-cols-2">
      <Field label={englishLabel}>
        <div className="relative">
          <span className="pointer-events-none absolute left-3 top-3 text-[10px] font-bold uppercase tracking-wider text-blue-500">
            EN
          </span>
          <Element
            className={`${inputClass} ${multiline ? "min-h-28 resize-y pt-9" : "pl-12"}`}
            value={englishValue}
            onChange={(e) => onEnglishChange(e.target.value)}
            placeholder={placeholder || `Enter ${englishLabel.toLowerCase()}`}
            rows={multiline ? 4 : undefined}
          />
        </div>
      </Field>

      <Field label={odiaLabel}>
        <div className="relative">
          <span className="pointer-events-none absolute left-3 top-3 text-[10px] font-bold uppercase tracking-wider text-orange-600">
            ଓଡ଼ିଆ
          </span>
          <Element
            className={`${inputClass} ${multiline ? "min-h-28 resize-y pt-9" : "pl-14"}`}
            value={odiaValue}
            onChange={(e) => onOdiaChange(e.target.value)}
            placeholder="ଓଡ଼ିଆରେ ଲେଖନ୍ତୁ"
            rows={multiline ? 4 : undefined}
          />
        </div>
      </Field>
    </div>
  );
}

function AddRemoveHeader({ title, index, onRemove, canRemove }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-sm font-bold text-orange-600 dark:bg-orange-950 dark:text-orange-300">
          {String(index + 1).padStart(2, "0")}
        </span>
        <p className="text-sm font-bold text-[#1B365D] dark:text-white">
          {title}
        </p>
      </div>
      {canRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-red-500 transition hover:bg-red-50 dark:hover:bg-red-950/40"
        >
          <Trash2 size={14} />
          Remove
        </button>
      )}
    </div>
  );
}

function AddButton({ children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center justify-center gap-2 rounded-xl border border-dashed border-orange-300 bg-orange-50/60 px-4 py-3 text-sm font-bold text-orange-700 transition hover:border-orange-500 hover:bg-orange-100 dark:border-orange-800 dark:bg-orange-950/30 dark:text-orange-300 dark:hover:bg-orange-950/60"
    >
      <Plus size={17} />
      {children}
    </button>
  );
}

function ItemCard({ children }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-700 dark:bg-[#0B1727]/60">
      {children}
    </div>
  );
}

function SidebarItem({ icon: Icon, label, target, active }) {
  return (
    <a
      href={`#${target}`}
      onClick={() => {
        setTimeout(() => {
          document.getElementById(target)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 0);
      }}
      className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-all duration-200 ${
        active
          ? "translate-x-1 bg-orange-50 font-bold text-orange-700 shadow-sm dark:bg-orange-950/40 dark:text-orange-300"
          : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-700/50"
      }`}
    >
      <Icon size={17} />
      <span>{label}</span>
      <ChevronRight
        size={15}
        className={`ml-auto transition-transform ${active ? "translate-x-1 opacity-100" : "opacity-40"}`}
      />
    </a>
  );
}

export default function AddSchemePage() {
  const [basic, setBasic] = useState({
    code: "",
    level: "",
    nameEn: "",
    nameOr: "",
    shortEn: "",
    shortOr: "",
    descriptionEn: "",
    descriptionOr: "",
    departmentEn: "",
    departmentOr: "",
    verificationNotes: "",
  });

  const [benefits, setBenefits] = useState([]);
  const [rules, setRules] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [steps, setSteps] = useState([]);
  const [links, setLinks] = useState([]);
  const [eligibilityLogic, setEligibilityLogic] = useState("AND");
  const [eligibleSocialCategories, setEligibleSocialCategories] = useState([]);
  const [status, setStatus] = useState("draft");
  const [activeSection, setActiveSection] = useState("basic");

  // Automatically detect the section currently visible on screen.
  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-15% 0px -65% 0px",
        threshold: 0,
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const updateBasic = (field, value) => {
    setBasic((prev) => ({ ...prev, [field]: value }));
  };

  const updateItem = (setter, items, index, field, value) => {
    setter(
      items.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  };

  const removeItem = (setter, items, index) => {
    setter(items.filter((_, i) => i !== index));
  };

  const completedCount = [
    basic.code,
    basic.level,
    basic.nameEn,
    basic.nameOr,
    basic.shortEn,
    basic.shortOr,
  ].filter((value) => value.trim()).length;

  const progress = Math.round((completedCount / 6) * 100);

  return (
    <main className="min-h-screen bg-[#F4F7FB] px-4 py-6 text-slate-800 transition-colors duration-300 sm:px-6 lg:px-8 dark:bg-[#0B1727] dark:text-slate-100">
      <div className="mx-auto max-w-7xl space-y-7">

        {/* Top navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/admin/schemes"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-orange-300 hover:text-orange-600 dark:border-slate-700 dark:bg-[#16263A] dark:text-slate-300"
          >
            <ArrowLeft size={17} />
            Back to Schemes
          </Link>

          <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <span>Admin</span>
            <ChevronRight size={13} />
            <span>Schemes</span>
            <ChevronRight size={13} />
            <span className="font-bold text-orange-600 dark:text-orange-300">Add New</span>
          </div>
        </div>

        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#102A43] via-[#1B365D] to-[#244D70] p-6 text-white shadow-xl shadow-blue-950/10 sm:p-9">
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[35px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-28 right-40 h-64 w-64 rounded-full bg-orange-400/10 blur-2xl" />

          <div className="relative z-10 flex flex-col justify-between gap-7 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-orange-200">
                <Sparkles size={14} />
                AMA PRAYAS · ADMIN PORTAL
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Add New Scheme
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
                Create a clear, verified and bilingual government scheme
                record to help citizens discover the benefits they deserve.
              </p>
            </div>

            <div className="w-full rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm lg:max-w-xs">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-blue-100">Basic information</span>
                <span className="text-2xl font-extrabold text-orange-300">{progress}%</span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-orange-400 to-orange-200 transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="mt-3 text-xs text-blue-100">
                {completedCount} of 6 basic fields completed
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-7 flex flex-wrap gap-3 border-t border-white/15 pt-5">
            <span className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-xs font-medium text-blue-50">
              <Languages size={15} /> English + Odia
            </span>
            <span className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-xs font-medium text-blue-50">
              <ShieldCheck size={15} /> Verification required
            </span>
            <span className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-xs font-medium text-blue-50">
              <Save size={15} /> Draft by default
            </span>
          </div>
        </section>

        {/* Preview notice */}
        <div className="flex items-start gap-3 rounded-2xl border border-orange-200 bg-orange-50 px-5 py-4 dark:border-orange-900 dark:bg-orange-950/30">
          <div className="rounded-lg bg-white p-2 text-orange-600 dark:bg-orange-950 dark:text-orange-300">
            <Info size={19} />
          </div>
          <div>
            <p className="text-sm font-bold text-orange-900 dark:text-orange-200">
              Development preview
            </p>
            <p className="mt-1 text-sm leading-relaxed text-orange-800/80 dark:text-orange-100/80">
              Your entries can be made in this interface, but saving and
              publishing are not connected to the backend yet.
            </p>
          </div>
        </div>

        {/* Main layout */}
        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_280px]">

          {/* Form */}
          <div className="min-w-0 space-y-6">

            <Section id="basic" number="01" icon={FileText} title="Basic Details" description="Start with the scheme's identification and government classification.">
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Scheme Code *" hint="Enter a unique identifier for this scheme.">
                  <input className={inputClass} value={basic.code} onChange={(e) => updateBasic("code", e.target.value)} placeholder="e.g. SCHEME-001" />
                </Field>
                <Field label="Government Level *">
                  <select className={inputClass} value={basic.level} onChange={(e) => updateBasic("level", e.target.value)}>
                    <option value="">Select government level</option>
                    <option value="central">Central Government</option>
                    <option value="state">State Government</option>
                  </select>
                </Field>
              </div>
              <Field label="Scheme Category *" hint="Categories will be loaded from the Categories API during integration.">
                <select className={inputClass} defaultValue="" disabled>
                  <option value="">Category selection will be available after API integration</option>
                </select>
              </Field>
            </Section>

            <Section id="name" number="02" icon={Languages} title="Scheme Name" description="Provide the official scheme name in both supported languages.">
              <BilingualFields
                englishLabel="Scheme Name (English) *"
                odiaLabel="Scheme Name (Odia) *"
                englishValue={basic.nameEn}
                odiaValue={basic.nameOr}
                onEnglishChange={(v) => updateBasic("nameEn", v)}
                onOdiaChange={(v) => updateBasic("nameOr", v)}
              />
            </Section>

            <Section id="description" number="03" icon={BookOpen} title="Scheme Description" description="Explain the scheme in simple language that citizens can understand.">
              <div className="space-y-4">
                <div>
                  <h3 className="mb-4 text-sm font-bold text-[#1B365D] dark:text-white">Short Description</h3>
                  <BilingualFields
                    englishLabel="Short Description (English) *"
                    odiaLabel="Short Description (Odia) *"
                    multiline
                    englishValue={basic.shortEn}
                    odiaValue={basic.shortOr}
                    onEnglishChange={(v) => updateBasic("shortEn", v)}
                    onOdiaChange={(v) => updateBasic("shortOr", v)}
                  />
                </div>
                <div className="border-t border-slate-100 pt-5 dark:border-slate-700">
                  <h3 className="mb-4 text-sm font-bold text-[#1B365D] dark:text-white">Detailed Description</h3>
                  <BilingualFields
                    englishLabel="Description (English) *"
                    odiaLabel="Description (Odia) *"
                    multiline
                    englishValue={basic.descriptionEn}
                    odiaValue={basic.descriptionOr}
                    onEnglishChange={(v) => updateBasic("descriptionEn", v)}
                    onOdiaChange={(v) => updateBasic("descriptionOr", v)}
                  />
                </div>
              </div>
            </Section>

            <Section id="department" number="04" icon={Building2} title="Responsible Department" description="Mention the department responsible for administering the scheme.">
              <BilingualFields
                englishLabel="Department (English)"
                odiaLabel="Department (Odia)"
                englishValue={basic.departmentEn}
                odiaValue={basic.departmentOr}
                onEnglishChange={(v) => updateBasic("departmentEn", v)}
                onOdiaChange={(v) => updateBasic("departmentOr", v)}
              />
            </Section>

            <Section id="benefits" number="05" icon={Gift} title="Scheme Benefits" description="Describe the financial, social or other benefits provided to eligible citizens.">
              {benefits.length === 0 && (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-7 text-center dark:border-slate-600 dark:bg-[#0B1727]/50">
                  <Gift className="mx-auto text-slate-400" size={30} />
                  <p className="mt-3 text-sm font-semibold text-slate-600 dark:text-slate-300">No benefits added yet</p>
                  <p className="mt-1 text-xs text-slate-400">Add the benefits citizens can receive under this scheme.</p>
                </div>
              )}

              {benefits.map((item, index) => (
                <ItemCard key={index}>
                  <AddRemoveHeader title="Benefit" index={index} canRemove onRemove={() => removeItem(setBenefits, benefits, index)} />
                  <BilingualFields
                    englishLabel="Benefit Title (English)"
                    odiaLabel="Benefit Title (Odia)"
                    englishValue={item.titleEn}
                    odiaValue={item.titleOr}
                    onEnglishChange={(v) => updateItem(setBenefits, benefits, index, "titleEn", v)}
                    onOdiaChange={(v) => updateItem(setBenefits, benefits, index, "titleOr", v)}
                  />
                  <div className="mt-5">
                    <BilingualFields
                      englishLabel="Benefit Description (English)"
                      odiaLabel="Benefit Description (Odia)"
                      multiline
                      englishValue={item.descriptionEn}
                      odiaValue={item.descriptionOr}
                      onEnglishChange={(v) => updateItem(setBenefits, benefits, index, "descriptionEn", v)}
                      onOdiaChange={(v) => updateItem(setBenefits, benefits, index, "descriptionOr", v)}
                    />
                  </div>
                </ItemCard>
              ))}
              <AddButton onClick={() => setBenefits([...benefits, { ...initialBenefit }])}>Add Another Benefit</AddButton>
            </Section>

            <Section id="eligibility" number="06" icon={ShieldCheck} title="Eligibility Rules" description="Define the conditions a citizen must satisfy to qualify for the scheme.">
              <div className="mb-6 rounded-xl border border-orange-200 bg-orange-50/50 p-5 dark:border-orange-900 dark:bg-orange-950/20">
  <h3 className="mb-2 font-semibold text-[#1B365D] dark:text-white">
    Eligible Social Categories
  </h3>

  <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
    Select the social categories eligible under the official scheme guidelines.
  </p>

  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
    {socialCategoryOptions.map((category) => (
      <label
        key={category.value}
        className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white p-3 text-sm font-medium dark:border-slate-600 dark:bg-[#16263A]"
      >
        <input
          type="checkbox"
          checked={eligibleSocialCategories.includes(category.value)}
          onChange={(e) => {
            setEligibleSocialCategories((previous) =>
              e.target.checked
                ? [...previous, category.value]
                : previous.filter((item) => item !== category.value)
            );
          }}
          className="h-4 w-4 accent-orange-500"
        />
        {category.label}
      </label>
    ))}
  </div>
</div>
              <Field label="Rule Combination Logic" hint="AND means every required condition must match. OR means at least one applicable condition must match.">
                <select className={inputClass} value={eligibilityLogic} onChange={(e) => setEligibilityLogic(e.target.value)}>
                  <option value="AND">AND — All required rules must match</option>
                  <option value="OR">OR — At least one applicable rule must match</option>
                </select>
              </Field>

              {rules.length === 0 && (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-7 text-center dark:border-slate-600 dark:bg-[#0B1727]/50">
                  <ShieldCheck className="mx-auto text-slate-400" size={30} />
                  <p className="mt-3 text-sm font-semibold text-slate-600 dark:text-slate-300">No eligibility rules added</p>
                  <p className="mt-1 text-xs text-slate-400">Add conditions based on official scheme guidelines.</p>
                </div>
              )}

              {rules.map((item, index) => (
                <ItemCard key={index}>
                  <AddRemoveHeader title="Eligibility Rule" index={index} canRemove onRemove={() => removeItem(setRules, rules, index)} />
                  <div className="grid gap-5 md:grid-cols-2">
                    <Field label="Applicant Field">
                      <select className={inputClass} value={item.field} onChange={(e) => updateItem(setRules, rules, index, "field", e.target.value)}>
                        {eligibilityFields.map((field) => <option key={field} value={field}>{field}</option>)}
                      </select>
                    </Field>
                    <Field label="Comparison Operator">
                      <select className={inputClass} value={item.operator} onChange={(e) => updateItem(setRules, rules, index, "operator", e.target.value)}>
                        {operators.map((operator) => <option key={operator} value={operator}>{operator}</option>)}
                      </select>
                    </Field>
                  </div>
                  <Field label="Rule Value">
                    <input className={inputClass} value={item.value} onChange={(e) => updateItem(setRules, rules, index, "value", e.target.value)} placeholder="Enter the verified condition value" />
                  </Field>
                  <BilingualFields
                    englishLabel="Rule Explanation (English)"
                    odiaLabel="Rule Explanation (Odia)"
                    multiline
                    englishValue={item.descriptionEn}
                    odiaValue={item.descriptionOr}
                    onEnglishChange={(v) => updateItem(setRules, rules, index, "descriptionEn", v)}
                    onOdiaChange={(v) => updateItem(setRules, rules, index, "descriptionOr", v)}
                  />
                  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 text-sm font-medium text-slate-600 dark:border-slate-600 dark:bg-[#16263A] dark:text-slate-300">
                    <input type="checkbox" className="h-4 w-4 accent-orange-500" checked={item.required} onChange={(e) => updateItem(setRules, rules, index, "required", e.target.checked)} />
                    Required eligibility condition
                  </label>
                </ItemCard>
              ))}
              <AddButton onClick={() => setRules([...rules, { ...initialRule }])}>Add Eligibility Rule</AddButton>
            </Section>


            <Section id="documents" number="07" icon={ClipboardList} title="Required Documents" description="List the documents applicants need to submit.">
              {documents.length === 0 && (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-7 text-center dark:border-slate-600 dark:bg-[#0B1727]/50">
                  <ClipboardList className="mx-auto text-slate-400" size={30} />
                  <p className="mt-3 text-sm font-semibold text-slate-600 dark:text-slate-300">No documents added</p>
                  <p className="mt-1 text-xs text-slate-400">Add documents mentioned in the official guidelines.</p>
                </div>
              )}

              {documents.map((item, index) => (
                <ItemCard key={index}>
                  <AddRemoveHeader title="Required Document" index={index} canRemove onRemove={() => removeItem(setDocuments, documents, index)} />
                  <BilingualFields
                    englishLabel="Document Name (English)"
                    odiaLabel="Document Name (Odia)"
                    englishValue={item.nameEn}
                    odiaValue={item.nameOr}
                    onEnglishChange={(v) => updateItem(setDocuments, documents, index, "nameEn", v)}
                    onOdiaChange={(v) => updateItem(setDocuments, documents, index, "nameOr", v)}
                  />
                  <div className="mt-5">
                    <BilingualFields
                      englishLabel="Description (English)"
                      odiaLabel="Description (Odia)"
                      multiline
                      englishValue={item.descriptionEn}
                      odiaValue={item.descriptionOr}
                      onEnglishChange={(v) => updateItem(setDocuments, documents, index, "descriptionEn", v)}
                      onOdiaChange={(v) => updateItem(setDocuments, documents, index, "descriptionOr", v)}
                    />
                  </div>
                  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 text-sm font-medium text-slate-600 dark:border-slate-600 dark:bg-[#16263A] dark:text-slate-300">
                    <input type="checkbox" className="h-4 w-4 accent-orange-500" checked={item.isMandatory} onChange={(e) => updateItem(setDocuments, documents, index, "isMandatory", e.target.checked)} />
                    This document is mandatory
                  </label>
                </ItemCard>
              ))}
              <AddButton onClick={() => setDocuments([...documents, { ...initialDocument }])}>Add Required Document</AddButton>
            </Section>

            <Section id="procedure" number="08" icon={ListChecks} title="Application Procedure" description="Explain how citizens can apply, in the correct sequence.">
              {steps.length === 0 && (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-7 text-center dark:border-slate-600 dark:bg-[#0B1727]/50">
                  <ListChecks className="mx-auto text-slate-400" size={30} />
                  <p className="mt-3 text-sm font-semibold text-slate-600 dark:text-slate-300">No application steps added</p>
                  <p className="mt-1 text-xs text-slate-400">Add step-by-step application instructions.</p>
                </div>
              )}

              {steps.map((item, index) => (
                <ItemCard key={index}>
                  <AddRemoveHeader title="Application Step" index={index} canRemove onRemove={() => removeItem(setSteps, steps, index)} />
                  <BilingualFields
                    englishLabel="Step Title (English)"
                    odiaLabel="Step Title (Odia)"
                    englishValue={item.titleEn}
                    odiaValue={item.titleOr}
                    onEnglishChange={(v) => updateItem(setSteps, steps, index, "titleEn", v)}
                    onOdiaChange={(v) => updateItem(setSteps, steps, index, "titleOr", v)}
                  />
                  <div className="mt-5">
                    <BilingualFields
                      englishLabel="Step Description (English)"
                      odiaLabel="Step Description (Odia)"
                      multiline
                      englishValue={item.descriptionEn}
                      odiaValue={item.descriptionOr}
                      onEnglishChange={(v) => updateItem(setSteps, steps, index, "descriptionEn", v)}
                      onOdiaChange={(v) => updateItem(setSteps, steps, index, "descriptionOr", v)}
                    />
                  </div>
                </ItemCard>
              ))}
              <AddButton onClick={() => setSteps([...steps, { ...initialStep }])}>Add Application Step</AddButton>
            </Section>

            <Section id="sources" number="09" icon={Globe} title="Official Sources" description="Provide traceable government links supporting the scheme information.">
              {links.length === 0 && (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-7 text-center dark:border-slate-600 dark:bg-[#0B1727]/50">
                  <Globe className="mx-auto text-slate-400" size={30} />
                  <p className="mt-3 text-sm font-semibold text-slate-600 dark:text-slate-300">No official sources added</p>
                  <p className="mt-1 text-xs text-slate-400">Add an official government website, notification or guideline.</p>
                </div>
              )}

              {links.map((item, index) => (
                <ItemCard key={index}>
                  <AddRemoveHeader title="Official Source" index={index} canRemove onRemove={() => removeItem(setLinks, links, index)} />
                  <div className="grid gap-5 md:grid-cols-2">
                    <Field label="Link Title">
                      <input className={inputClass} value={item.title} onChange={(e) => updateItem(setLinks, links, index, "title", e.target.value)} placeholder="Official department website" />
                    </Field>
                    <Field label="Link Type">
                      <select className={inputClass} value={item.type} onChange={(e) => updateItem(setLinks, links, index, "type", e.target.value)}>
                        <option value="official_website">Official Website</option>
                        <option value="application">Application</option>
                        <option value="guidelines">Guidelines</option>
                        <option value="notification">Notification</option>
                        <option value="other">Other</option>
                      </select>
                    </Field>
                  </div>
                  <Field label="Official URL">
                    <div className="relative">
                      <input type="url" className={`${inputClass} pr-11`} value={item.url} onChange={(e) => updateItem(setLinks, links, index, "url", e.target.value)} placeholder="https://example.gov.in" />
                      <ExternalLink className="pointer-events-none absolute right-4 top-3.5 text-slate-400" size={16} />
                    </div>
                  </Field>
                  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 text-sm font-medium text-slate-600 dark:border-slate-600 dark:bg-[#16263A] dark:text-slate-300">
                    <input type="checkbox" className="h-4 w-4 accent-orange-500" checked={item.isVerified} onChange={(e) => updateItem(setLinks, links, index, "isVerified", e.target.checked)} />
                    I have independently verified this official link
                  </label>
                </ItemCard>
              ))}
              <AddButton onClick={() => setLinks([...links, { ...initialLink }])}>Add Official Source</AddButton>
            </Section>

            <Section id="verification" number="10" icon={FileCheck2} title="Verification & Publishing" description="Record the review information before the scheme is published.">
              <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950/30">
                <ShieldCheck className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-300" size={21} />
                <div>
                  <p className="text-sm font-bold text-emerald-800 dark:text-emerald-200">Secure verification ownership</p>
                  <p className="mt-1 text-sm leading-relaxed text-emerald-700 dark:text-emerald-100/80">
                    The authenticated Admin identity and verification timestamps will be assigned securely by the backend.
                  </p>
                </div>
              </div>

              <Field label="Verification Notes" hint="Mention the official notification or government source reviewed.">
                <textarea
                  className={`${inputClass} min-h-28 resize-y`}
                  rows={4}
                  value={basic.verificationNotes}
                  onChange={(e) => updateBasic("verificationNotes", e.target.value)}
                  placeholder="Enter verification notes..."
                />
              </Field>

              <Field label="Scheme Status">
                <select className={inputClass} value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="draft">Draft — Save for later review</option>
                  <option value="published" disabled>Published — Verification required</option>
                </select>
              </Field>

              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                New schemes should remain in Draft status. Publishing requires authorization, verification information and traceable official sources.
              </p>
            </Section>

            {/* Bottom actions */}
            <div className="flex flex-col-reverse justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center dark:border-slate-700 dark:bg-[#16263A]">
              <Link
                href="/admin/schemes"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                <ArrowLeft size={16} />
                Cancel
              </Link>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  disabled
                  title="Available after API integration"
                  className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-slate-400 opacity-60 dark:border-slate-600"
                >
                  <Save size={16} />
                  Save as Draft
                </button>
                <button
                  type="button"
                  disabled
                  title="Available after verification and API integration"
                  className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white opacity-50"
                >
                  <Eye size={16} />
                  Publish Scheme
                </button>
              </div>
            </div>
          </div>

          {/* Right sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-[#16263A]">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-bold text-[#1B365D] dark:text-white">
                  Form Sections
                </h3>
                <Layers3 size={18} className="text-orange-500" />
              </div>

              <nav className="space-y-1">
                {sections.map((section) => (
                  <SidebarItem
                    key={section.id}
                    icon={section.icon}
                    label={section.label}
                    target={section.id}
                    active={activeSection === section.id}
                  />
                ))}
              </nav>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-[#16263A]">
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-orange-50 p-2 text-orange-600 dark:bg-orange-950 dark:text-orange-300">
                  <ListChecks size={18} />
                </div>
                <h3 className="font-bold text-[#1B365D] dark:text-white">
                  Before Publishing
                </h3>
              </div>

              <div className="mt-5 space-y-4">
                {[
                  "Verify scheme name in both languages",
                  "Check eligibility conditions",
                  "Confirm required documents",
                  "Add official government sources",
                  "Review application instructions",
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Circle size={16} className="mt-0.5 shrink-0 text-slate-300 dark:text-slate-600" />
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-[#FFF3E5] to-orange-50 p-5 dark:from-orange-950/40 dark:to-[#16263A]">
              <div className="flex items-center gap-2 text-orange-700 dark:text-orange-300">
                <Info size={18} />
                <h3 className="text-sm font-bold">Helpful Reminder</h3>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-orange-900/80 dark:text-orange-100/80">
                Always use authentic government information. Do not guess eligibility criteria, benefit amounts or required documents.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-[#16263A]">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-emerald-500" />
                <h3 className="text-sm font-bold text-[#1B365D] dark:text-white">
                  Current Status
                </h3>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-3 dark:bg-[#0B1727]">
                <span className="text-sm text-slate-500 dark:text-slate-400">Scheme status</span>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                  {status === "draft" ? "Draft" : "Published"}
                </span>
              </div>
              <p className="mt-3 text-xs text-slate-400">
                This is a local preview. Nothing has been saved to the database.
              </p>
            </div>
          </aside>
        </div>

        <footer className="border-t border-slate-200 py-5 text-center text-xs text-slate-400 dark:border-slate-700">
          AMA PRAYAS · Admin Portal · Government Scheme Management
        </footer>
      </div>
    </main>
  );
}
