
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  UserRound,
  Mail,
  Phone,
  LockKeyhole,
  MapPin,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Eye,
  EyeOff,
  Languages,
  X,
} from "lucide-react";

export default function RegisterPage() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    preferredLanguage: "en",
    district: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [registered, setRegistered] = useState(false);

  const [language, setLanguage] = useState("en");
  const isOdia = language === "or";

  function updateField(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleRegister(event) {
    event.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError(
        isOdia
          ? "ପାସୱାର୍ଡ ମେଳ ଖାଉନାହିଁ।"
          : "Passwords do not match."
      );
      return;
    }

    if (form.password.length < 8) {
      setError(
        isOdia
          ? "ପାସୱାର୍ଡ ଅତିକମରେ ୮ ଅକ୍ଷର ହେବା ଆବଶ୍ୟକ।"
          : "Password must contain at least 8 characters."
      );
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          password: form.password,
          preferredLanguage: form.preferredLanguage,
          district: form.district.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message ||
            (isOdia
              ? "ପଞ୍ଜୀକରଣ ବିଫଳ ହେଲା। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।"
              : "Registration failed. Please try again.")
        );
      }

      setRegistered(true);
    } catch (err) {
      setError(
        err.message ||
          (isOdia
            ? "କିଛି ତ୍ରୁଟି ହୋଇଛି।"
            : "Something went wrong. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F7F9FC]">
      {/* Header */}
      <header className="border-b border-[#E5EAF0] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B365D] font-bold text-white">
              AP
            </div>

            <div>
              <p className="text-lg font-extrabold text-[#172B4D]">
                AMA-PRAYAS
              </p>
              <p className="text-xs text-[#64748B]">
                Government Scheme Discovery
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={() =>
              setLanguage((current) => (current === "en" ? "or" : "en"))
            }
            className="flex items-center gap-2 rounded-lg border border-[#E5EAF0] px-3 py-2 text-sm font-semibold text-[#1B365D]"
          >
            <Languages size={17} />
            {isOdia ? "English" : "ଓଡ଼ିଆ"}
          </button>
        </div>
      </header>

      {/* Registration Form */}
      <section className="px-5 py-12">
        <div className="mx-auto max-w-xl">
          <Link
            href="/login"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#64748B] hover:text-[#1B365D]"
          >
            <ArrowLeft size={17} />
            {isOdia ? "ଲଗଇନ୍ ପୃଷ୍ଠାକୁ ଫେରନ୍ତୁ" : "Back to Login"}
          </Link>

          <div className="rounded-3xl border border-[#E5EAF0] bg-white p-7 shadow-sm sm:p-9">
            <div className="mb-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF6ED] text-[#138808]">
                <UserRound size={32} />
              </div>

              <h1 className="text-3xl font-extrabold text-[#172B4D]">
                {isOdia ? "ନୂତନ ଖାତା ଖୋଲନ୍ତୁ" : "Create Your Account"}
              </h1>

              <p className="mt-3 text-sm leading-6 text-[#64748B]">
                {isOdia
                  ? "AMA-PRAYAS ରେ ଯୋଗଦିଅନ୍ତୁ ଏବଂ ସରକାରୀ ଯୋଜନା ବିଷୟରେ ଜାଣନ୍ତୁ।"
                  : "Join AMA-PRAYAS and discover government schemes that may benefit you."}
              </p>

              <span className="mt-4 inline-block rounded-full bg-[#EAF6ED] px-4 py-1.5 text-xs font-bold text-[#138808]">
                {isOdia ? "ନାଗରିକ ପଞ୍ଜୀକରଣ" : "CITIZEN REGISTRATION"}
              </span>
            </div>

            <form onSubmit={handleRegister} className="space-y-5">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-2 block text-sm font-semibold text-[#172B4D]"
                >
                  {isOdia ? "ପୂର୍ଣ୍ଣ ନାମ" : "Full Name"}
                </label>

                <div className="flex items-center rounded-xl border border-[#E5EAF0] px-4 focus-within:border-[#1B365D]">
                  <UserRound size={19} className="text-[#64748B]" />
                  <input
                    id="fullName"
                    name="fullName"
                    value={form.fullName}
                    onChange={updateField}
                    placeholder={isOdia ? "ଆପଣଙ୍କ ନାମ" : "Enter your full name"}
                    required
                    autoComplete="name"
                    className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-[#172B4D]"
                >
                  {isOdia ? "ଇମେଲ୍ ଠିକଣା" : "Email Address"}
                </label>

                <div className="flex items-center rounded-xl border border-[#E5EAF0] px-4 focus-within:border-[#1B365D]">
                  <Mail size={19} className="text-[#64748B]" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={updateField}
                    placeholder="you@example.com"
                    required
                    autoComplete="email"
                    className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-semibold text-[#172B4D]"
                >
                  {isOdia ? "ମୋବାଇଲ୍ ନମ୍ବର" : "Phone Number"}
                </label>

                <div className="flex items-center rounded-xl border border-[#E5EAF0] px-4 focus-within:border-[#1B365D]">
                  <Phone size={19} className="text-[#64748B]" />
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={updateField}
                    placeholder="9876543210"
                    autoComplete="tel"
                    className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                  />
                </div>
              </div>

              {/* District */}
              <div>
                <label
                  htmlFor="district"
                  className="mb-2 block text-sm font-semibold text-[#172B4D]"
                >
                  {isOdia ? "ଜିଲ୍ଲା" : "District"}
                </label>

                <div className="flex items-center rounded-xl border border-[#E5EAF0] px-4 focus-within:border-[#1B365D]">
                  <MapPin size={19} className="text-[#64748B]" />
                  <input
                    id="district"
                    name="district"
                    value={form.district}
                    onChange={updateField}
                    placeholder={isOdia ? "ଆପଣଙ୍କ ଜିଲ୍ଲା" : "Enter your district"}
                    className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                  />
                </div>
              </div>

              {/* Preferred Language */}
              <div>
                <label
                  htmlFor="preferredLanguage"
                  className="mb-2 block text-sm font-semibold text-[#172B4D]"
                >
                  {isOdia ? "ପସନ୍ଦର ଭାଷା" : "Preferred Language"}
                </label>

                <select
                  id="preferredLanguage"
                  name="preferredLanguage"
                  value={form.preferredLanguage}
                  onChange={updateField}
                  className="w-full rounded-xl border border-[#E5EAF0] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#1B365D]"
                >
                  <option value="en">English</option>
                  <option value="or">ଓଡ଼ିଆ (Odia)</option>
                </select>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-[#172B4D]"
                >
                  {isOdia ? "ପାସୱାର୍ଡ" : "Password"}
                </label>

                <div className="flex items-center rounded-xl border border-[#E5EAF0] px-4 focus-within:border-[#1B365D]">
                  <LockKeyhole size={19} className="text-[#64748B]" />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={updateField}
                    placeholder={isOdia ? "ପାସୱାର୍ଡ ତିଆରି କରନ୍ତୁ" : "Create a password"}
                    minLength={8}
                    required
                    autoComplete="new-password"
                    className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="text-[#64748B]"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>

                <p className="mt-2 text-xs text-[#64748B]">
                  {isOdia
                    ? "ପାସୱାର୍ଡ ଅତିକମରେ ୮ ଅକ୍ଷର ହେବା ଆବଶ୍ୟକ।"
                    : "Use at least 8 characters."}
                </p>
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-sm font-semibold text-[#172B4D]"
                >
                  {isOdia ? "ପାସୱାର୍ଡ ନିଶ୍ଚିତ କରନ୍ତୁ" : "Confirm Password"}
                </label>

                <div className="flex items-center rounded-xl border border-[#E5EAF0] px-4 focus-within:border-[#1B365D]">
                  <LockKeyhole size={19} className="text-[#64748B]" />
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    value={form.confirmPassword}
                    onChange={updateField}
                    placeholder={isOdia ? "ପାସୱାର୍ଡ ପୁଣି ଦିଅନ୍ତୁ" : "Enter password again"}
                    minLength={8}
                    required
                    autoComplete="new-password"
                    className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                  />
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B365D] px-5 py-3.5 font-bold text-white transition hover:bg-[#102A43] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading
                  ? isOdia
                    ? "ପଞ୍ଜୀକରଣ ହେଉଛି..."
                    : "Creating Account..."
                  : isOdia
                    ? "ଖାତା ତିଆରି କରନ୍ତୁ"
                    : "Create Account"}

                {!loading && <ArrowRight size={19} />}
              </button>
            </form>

            <div className="mt-7 border-t border-[#E5EAF0] pt-6 text-center">
              <p className="text-sm text-[#64748B]">
                {isOdia ? "ପୂର୍ବରୁ ଖାତା ଅଛି?" : "Already have an account?"}
                {" "}
                <Link
                  href="/login"
                  className="font-bold text-[#138808] hover:underline"
                >
                  {isOdia ? "ଲଗଇନ୍ କରନ୍ତୁ" : "Login"}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Success Popup */}
      {registered && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#102A43]/60 px-5 py-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="success-title"
        >
          <div className="relative w-full max-w-sm rounded-3xl bg-white p-8 text-center shadow-2xl">
            <button
              type="button"
              onClick={() => setRegistered(false)}
              aria-label="Close popup"
              className="absolute right-4 top-4 rounded-lg p-2 text-[#64748B] hover:bg-[#F7F9FC]"
            >
              <X size={20} />
            </button>

            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#EAF6ED] text-[#138808]">
              <CheckCircle size={45} />
            </div>

            <h2
              id="success-title"
              className="text-2xl font-extrabold text-[#172B4D]"
            >
              {isOdia ? "ପଞ୍ଜୀକରଣ ସଫଳ!" : "Registration Successful!"}
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#64748B]">
              {isOdia
                ? "ଆପଣଙ୍କ ନାଗରିକ ଖାତା ସଫଳତାର ସହିତ ତିଆରି ହୋଇଛି। ଏବେ ଲଗଇନ୍ କରନ୍ତୁ।"
                : "Your Citizen account has been created successfully. You can now log in using your email and password."}
            </p>

            <Link
              href="/login"
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#138808] px-5 py-3.5 font-bold text-white transition hover:bg-[#0F7006]"
            >
              {isOdia ? "ଲଗଇନ୍ କରନ୍ତୁ" : "Go to Login"}
              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
