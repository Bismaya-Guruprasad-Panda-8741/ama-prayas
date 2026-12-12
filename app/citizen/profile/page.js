
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  MapPin,
  ShieldCheck,
  Languages,
  RefreshCw,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";

const translations = {
  en: {
    title: "My Profile",
    subtitle: "View your registered account information.",
    name: "Full Name",
    email: "Email Address",
    district: "District",
    role: "Account Type",
    language: "Preferred Language",
    citizen: "Citizen",
    admin: "Administrator",
    english: "English",
    odia: "Odia",
    loading: "Loading profile...",
    error: "Unable to load your profile.",
    retry: "Try Again",
    dashboard: "Back to Dashboard",
    login: "Please log in to view your profile.",
  },
  or: {
    title: "ମୋର ପ୍ରୋଫାଇଲ୍",
    subtitle: "ଆପଣଙ୍କ ପଞ୍ଜୀକୃତ ଖାତାର ବିବରଣୀ ଦେଖନ୍ତୁ।",
    name: "ପୂର୍ଣ୍ଣ ନାମ",
    email: "ଇମେଲ୍ ଠିକଣା",
    district: "ଜିଲ୍ଲା",
    role: "ଖାତା ପ୍ରକାର",
    language: "ପସନ୍ଦର ଭାଷା",
    citizen: "ନାଗରିକ",
    admin: "ପ୍ରଶାସକ",
    english: "ଇଂରାଜୀ",
    odia: "ଓଡ଼ିଆ",
    loading: "ପ୍ରୋଫାଇଲ୍ ଲୋଡ୍ ହେଉଛି...",
    error: "ପ୍ରୋଫାଇଲ୍ ଲୋଡ୍ ହୋଇପାରିଲା ନାହିଁ।",
    retry: "ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ",
    dashboard: "ଡ୍ୟାସବୋର୍ଡକୁ ଫେରନ୍ତୁ",
    login: "ପ୍ରୋଫାଇଲ୍ ଦେଖିବା ପାଇଁ ଲଗଇନ୍ କରନ୍ତୁ।",
  },
};

function ProfileField({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
      <div className="rounded-lg bg-orange-50 p-3 text-orange-600 dark:bg-orange-950 dark:text-orange-400">
        <Icon size={20} />
      </div>

      <div className="min-w-0">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {label}
        </p>
        <p className="mt-1 break-words font-semibold text-slate-900 dark:text-white">
          {value || "—"}
        </p>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  const router = useRouter();

  const [profile, setProfile] = useState(null);
  const [language, setLanguage] = useState("en");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const t = translations[language];

  const loadProfile = useCallback(async (signal) => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/auth/me", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
        signal,
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        if (response.status === 401) {
          throw new Error("UNAUTHORIZED");
        }

        throw new Error(result.message || "Unable to load profile.");
      }

      setProfile(result.data.user);
    } catch (err) {
      if (err.name !== "AbortError") {
        setError(err.message || "Unable to load profile.");
      }
    } finally {
      if (!signal.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    const timer = setTimeout(() => {
      loadProfile(controller.signal);
    }, 0);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [loadProfile]);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            {t.title}
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            {t.subtitle}
          </p>
        </div>

        <select
          value={language}
          onChange={(event) => setLanguage(event.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          aria-label="Select language"
        >
          <option value="en">English</option>
          <option value="or">ଓଡ଼ିଆ</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-8 text-white">
          <div className="flex items-center gap-4">
            <div className="rounded-full bg-white/20 p-4">
              <User size={36} />
            </div>

            <div>
              <h2 className="text-2xl font-bold">
                {profile?.fullName || t.title}
              </h2>
              <p className="mt-1 text-sm text-white/90">
                {profile?.email || "AMA-PRAYAS"}
              </p>
            </div>
          </div>
        </div>

        <div className="p-6">
          {loading ? (
            <div className="flex items-center justify-center gap-3 py-16 text-slate-600 dark:text-slate-300">
              <RefreshCw className="animate-spin" size={20} />
              {t.loading}
            </div>
          ) : error ? (
            <div className="py-10 text-center">
              <AlertCircle
                className="mx-auto mb-3 text-red-500"
                size={36}
              />

              <p className="font-medium text-red-600 dark:text-red-400">
                {error === "UNAUTHORIZED" ? t.login : t.error}
              </p>

              {error === "UNAUTHORIZED" ? (
                <button
                  onClick={() => router.push("/login")}
                  className="mt-5 rounded-lg bg-orange-600 px-5 py-2 text-white hover:bg-orange-700"
                >
                  Login
                </button>
              ) : (
                <button
                  onClick={() => {
                    const controller = new AbortController();
                    loadProfile(controller.signal);
                  }}
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-2 text-white hover:bg-orange-700"
                >
                  <RefreshCw size={16} />
                  {t.retry}
                </button>
              )}
            </div>
          ) : profile ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <ProfileField
                icon={User}
                label={t.name}
                value={profile.fullName}
              />

              <ProfileField
                icon={Mail}
                label={t.email}
                value={profile.email}
              />

              <ProfileField
                icon={MapPin}
                label={t.district}
                value={profile.district || "Not provided"}
              />

              <ProfileField
                icon={ShieldCheck}
                label={t.role}
                value={
                  profile.role === "admin" ? t.admin : t.citizen
                }
              />

              <ProfileField
                icon={Languages}
                label={t.language}
                value={
                  profile.preferredLanguage === "or"
                    ? t.odia
                    : t.english
                }
              />
            </div>
          ) : null}
        </div>
      </div>

      <button
        onClick={() => router.push("/citizen/dashboard")}
        className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
      >
        <ArrowLeft size={18} />
        {t.dashboard}
      </button>
    </div>
  );
}
