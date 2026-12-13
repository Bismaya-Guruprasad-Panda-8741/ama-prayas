"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ExternalLink,
  FileText,
  Gift,
  ClipboardCheck,
  ShieldCheck,
  Globe,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  Building2,
  CalendarDays,
} from "lucide-react";

function getText(value, language) {
  if (!value) return "Not available";
  if (typeof value === "string") return value;
  return value[language] || value.en || value.or || "Not available";
}

function formatDate(date) {
  if (!date) return "Not available";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not available";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function SchemeDetailsContent() {
  const params = useParams();
  const id = params?.id;

  const [scheme, setScheme] = useState(null);
  const [language, setLanguage] = useState("en");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadScheme = useCallback(
    async (signal) => {
      if (!id) return;

      try {
        setLoading(true);
        setError("");

        const response = await fetch(`/api/schemes/${id}`, {
          method: "GET",
          credentials: "include",
          signal,
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Unable to retrieve scheme details."
          );
        }

        const schemeData = result.data?.scheme;

        if (!schemeData) {
          throw new Error("Scheme information is unavailable.");
        }

        setScheme(schemeData);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
          setScheme(null);
        }
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [id]
  );

  useEffect(() => {
    if (!id) return;

    const controller = new AbortController();

    const timer = setTimeout(() => {
      loadScheme(controller.signal);
    }, 0);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [id, loadScheme]);

  function handleRetry() {
    loadScheme();
  }

const schemeName = getText(scheme?.name, language);

const rawDescription = getText(scheme?.description, language);

const description = rawDescription
  .replace(/\n*Import note:[\s\S]*$/i, "")
  .trim();

const department = getText(scheme?.department, language);
  const categoryName = getText(scheme?.category?.name, language);

  const benefits = scheme?.benefits || [];
  const eligibilityRules = scheme?.eligibility?.rules || [];
  const documents = scheme?.documentsRequired || [];
  const applicationSteps = scheme?.applicationProcess || [];
  const officialLinks = scheme?.officialLinks || [];

  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-green-600" />

        <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
          Loading scheme details...
        </p>
      </div>
    );
  }

  if (error || !scheme) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
        <div className="mb-5 rounded-full bg-red-50 p-4 text-red-600 dark:bg-red-950/40 dark:text-red-400">
          <AlertCircle size={32} />
        </div>

        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Scheme Not Available
        </h1>

        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
          {error || "We could not find this scheme."}
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={handleRetry}
            className="flex items-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
          >
            <RefreshCw size={16} />
            Try Again
          </button>

          <Link
            href="/citizen/schemes"
            className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Back to Schemes
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-7 pb-10">
      {/* Top navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/citizen/schemes"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-green-700 dark:text-slate-300 dark:hover:text-green-400"
        >
          <ArrowLeft size={18} />
          Back to Schemes
        </Link>

        {/* Language selector */}
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-800">
          <Globe size={17} className="ml-2 text-slate-500 dark:text-slate-300" />

          <button
            onClick={() => setLanguage("en")}
            className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${language === "en"
              ? "bg-green-700 text-white"
              : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
              }`}
          >
            English
          </button>

          <button
            onClick={() => setLanguage("or")}
            className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${language === "or"
              ? "bg-green-700 text-white"
              : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
              }`}
          >
            ଓଡ଼ିଆ
          </button>
        </div>
      </div>

      {/* Scheme heading */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <div className="h-2 bg-gradient-to-r from-[#FF9933] via-white to-[#138808]" />

        <div className="p-6 sm:p-8">
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-800 dark:bg-green-950/50 dark:text-green-300">
              {categoryName}
            </span>

            <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold capitalize text-orange-800 dark:bg-orange-950/40 dark:text-orange-300">
              {scheme.governmentLevel || "Government"}
            </span>

            {scheme.verification?.isVerified ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-950/50 dark:text-green-300">
                <ShieldCheck size={14} />
                Verified
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-950/50 dark:text-amber-300">
                <ShieldCheck size={14} />
                Verification Pending
              </span>
            )}
          </div>

          <h1 className="text-2xl font-bold leading-tight text-[#1B365D] sm:text-3xl dark:text-white">
            {schemeName}
          </h1>

          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
            {description}
          </p>

          {scheme.schemeCode && (
            <p className="mt-5 text-xs font-medium text-slate-500 dark:text-slate-400">
              Scheme Code: {scheme.schemeCode}
            </p>
          )}

          {scheme.department && (
            <div className="mt-5 flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
              <Building2
                size={18}
                className="mt-0.5 shrink-0 text-green-700 dark:text-green-400"
              />
              <span>{department}</span>
            </div>
          )}
        </div>
      </section>

      {/* Benefits */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800 sm:p-8">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-orange-50 p-3 text-orange-600 dark:bg-orange-950/40 dark:text-orange-300">
            <Gift size={22} />
          </div>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {language === "en" ? "Scheme Benefits" : "ଯୋଜନାର ଲାଭ"}
          </h2>
        </div>

        {benefits.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit, index) => (
              <div
                key={benefit._id || index}
                className="rounded-xl border border-slate-100 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-900/50"
              >
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  {getText(benefit.title, language)}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {getText(benefit.description, language)}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No benefit information is currently available.
          </p>
        )}
      </section>

      {/* Eligibility */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800 sm:p-8">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-green-50 p-3 text-green-700 dark:bg-green-950/40 dark:text-green-300">
            <ClipboardCheck size={22} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {language === "en" ? "Eligibility Criteria" : "ଯୋଗ୍ୟତା ମାନଦଣ୍ଡ"}
            </h2>

            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Logic: {scheme.eligibility?.logic || "AND"}
            </p>
          </div>
        </div>

        {eligibilityRules.length > 0 ? (
          <div className="space-y-3">
            {eligibilityRules.map((rule, index) => (
              <div
                key={rule._id || index}
                className="flex gap-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-900/50"
              >
                <CheckCircle2
                  size={19}
                  className="mt-0.5 shrink-0 text-green-600 dark:text-green-400"
                />

                <div>
                  <p className="text-sm font-semibold text-slate-800 dark:text-white">
                    {getText(rule.description, language)}
                  </p>

                  {rule.required === false && (
                    <span className="mt-1 inline-block text-xs text-slate-500 dark:text-slate-400">
                      Optional condition
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Eligibility details are not currently available.
          </p>
        )}

        {scheme.eligibility?.additionalNotes && (
          <div className="mt-5 rounded-xl border border-orange-200 bg-orange-50 p-4 dark:border-orange-900 dark:bg-orange-950/30">
            <p className="text-sm font-semibold text-orange-900 dark:text-orange-300">
              Additional Information
            </p>

            <p className="mt-2 text-sm leading-6 text-orange-800 dark:text-orange-200">
              {getText(scheme.eligibility.additionalNotes, language)}
            </p>
          </div>
        )}
      </section>

      {/* Required documents */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800 sm:p-8">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-3 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300">
            <FileText size={22} />
          </div>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {language === "en" ? "Required Documents" : "ଆବଶ୍ୟକୀୟ ଦଲିଲ"}
          </h2>
        </div>

        {documents.length > 0 ? (
          <div className="space-y-3">
            {documents.map((document, index) => (
              <div
                key={document._id || index}
                className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-slate-100 p-4 dark:border-slate-700"
              >
                <div>
                  <p className="font-semibold text-slate-800 dark:text-white">
                    {getText(document.name, language)}
                  </p>

                  {document.description && (
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      {getText(document.description, language)}
                    </p>
                  )}
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${document.isMandatory
                    ? "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300"
                    : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                    }`}
                >
                  {document.isMandatory ? "Mandatory" : "Optional"}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No document information is currently available.
          </p>
        )}
      </section>

      {/* Application process */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800 sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-purple-50 p-3 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300">
            <ClipboardCheck size={22} />
          </div>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {language === "en" ? "How to Apply" : "ଆବେଦନ ପ୍ରକ୍ରିୟା"}
          </h2>
        </div>

        {applicationSteps.length > 0 ? (
          <div className="space-y-5">
            {applicationSteps.map((step, index) => (
              <div key={step._id || index} className="flex gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-700 text-sm font-bold text-white">
                  {step.stepNumber || index + 1}
                </div>

                <div className="flex-1 border-b border-slate-100 pb-5 dark:border-slate-700">
                  <h3 className="font-semibold text-slate-900 dark:text-white">
                    {getText(step.title, language)}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {getText(step.description, language)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Application instructions are not currently available.
          </p>
        )}
      </section>

      {/* Official links */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800 sm:p-8">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-3 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300">
            <Globe size={22} />
          </div>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {language === "en" ? "Official Resources" : "ଅଫିସିଆଲ୍ ସୂତ୍ର"}
          </h2>
        </div>

        {officialLinks.length > 0 ? (
          <div className="space-y-3">
            {officialLinks.map((link, index) => (
              <div
                key={link._id || index}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 p-4 dark:border-slate-700"
              >
                <div>
                  <p className="font-semibold text-slate-800 dark:text-white">
                    {link.title || "Official Website"}
                  </p>

                  <p className="mt-1 text-xs capitalize text-slate-500 dark:text-slate-400">
                    {link.type || "Resource"}
                    {link.isVerified ? " · Verified" : ""}
                  </p>
                </div>

                {link.url && (
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-800"
                  >
                    Visit Website
                    <ExternalLink size={15} />
                  </a>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No official links are currently available.
          </p>
        )}
      </section>


      {/* Verification information */}
      <section
        className={`rounded-2xl border p-5 ${scheme.verification?.isVerified
          ? "border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950/30"
          : "border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/30"
          }`}
      >
        <div className="flex items-start gap-3">
          <ShieldCheck
            size={22}
            className={`mt-0.5 shrink-0 ${scheme.verification?.isVerified
              ? "text-green-700 dark:text-green-400"
              : "text-amber-700 dark:text-amber-400"
              }`}
          />

          <div>
            <h2
              className={`font-bold ${scheme.verification?.isVerified
                ? "text-green-900 dark:text-green-300"
                : "text-amber-900 dark:text-amber-300"
                }`}
            >
              {scheme.verification?.isVerified
                ? "Scheme Information & Verification"
                : "Demo Information — Verification Pending"}
            </h2>

            <p
              className={`mt-2 text-sm leading-6 ${scheme.verification?.isVerified
                ? "text-green-800 dark:text-green-200"
                : "text-amber-800 dark:text-amber-200"
                }`}
            >
              {scheme.verification?.isVerified
                ? "This scheme information is marked as verified in our database."
                : "This scheme information has not been verified. It is displayed for demonstration and informational purposes only. Its current availability, eligibility conditions and benefits have not been confirmed. Please consult the relevant official government department before applying."}
            </p>

            <div
              className={`mt-3 flex items-center gap-2 text-xs ${scheme.verification?.isVerified
                ? "text-green-800 dark:text-green-300"
                : "text-amber-800 dark:text-amber-300"
                }`}
            >
              <CalendarDays size={15} />
              Last checked: {formatDate(scheme.verification?.lastCheckedAt)}
            </div>
          </div>
        </div>
      </section>

      {/* Important disclaimer */}
      <div className="rounded-xl border border-orange-200 bg-orange-50 p-5 dark:border-orange-900 dark:bg-orange-950/30">
        <p className="text-sm leading-6 text-orange-900 dark:text-orange-200">
          <strong>Important Notice:</strong> Eligibility information on
          AMA-PRAYAS is indicative and provided for assistance only. Final
          eligibility and approval are determined by the relevant government
          authority. Always confirm the latest requirements through official
          government sources.
        </p>
      </div>
    </div>
  );
}

export default function SchemeDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
            Loading scheme details...
          </p>
        </div>
      }
    >
      <SchemeDetailsContent />
    </Suspense>
  );
}