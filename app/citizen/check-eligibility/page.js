"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Search,
  UserRound,
  GraduationCap,
  MapPin,
  Sprout,
  AlertCircle,
  CheckCircle2,
  XCircle,
  HelpCircle,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";

const initialProfile = {
  age: "",
  annualIncome: "",
  gender: "",
  category: "",
  occupation: "",
  isStudent: false,
  district: "",
  state: "Odisha",
  isFarmer: false,
};

const initialFilters = {
  category: "",
  governmentLevel: "",
};

const translations = {
  en: {
    title: "Check Your Eligibility",
    subtitle:
      "Find government schemes that may match your personal details.",
    back: "Back to Dashboard",
    personal: "Personal Information",
    age: "Age",
    income: "Annual Family Income (₹)",
    gender: "Gender",
    genderPlaceholder: "Select gender",
    male: "Male",
    female: "Female",
    other: "Other",
    socialCategory: "Social Category",
    categoryPlaceholder: "Select category",
    general: "General",
    obc: "OBC",
    sc: "SC",
    st: "ST",
    occupation: "Occupation",
    occupationPlaceholder: "Select occupation",
    student: "Student",
    farmer: "Farmer",
    employed: "Employed",
    unemployed: "Unemployed",
    selfEmployed: "Self-employed",
    otherOccupation: "Other",
    studentQuestion: "Are you currently a student?",
    farmerQuestion: "Are you a farmer?",
    location: "Location Information",
    district: "District",
    districtPlaceholder: "Enter your district",
    state: "State",
    filters: "Optional Scheme Filters",
    schemeCategory: "Scheme Category",
    allCategories: "All categories",
    governmentLevel: "Government Level",
    allLevels: "All levels",
    central: "Central Government",
    stateGovernment: "State Government",
    submit: "Check Eligibility",
    submitting: "Checking...",
    reset: "Reset Form",
    results: "Eligibility Results",
    total: "Schemes Checked",
    eligible: "Potentially Eligible",
    notEligible: "Not Eligible",
    moreInfo: "More Information Needed",
    matched: "Matched Conditions",
    unmatched: "Unmatched Conditions",
    missing: "Missing Information",
    noResults: "No eligibility results available.",
    disclaimer:
      "These results are indicative only and do not represent official government approval. Final eligibility is determined by the relevant government department.",
    required: "Please complete all required fields.",
    invalidAge: "Enter a valid age between 1 and 120.",
    invalidIncome: "Enter a valid non-negative annual income.",
    apiError:
      "Eligibility service is currently unavailable. Please try again later.",
    loadingCategories: "Loading categories...",
    categoryError: "Unable to load scheme categories.",
    retry: "Try Again",
    noMatched: "No matching conditions were returned.",
    noUnmatched: "No unmatched conditions.",
    noMissing: "No missing information.",
    viewScheme: "View Scheme",
  },
  or: {
    title: "ଆପଣଙ୍କ ଯୋଗ୍ୟତା ଯାଞ୍ଚ କରନ୍ତୁ",
    subtitle: "ଆପଣଙ୍କ ତଥ୍ୟ ଅନୁସାରେ ସରକାରୀ ଯୋଜନା ଖୋଜନ୍ତୁ।",
    back: "ଡ୍ୟାସବୋର୍ଡକୁ ଫେରନ୍ତୁ",
    personal: "ବ୍ୟକ୍ତିଗତ ସୂଚନା",
    age: "ବୟସ",
    income: "ବାର୍ଷିକ ପରିବାର ଆୟ (₹)",
    gender: "ଲିଙ୍ଗ",
    genderPlaceholder: "ଲିଙ୍ଗ ବାଛନ୍ତୁ",
    male: "ପୁରୁଷ",
    female: "ମହିଳା",
    other: "ଅନ୍ୟ",
    socialCategory: "ସାମାଜିକ ବର୍ଗ",
    categoryPlaceholder: "ବର୍ଗ ବାଛନ୍ତୁ",
    general: "ସାଧାରଣ",
    obc: "OBC",
    sc: "SC",
    st: "ST",
    occupation: "ବୃତ୍ତି",
    occupationPlaceholder: "ବୃତ୍ତି ବାଛନ୍ତୁ",
    student: "ଛାତ୍ର / ଛାତ୍ରୀ",
    farmer: "କୃଷକ",
    employed: "ନିଯୁକ୍ତ",
    unemployed: "ବେକାର",
    selfEmployed: "ସ୍ୱୟଂ ନିଯୁକ୍ତ",
    otherOccupation: "ଅନ୍ୟ",
    studentQuestion: "ଆପଣ ବର୍ତ୍ତମାନ ଛାତ୍ର କି?",
    farmerQuestion: "ଆପଣ ଜଣେ କୃଷକ କି?",
    location: "ଠିକଣା ସୂଚନା",
    district: "ଜିଲ୍ଲା",
    districtPlaceholder: "ଆପଣଙ୍କ ଜିଲ୍ଲା ଲେଖନ୍ତୁ",
    state: "ରାଜ୍ୟ",
    filters: "ଇଚ୍ଛାଧୀନ ଯୋଜନା ଫିଲ୍ଟର",
    schemeCategory: "ଯୋଜନା ବର୍ଗ",
    allCategories: "ସମସ୍ତ ବର୍ଗ",
    governmentLevel: "ସରକାରୀ ସ୍ତର",
    allLevels: "ସମସ୍ତ ସ୍ତର",
    central: "କେନ୍ଦ୍ର ସରକାର",
    stateGovernment: "ରାଜ୍ୟ ସରକାର",
    submit: "ଯୋଗ୍ୟତା ଯାଞ୍ଚ କରନ୍ତୁ",
    submitting: "ଯାଞ୍ଚ ଚାଲିଛି...",
    reset: "ଫର୍ମ ପୁନଃସେଟ୍ କରନ୍ତୁ",
    results: "ଯୋଗ୍ୟତା ଫଳାଫଳ",
    total: "ଯାଞ୍ଚ ହୋଇଥିବା ଯୋଜନା",
    eligible: "ସମ୍ଭାବ୍ୟ ଯୋଗ୍ୟ",
    notEligible: "ଯୋଗ୍ୟ ନୁହେଁ",
    moreInfo: "ଅଧିକ ସୂଚନା ଆବଶ୍ୟକ",
    matched: "ମେଳ ଖାଇଥିବା ସର୍ତ୍ତ",
    unmatched: "ମେଳ ନଖାଇଥିବା ସର୍ତ୍ତ",
    missing: "ଅନୁପସ୍ଥିତ ସୂଚନା",
    noResults: "କୌଣସି ଫଳାଫଳ ମିଳିଲା ନାହିଁ।",
    disclaimer:
      "ଏହି ଫଳାଫଳ କେବଳ ସୂଚନା ପାଇଁ। ଏହା ସରକାରୀ ଅନୁମୋଦନ ନୁହେଁ। ଚୂଡ଼ାନ୍ତ ଯୋଗ୍ୟତା ସମ୍ପୃକ୍ତ ସରକାରୀ ବିଭାଗ ନିର୍ଣ୍ଣୟ କରିବେ।",
    required: "ଦୟାକରି ସମସ୍ତ ଆବଶ୍ୟକୀୟ ତଥ୍ୟ ପୂରଣ କରନ୍ତୁ।",
    invalidAge: "୧ ରୁ ୧୨୦ ମଧ୍ୟରେ ବୟସ ଦିଅନ୍ତୁ।",
    invalidIncome: "ଏକ ବୈଧ ବାର୍ଷିକ ଆୟ ଦିଅନ୍ତୁ।",
    apiError: "ଯୋଗ୍ୟତା ସେବା ବର୍ତ୍ତମାନ ଉପଲବ୍ଧ ନାହିଁ।",
    loadingCategories: "ବର୍ଗ ଲୋଡ୍ ହେଉଛି...",
    categoryError: "ଯୋଜନା ବର୍ଗ ଲୋଡ୍ ହୋଇପାରିଲା ନାହିଁ।",
    retry: "ପୁନଃ ଚେଷ୍ଟା କରନ୍ତୁ",
    noMatched: "କୌଣସି ମେଳ ଖାଇଥିବା ସର୍ତ୍ତ ନାହିଁ।",
    noUnmatched: "କୌଣସି ଅମେଳ ସର୍ତ୍ତ ନାହିଁ।",
    noMissing: "କୌଣସି ଅନୁପସ୍ଥିତ ସୂଚନା ନାହିଁ।",
    viewScheme: "ଯୋଜନା ଦେଖନ୍ତୁ",
  },
};

function getText(value, language) {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value[language] || value.en || value.or || "";
}

function ResultSection({ title, items, emptyText, color }) {
  return (
    <div>
      <h4 className="mb-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
        {title}
      </h4>

      {items?.length > 0 ? (
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li
              key={`${item.field || item.message || item}-${index}`}
              className={`rounded-lg p-3 text-sm ${color}`}
            >
              {typeof item === "string"
                ? item
                : item.message || item.field || "Information"}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {emptyText}
        </p>
      )}
    </div>
  );
}

export default function CheckEligibilityPage() {
  const [language, setLanguage] = useState("en");
  const [profile, setProfile] = useState(initialProfile);
  const [filters, setFilters] = useState(initialFilters);

  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [results, setResults] = useState(null);

  const t = translations[language];

  const loadCategories = useCallback(async (signal) => {
    try {
      setCategoriesLoading(true);
      setCategoriesError("");

      const response = await fetch("/api/categories", {
        method: "GET",
        signal,
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load categories.");
      }

      setCategories(result.data?.categories || []);
    } catch (err) {
      if (err.name !== "AbortError") {
        setCategoriesError(err.message || "Unable to load categories.");
      }
    } finally {
      if (!signal?.aborted) {
        setCategoriesLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    const timer = setTimeout(() => {
      loadCategories(controller.signal);
    }, 0);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [loadCategories]);

  function updateProfile(event) {
    const { name, value, type, checked } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function updateFilters(event) {
    const { name, value } = event.target;

    setFilters((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function resetForm() {
    setProfile(initialProfile);
    setFilters(initialFilters);
    setResults(null);
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setResults(null);

    if (
      !profile.age ||
      profile.annualIncome === "" ||
      !profile.gender ||
      !profile.category ||
      !profile.occupation ||
      !profile.district.trim() ||
      !profile.state.trim()
    ) {
      setError(t.required);
      return;
    }

    const age = Number(profile.age);
    const annualIncome = Number(profile.annualIncome);

    if (!Number.isInteger(age) || age < 1 || age > 120) {
      setError(t.invalidAge);
      return;
    }

    if (!Number.isFinite(annualIncome) || annualIncome < 0) {
      setError(t.invalidIncome);
      return;
    }

    const requestBody = {
      profile: {
        age,
        annualIncome,
        gender: profile.gender,
        category: profile.category,
        occupation: profile.occupation,
        isStudent: profile.isStudent,
        district: profile.district.trim(),
        state: profile.state.trim(),
        isFarmer: profile.isFarmer,
      },
      filters: {
        category: filters.category || null,
        governmentLevel: filters.governmentLevel || null,
      },
      language,
    };

    try {
      setLoading(true);

      const response = await fetch("/api/eligibility/check", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(requestBody),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || t.apiError);
      }

      setResults(result.data || null);
    } catch (err) {
      setError(err.message || t.apiError);
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:focus:border-green-400 dark:focus:ring-green-900";

  const labelClass =
    "block text-sm font-medium text-slate-700 dark:text-slate-200";

  const sectionClass =
    "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-700 dark:bg-slate-800";

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/citizen/dashboard"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-green-700 dark:text-slate-300 dark:hover:text-green-400"
        >
          <ArrowLeft size={17} />
          {t.back}
        </Link>

        <div className="flex rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setLanguage("en")}
            className={`rounded-md px-3 py-1.5 text-sm font-medium ${
              language === "en"
                ? "bg-green-700 text-white"
                : "text-slate-600 dark:text-slate-300"
            }`}
          >
            English
          </button>

          <button
            type="button"
            onClick={() => setLanguage("or")}
            className={`rounded-md px-3 py-1.5 text-sm font-medium ${
              language === "or"
                ? "bg-green-700 text-white"
                : "text-slate-600 dark:text-slate-300"
            }`}
          >
            ଓଡ଼ିଆ
          </button>
        </div>
      </div>

      <div className="rounded-2xl bg-gradient-to-r from-green-800 to-green-600 p-6 text-white sm:p-8">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-white/15 p-3">
            <Search size={27} />
          </div>
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">{t.title}</h1>
            <p className="mt-1 text-sm text-green-50 sm:text-base">
              {t.subtitle}
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <section className={sectionClass}>
          <div className="mb-6 flex items-center gap-3">
            <UserRound className="text-green-700 dark:text-green-400" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {t.personal}
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className={labelClass}>
              {t.age} *
              <input
                className={inputClass}
                type="number"
                name="age"
                min="1"
                max="120"
                value={profile.age}
                onChange={updateProfile}
                placeholder="e.g. 22"
                required
              />
            </label>

            <label className={labelClass}>
              {t.income} *
              <input
                className={inputClass}
                type="number"
                name="annualIncome"
                min="0"
                value={profile.annualIncome}
                onChange={updateProfile}
                placeholder="e.g. 150000"
                required
              />
            </label>

            <label className={labelClass}>
              {t.gender} *
              <select
                className={inputClass}
                name="gender"
                value={profile.gender}
                onChange={updateProfile}
                required
              >
                <option value="">{t.genderPlaceholder}</option>
                <option value="male">{t.male}</option>
                <option value="female">{t.female}</option>
                <option value="other">{t.other}</option>
              </select>
            </label>

            <label className={labelClass}>
              {t.socialCategory} *
              <select
                className={inputClass}
                name="category"
                value={profile.category}
                onChange={updateProfile}
                required
              >
                <option value="">{t.categoryPlaceholder}</option>
                <option value="general">{t.general}</option>
                <option value="obc">{t.obc}</option>
                <option value="sc">{t.sc}</option>
                <option value="st">{t.st}</option>
              </select>
            </label>

            <label className={labelClass}>
              {t.occupation} *
              <select
                className={inputClass}
                name="occupation"
                value={profile.occupation}
                onChange={updateProfile}
                required
              >
                <option value="">{t.occupationPlaceholder}</option>
                <option value="student">{t.student}</option>
                <option value="farmer">{t.farmer}</option>
                <option value="employed">{t.employed}</option>
                <option value="unemployed">{t.unemployed}</option>
                <option value="self-employed">{t.selfEmployed}</option>
                <option value="other">{t.otherOccupation}</option>
              </select>
            </label>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-600">
              <input
                type="checkbox"
                name="isStudent"
                checked={profile.isStudent}
                onChange={updateProfile}
                className="h-4 w-4 accent-green-700"
              />
              <GraduationCap
                size={20}
                className="text-green-700 dark:text-green-400"
              />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                {t.studentQuestion}
              </span>
            </label>

            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-600">
              <input
                type="checkbox"
                name="isFarmer"
                checked={profile.isFarmer}
                onChange={updateProfile}
                className="h-4 w-4 accent-green-700"
              />
              <Sprout
                size={20}
                className="text-green-700 dark:text-green-400"
              />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                {t.farmerQuestion}
              </span>
            </label>
          </div>
        </section>

        <section className={sectionClass}>
          <div className="mb-6 flex items-center gap-3">
            <MapPin className="text-green-700 dark:text-green-400" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {t.location}
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className={labelClass}>
              {t.district} *
              <input
                className={inputClass}
                type="text"
                name="district"
                value={profile.district}
                onChange={updateProfile}
                placeholder={t.districtPlaceholder}
                required
              />
            </label>

            <label className={labelClass}>
              {t.state} *
              <input
                className={inputClass}
                type="text"
                name="state"
                value={profile.state}
                onChange={updateProfile}
                required
              />
            </label>
          </div>
        </section>

        <section className={sectionClass}>
          <h2 className="mb-5 text-lg font-bold text-slate-900 dark:text-white">
            {t.filters}
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className={labelClass}>
              {t.schemeCategory}

              <select
                className={inputClass}
                name="category"
                value={filters.category}
                onChange={updateFilters}
                disabled={categoriesLoading}
              >
                <option value="">
                  {categoriesLoading ? t.loadingCategories : t.allCategories}
                </option>

                {categories.map((category) => (
                  <option key={category.id} value={category.slug}>
                    {getText(category.name, language)}
                  </option>
                ))}
              </select>

              {categoriesError && (
                <span className="mt-2 block text-xs text-red-600">
                  {t.categoryError}
                  <button
                    type="button"
                    onClick={() =>
                      loadCategories(new AbortController().signal)
                    }
                    className="ml-2 font-semibold underline"
                  >
                    {t.retry}
                  </button>
                </span>
              )}
            </label>

            <label className={labelClass}>
              {t.governmentLevel}

              <select
                className={inputClass}
                name="governmentLevel"
                value={filters.governmentLevel}
                onChange={updateFilters}
              >
                <option value="">{t.allLevels}</option>
                <option value="central">{t.central}</option>
                <option value="state">{t.stateGovernment}</option>
              </select>
            </label>
          </div>
        </section>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
          >
            <AlertCircle size={20} className="mt-0.5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-700 px-6 py-3.5 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <LoaderCircle size={19} className="animate-spin" />
                {t.submitting}
              </>
            ) : (
              <>
                <Search size={19} />
                {t.submit}
              </>
            )}
          </button>

          <button
            type="button"
            onClick={resetForm}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-6 py-3.5 font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RefreshCw size={17} />
            {t.reset}
          </button>
        </div>
      </form>

      {results && (
        <section className="space-y-5">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {t.results}
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: t.total,
                value: results.summary?.totalChecked ?? 0,
                icon: Search,
                style: "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300",
              },
              {
                label: t.eligible,
                value: results.summary?.potentiallyEligible ?? 0,
                icon: CheckCircle2,
                style: "bg-green-50 text-green-700 dark:bg-green-950/40 dark:text-green-300",
              },
              {
                label: t.notEligible,
                value: results.summary?.notEligible ?? 0,
                icon: XCircle,
                style: "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300",
              },
              {
                label: t.moreInfo,
                value: results.summary?.needsMoreInformation ?? 0,
                icon: HelpCircle,
                style: "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800"
                >
                  <div
                    className={`mb-3 inline-flex rounded-lg p-2 ${item.style}`}
                  >
                    <Icon size={20} />
                  </div>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>

          {results.results?.length > 0 ? (
            <div className="space-y-4">
              {results.results.map((item, index) => {
                const statusConfig = {
                  eligible: {
                    label: t.eligible,
                    style:
                      "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300",
                  },
                  not_eligible: {
                    label: t.notEligible,
                    style:
                      "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
                  },
                  needs_more_information: {
                    label: t.moreInfo,
                    style:
                      "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
                  },
                };

                const status =
                  statusConfig[item.eligibilityStatus] ||
                  statusConfig.needs_more_information;

                return (
                  <article
                    key={item.schemeId || item.schemeCode || index}
                    className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {item.schemeCode}
                        </p>
                        <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                          {getText(item.name, language)}
                        </h3>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${status.style}`}
                      >
                        {status.label}
                      </span>
                    </div>

                    {item.matchPercentage !== undefined && (
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        {item.matchPercentage}% match
                      </p>
                    )}

                    <div className="grid gap-5 md:grid-cols-3">
                      <ResultSection
                        title={t.matched}
                        items={item.matchedRules}
                        emptyText={t.noMatched}
                        color="bg-green-50 text-green-800 dark:bg-green-950/40 dark:text-green-300"
                      />

                      <ResultSection
                        title={t.unmatched}
                        items={item.unmatchedRules}
                        emptyText={t.noUnmatched}
                        color="bg-red-50 text-red-800 dark:bg-red-950/40 dark:text-red-300"
                      />

                      <ResultSection
                        title={t.missing}
                        items={item.missingInformation}
                        emptyText={t.noMissing}
                        color="bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
                      />
                    </div>

                    {item.schemeId && (
                      <Link
                        href={`/citizen/schemes/${item.schemeId}`}
                        className="inline-flex items-center rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
                      >
                        {t.viewScheme}
                      </Link>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="rounded-xl bg-white p-5 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {t.noResults}
            </p>
          )}

          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
            <p className="font-semibold">Disclaimer</p>
            <p className="mt-1">{t.disclaimer}</p>
          </div>
        </section>
      )}
    </div>
  );
}