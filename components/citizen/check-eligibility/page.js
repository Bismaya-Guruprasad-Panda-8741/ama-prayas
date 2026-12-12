

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ClipboardCheck,
  Search,
  AlertCircle,
  CheckCircle2,
  Info,
  ArrowLeft,
} from "lucide-react";

export default function CheckEligibilityPage() {
  const [language, setLanguage] = useState("en");
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [categoryLoading, setCategoryLoading] = useState(true);
  const [error, setError] = useState("");
  const [results, setResults] = useState(null);

  const [form, setForm] = useState({
    age: "",
    annualIncome: "",
    gender: "",
    category: "",
    occupation: "",
    isStudent: "",
    district: "",
    state: "Odisha",
    isFarmer: "",
    filterCategory: "",
    governmentLevel: "",
  });

  const text = {
    en: {
      title: "Check Scheme Eligibility",
      subtitle: "Enter your details to discover government schemes you may qualify for.",
      personal: "Personal Information",
      age: "Age",
      income: "Annual Family Income (₹)",
      gender: "Gender",
      genderPlaceholder: "Select gender",
      male: "Male",
      female: "Female",
      other: "Other",
      socialCategory: "Social Category",
      socialPlaceholder: "Example: general, obc, sc, st",
      occupation: "Occupation",
      occupationPlaceholder: "Example: student, farmer, employee",
      student: "Are you a student?",
      farmer: "Are you a farmer?",
      yes: "Yes",
      no: "No",
      select: "Select",
      location: "Location Information",
      district: "District",
      districtPlaceholder: "Enter your district",
      state: "State",
      filters: "Optional Scheme Filters",
      schemeCategory: "Scheme Category",
      allCategories: "All Categories",
      government: "Government Level",
      allLevels: "All Levels",
      central: "Central Government",
      stateGovernment: "State Government",
      submit: "Check Eligibility",
      checking: "Checking...",
      results: "Eligibility Results",
      total: "Schemes Checked",
      eligible: "Potentially Eligible",
      notEligible: "Not Eligible",
      moreInfo: "More Information Needed",
      view: "View Scheme",
      disclaimer: "These results are indicative guidance only. They do not guarantee government approval or benefits.",
      noResults: "No results were returned.",
      back: "Back to Dashboard",
      apiError: "Unable to check eligibility. Please try again.",
      categoryError: "Unable to load categories.",
      statusEligible: "Potentially Eligible",
      statusNotEligible: "Not Eligible",
      statusMore: "More Information Needed",
      matched: "Matched Conditions",
      unmatched: "Unmatched Conditions",
      missing: "Missing Information",
    },
    or: {
      title: "ଯୋଜନା ଯୋଗ୍ୟତା ଯାଞ୍ଚ କରନ୍ତୁ",
      subtitle: "ଆପଣଙ୍କ ବିବରଣୀ ଦିଅନ୍ତୁ ଏବଂ ଯୋଗ୍ୟ ସରକାରୀ ଯୋଜନା ଖୋଜନ୍ତୁ।",
      personal: "ବ୍ୟକ୍ତିଗତ ସୂଚନା",
      age: "ବୟସ",
      income: "ବାର୍ଷିକ ପାରିବାରିକ ଆୟ (₹)",
      gender: "ଲିଙ୍ଗ",
      genderPlaceholder: "ଲିଙ୍ଗ ବାଛନ୍ତୁ",
      male: "ପୁରୁଷ",
      female: "ମହିଳା",
      other: "ଅନ୍ୟାନ୍ୟ",
      socialCategory: "ସାମାଜିକ ବର୍ଗ",
      socialPlaceholder: "ଉଦାହରଣ: general, obc, sc, st",
      occupation: "ବୃତ୍ତି",
      occupationPlaceholder: "ଉଦାହରଣ: student, farmer, employee",
      student: "ଆପଣ ଛାତ୍ର କି?",
      farmer: "ଆପଣ ଚାଷୀ କି?",
      yes: "ହଁ",
      no: "ନା",
      select: "ବାଛନ୍ତୁ",
      location: "ଅବସ୍ଥାନ ସୂଚନା",
      district: "ଜିଲ୍ଲା",
      districtPlaceholder: "ଜିଲ୍ଲା ଲେଖନ୍ତୁ",
      state: "ରାଜ୍ୟ",
      filters: "ଇଚ୍ଛାଧୀନ ଯୋଜନା ଫିଲ୍ଟର",
      schemeCategory: "ଯୋଜନା ବର୍ଗ",
      allCategories: "ସମସ୍ତ ବର୍ଗ",
      government: "ସରକାରୀ ସ୍ତର",
      allLevels: "ସମସ୍ତ ସ୍ତର",
      central: "କେନ୍ଦ୍ର ସରକାର",
      stateGovernment: "ରାଜ୍ୟ ସରକାର",
      submit: "ଯୋଗ୍ୟତା ଯାଞ୍ଚ କରନ୍ତୁ",
      checking: "ଯାଞ୍ଚ ହେଉଛି...",
      results: "ଯୋଗ୍ୟତା ଫଳାଫଳ",
      total: "ଯାଞ୍ଚ ହୋଇଥିବା ଯୋଜନା",
      eligible: "ସମ୍ଭାବ୍ୟ ଯୋଗ୍ୟ",
      notEligible: "ଯୋଗ୍ୟ ନୁହେଁ",
      moreInfo: "ଅଧିକ ସୂଚନା ଆବଶ୍ୟକ",
      view: "ଯୋଜନା ଦେଖନ୍ତୁ",
      disclaimer: "ଏହି ଫଳାଫଳ କେବଳ ସୂଚନାମୂଳକ। ଏହା ସରକାରୀ ଅନୁମୋଦନ କିମ୍ବା ଲାଭର ନିଶ୍ଚିତତା ଦିଏ ନାହିଁ।",
      noResults: "କୌଣସି ଫଳାଫଳ ମିଳିଲା ନାହିଁ।",
      back: "ଡ୍ୟାସବୋର୍ଡକୁ ଫେରନ୍ତୁ",
      apiError: "ଯୋଗ୍ୟତା ଯାଞ୍ଚ ହୋଇପାରିଲା ନାହିଁ। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
      categoryError: "ବର୍ଗ ଲୋଡ୍ ହୋଇପାରିଲା ନାହିଁ।",
      statusEligible: "ସମ୍ଭାବ୍ୟ ଯୋଗ୍ୟ",
      statusNotEligible: "ଯୋଗ୍ୟ ନୁହେଁ",
      statusMore: "ଅଧିକ ସୂଚନା ଆବଶ୍ୟକ",
      matched: "ମେଳ ଖାଇଥିବା ସର୍ତ୍ତ",
      unmatched: "ମେଳ ଖାଇନଥିବା ସର୍ତ୍ତ",
      missing: "ଅନୁପସ୍ଥିତ ସୂଚନା",
    },
  };

  const t = text[language];

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/categories", { signal: controller.signal })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setCategories(data.data?.categories || []);
        } else {
          setError(t.categoryError);
        }
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError(t.categoryError);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setCategoryLoading(false);
        }
      });

    return () => controller.abort();
  }, [t.categoryError]);

  function updateField(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setResults(null);

    const profile = {
      age: form.age ? Number(form.age) : undefined,
      annualIncome: form.annualIncome
        ? Number(form.annualIncome)
        : undefined,
      gender: form.gender || undefined,
      category: form.category || undefined,
      occupation: form.occupation || undefined,
      isStudent:
        form.isStudent === ""
          ? undefined
          : form.isStudent === "true",
      district: form.district || undefined,
      state: form.state || undefined,
      isFarmer:
        form.isFarmer === ""
          ? undefined
          : form.isFarmer === "true",
    };

    const payload = {
      profile,
      filters: {
        category: form.filterCategory || null,
        governmentLevel: form.governmentLevel || null,
      },
      language,
    };

    try {
      const response = await fetch("/api/eligibility/check", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || t.apiError);
      }

      setResults(data.data);
    } catch (err) {
      setError(err.message || t.apiError);
    } finally {
      setLoading(false);
    }
  }

  function getSchemeName(name) {
    if (!name) return "Government Scheme";

    return name[language] || name.en || name.or || "Government Scheme";
  }

  function getStatusLabel(status) {
    if (status === "eligible") return t.statusEligible;
    if (status === "not_eligible") return t.statusNotEligible;

    return t.statusMore;
  }

  function getStatusColor(status) {
    if (status === "eligible") {
      return "border-green-200 bg-green-50 text-green-700 dark:border-green-800 dark:bg-green-950 dark:text-green-300";
    }

    if (status === "not_eligible") {
      return "border-red-200 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300";
    }

    return "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-300";
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/citizen/dashboard"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-green-700 dark:text-slate-300"
        >
          <ArrowLeft size={17} />
          {t.back}
        </Link>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setLanguage("en")}
            className={`rounded-lg px-3 py-2 text-sm font-semibold ${
              language === "en"
                ? "bg-green-700 text-white"
                : "bg-white text-slate-700 dark:bg-slate-800 dark:text-slate-200"
            }`}
          >
            English
          </button>

          <button
            type="button"
            onClick={() => setLanguage("or")}
            className={`rounded-lg px-3 py-2 text-sm font-semibold ${
              language === "or"
                ? "bg-green-700 text-white"
                : "bg-white text-slate-700 dark:bg-slate-800 dark:text-slate-200"
            }`}
          >
            ଓଡ଼ିଆ
          </button>
        </div>
      </div>

      <header className="rounded-2xl bg-gradient-to-r from-green-800 to-green-600 p-6 text-white sm:p-8">
        <div className="flex items-center gap-3">
          <ClipboardCheck size={32} />
          <h1 className="text-2xl font-bold sm:text-3xl">{t.title}</h1>
        </div>

        <p className="mt-3 max-w-2xl text-sm text-green-50 sm:text-base">
          {t.subtitle}
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="space-y-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-8"
      >
        <section className="space-y-5">
          <h2 className="border-b border-slate-200 pb-3 text-lg font-bold text-slate-900 dark:border-slate-700 dark:text-white">
            {t.personal}
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">{t.age}</label>
              <input
                type="number"
                name="age"
                min="0"
                max="120"
                value={form.age}
                onChange={updateField}
                className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-3 dark:border-slate-600"
                placeholder="Example: 22"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                {t.income}
              </label>
              <input
                type="number"
                name="annualIncome"
                min="0"
                value={form.annualIncome}
                onChange={updateField}
                className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-3 dark:border-slate-600"
                placeholder="Example: 150000"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                {t.gender}
              </label>
              <select
                name="gender"
                value={form.gender}
                onChange={updateField}
                className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-3 dark:border-slate-600"
              >
                <option value="">{t.genderPlaceholder}</option>
                <option value="male">{t.male}</option>
                <option value="female">{t.female}</option>
                <option value="other">{t.other}</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                {t.socialCategory}
              </label>
              <input
                name="category"
                value={form.category}
                onChange={updateField}
                className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-3 dark:border-slate-600"
                placeholder={t.socialPlaceholder}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                {t.occupation}
              </label>
              <input
                name="occupation"
                value={form.occupation}
                onChange={updateField}
                className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-3 dark:border-slate-600"
                placeholder={t.occupationPlaceholder}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                {t.student}
              </label>
              <select
                name="isStudent"
                value={form.isStudent}
                onChange={updateField}
                className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-3 dark:border-slate-600"
              >
                <option value="">{t.select}</option>
                <option value="true">{t.yes}</option>
                <option value="false">{t.no}</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                {t.farmer}
              </label>
              <select
                name="isFarmer"
                value={form.isFarmer}
                onChange={updateField}
                className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-3 dark:border-slate-600"
              >
                <option value="">{t.select}</option>
                <option value="true">{t.yes}</option>
                <option value="false">{t.no}</option>
              </select>
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <h2 className="border-b border-slate-200 pb-3 text-lg font-bold text-slate-900 dark:border-slate-700 dark:text-white">
            {t.location}
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">
                {t.district}
              </label>
              <input
                name="district"
                value={form.district}
                onChange={updateField}
                className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-3 dark:border-slate-600"
                placeholder={t.districtPlaceholder}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                {t.state}
              </label>
              <input
                name="state"
                value={form.state}
                onChange={updateField}
                className="w-full rounded-lg border border-slate-300 bg-slate-100 px-3 py-3 dark:border-slate-600 dark:bg-slate-800"
                readOnly
              />
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <h2 className="border-b border-slate-200 pb-3 text-lg font-bold text-slate-900 dark:border-slate-700 dark:text-white">
            {t.filters}
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">
                {t.schemeCategory}
              </label>
              <select
                name="filterCategory"
                value={form.filterCategory}
                onChange={updateField}
                disabled={categoryLoading}
                className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-3 dark:border-slate-600"
              >
                <option value="">{t.allCategories}</option>

                {categories.map((category) => (
                  <option key={category.id} value={category.slug}>
                    {category.name?.[language] || category.name?.en}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                {t.government}
              </label>
              <select
                name="governmentLevel"
                value={form.governmentLevel}
                onChange={updateField}
                className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-3 dark:border-slate-600"
              >
                <option value="">{t.allLevels}</option>
                <option value="central">{t.central}</option>
                <option value="state">{t.stateGovernment}</option>
              </select>
            </div>
          </div>
        </section>

        {error && (
          <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-4 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Search size={19} />
          {loading ? t.checking : t.submit}
        </button>
      </form>

      {results && (
        <section className="space-y-5">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {t.results}
          </h2>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [t.total, results.summary?.totalChecked ?? 0],
              [t.eligible, results.summary?.potentiallyEligible ?? 0],
              [t.notEligible, results.summary?.notEligible ?? 0],
              [t.moreInfo, results.summary?.needsMoreInformation ?? 0],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900"
              >
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {label}
                </p>
                <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
                  {value}
                </p>
              </div>
            ))}
          </div>

          {results.results?.length ? (
            <div className="space-y-4">
              {results.results.map((item) => (
                <article
                  key={item.schemeId}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-bold text-slate-900 dark:text-white">
                      {getSchemeName(item.name)}
                    </h3>

                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-semibold ${getStatusColor(item.eligibilityStatus)}`}
                    >
                      {getStatusLabel(item.eligibilityStatus)}
                    </span>
                  </div>

                  {item.matchPercentage !== undefined && (
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                      {item.matchPercentage}% conditions matched
                    </p>
                  )}

                  {item.matchedRules?.length > 0 && (
                    <div className="mt-4">
                      <p className="mb-2 text-sm font-semibold text-green-700 dark:text-green-400">
                        {t.matched}
                      </p>

                      {item.matchedRules.map((rule, index) => (
                        <p
                          key={index}
                          className="text-sm text-slate-600 dark:text-slate-300"
                        >
                          • {rule.message}
                        </p>
                      ))}
                    </div>
                  )}

                  {item.unmatchedRules?.length > 0 && (
                    <div className="mt-4">
                      <p className="mb-2 text-sm font-semibold text-red-700 dark:text-red-400">
                        {t.unmatched}
                      </p>

                      {item.unmatchedRules.map((rule, index) => (
                        <p
                          key={index}
                          className="text-sm text-slate-600 dark:text-slate-300"
                        >
                          • {rule.message}
                        </p>
                      ))}
                    </div>
                  )}

                  {item.missingInformation?.length > 0 && (
                    <div className="mt-4">
                      <p className="mb-2 text-sm font-semibold text-amber-700 dark:text-amber-400">
                        {t.missing}
                      </p>

                      {item.missingInformation.map((info, index) => (
                        <p
                          key={index}
                          className="text-sm text-slate-600 dark:text-slate-300"
                        >
                          • {typeof info === "string"
                            ? info
                            : info.message || info.field}
                        </p>
                      ))}
                    </div>
                  )}

                  <Link
                    href={`/citizen/schemes/${item.schemeId}`}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-green-700 hover:underline dark:text-green-400"
                  >
                    <CheckCircle2 size={16} />
                    {t.view}
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <p className="rounded-xl bg-white p-5 text-slate-600 dark:bg-slate-900 dark:text-slate-300">
              {t.noResults}
            </p>
          )}

          <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-200">
            <Info size={19} className="shrink-0" />
            {t.disclaimer}
          </div>
        </section>
      )}
    </div>
  );
}
