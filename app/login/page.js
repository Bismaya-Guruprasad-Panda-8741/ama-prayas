
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  UserRound,
  LockKeyhole,
  Mail,
  Eye,
  EyeOff,
  Languages,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [role, setRole] = useState("citizen");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [language, setLanguage] = useState("en");

  const isOdia = language === "or";

  async function handleLogin(event) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError(
        isOdia
          ? "ଦୟାକରି ଇମେଲ୍ ଏବଂ ପାସୱାର୍ଡ ଦିଅନ୍ତୁ।"
          : "Please enter your email and password."
      );
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          email: email.trim(),
          password,
          role,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message ||
            (isOdia ? "ଲଗଇନ୍ ବିଫଳ ହେଲା।" : "Login failed. Please try again.")
        );
      }

      const user = result.data?.user;

      if (!user || user.role !== role) {
        throw new Error(
          isOdia
            ? "ଖାତାର ଭୂମିକା ମେଳ ଖାଉନାହିଁ।"
            : "The account role does not match the selected portal."
        );
      }

      const expectedPath =
        user.role === "admin"
          ? "/admin/dashboard"
          : "/citizen/dashboard";

      if (result.data?.redirectTo !== expectedPath) {
        throw new Error(
          isOdia
            ? "ସର୍ଭରରୁ ଅବୈଧ ରିଡାଇରେକ୍ଟ ପଥ ମିଳିଲା।"
            : "The server returned an unexpected redirect path."
        );
      }

      router.replace(expectedPath);
    } catch (err) {
      setError(
        err.message ||
          (isOdia
            ? "କିଛି ତ୍ରୁଟି ହୋଇଛି। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।"
            : "Something went wrong. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen flex-col bg-[#F7F9FC]">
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
            className="flex items-center gap-2 rounded-lg border border-[#E5EAF0] px-3 py-2 text-sm font-semibold text-[#1B365D] hover:bg-[#F7F9FC]"
          >
            <Languages size={17} />
            {isOdia ? "English" : "ଓଡ଼ିଆ"}
          </button>
        </div>
      </header>

      {/* Login Content */}
      <section className="flex flex-1 items-center justify-center px-5 py-12">
        <div className="w-full max-w-md">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#64748B] hover:text-[#1B365D]"
          >
            <ArrowLeft size={17} />
            {isOdia ? "ମୂଳପୃଷ୍ଠାକୁ ଫେରନ୍ତୁ" : "Back to Home"}
          </Link>

          <div className="rounded-3xl border border-[#E5EAF0] bg-white p-7 shadow-sm sm:p-9">
            <div className="mb-7 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF6ED] text-[#138808]">
                <ShieldCheck size={32} />
              </div>

              <h1 className="text-3xl font-extrabold text-[#172B4D]">
                {isOdia ? "ସ୍ୱାଗତ!" : "Welcome Back!"}
              </h1>

              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                {isOdia
                  ? "ଆପଣଙ୍କ ଖାତାରେ ଲଗଇନ୍ କରନ୍ତୁ।"
                  : "Sign in to your AMA-PRAYAS account."}
              </p>
            </div>

            {/* Role Selection */}
            <div className="mb-7">
              <p className="mb-3 text-sm font-semibold text-[#172B4D]">
                {isOdia ? "ଲଗଇନ୍ ପୋର୍ଟାଲ୍ ବାଛନ୍ତୁ" : "Select Login Portal"}
              </p>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setRole("citizen");
                    setError("");
                  }}
                  className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition ${
                    role === "citizen"
                      ? "border-[#138808] bg-[#EAF6ED] text-[#138808]"
                      : "border-[#E5EAF0] text-[#64748B] hover:bg-[#F7F9FC]"
                  }`}
                >
                  <UserRound size={25} />
                  <span className="text-sm font-bold">
                    {isOdia ? "ନାଗରିକ" : "Citizen"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setRole("admin");
                    setError("");
                  }}
                  className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition ${
                    role === "admin"
                      ? "border-[#1B365D] bg-[#EEF3FA] text-[#1B365D]"
                      : "border-[#E5EAF0] text-[#64748B] hover:bg-[#F7F9FC]"
                  }`}
                >
                  <ShieldCheck size={25} />
                  <span className="text-sm font-bold">
                    {isOdia ? "ଆଡମିନ୍" : "Admin"}
                  </span>
                </button>
              </div>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-5">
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
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="w-full bg-transparent px-3 py-3.5 text-sm text-[#172B4D] outline-none"
                  />
                </div>
              </div>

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
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder={
                      isOdia ? "ପାସୱାର୍ଡ ଦିଅନ୍ତୁ" : "Enter your password"
                    }
                    autoComplete="current-password"
                    required
                    className="w-full bg-transparent px-3 py-3.5 text-sm text-[#172B4D] outline-none"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="text-[#64748B] hover:text-[#1B365D]"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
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
                    ? "ଲଗଇନ୍ ହେଉଛି..."
                    : "Signing in..."
                  : isOdia
                    ? "ଲଗଇନ୍ କରନ୍ତୁ"
                    : "Sign In"}

                {!loading && <ArrowRight size={19} />}
              </button>
            </form>

            <div className="mt-6 rounded-xl bg-[#F7F9FC] p-4 text-center">
              <p className="text-xs leading-5 text-[#64748B]">
                <ShieldCheck
                  size={15}
                  className="mr-1 inline text-[#138808]"
                />
                {isOdia
                  ? "ଆପଣଙ୍କ ଲଗଇନ୍ ସୁରକ୍ଷିତ ଭାବରେ ଯାଞ୍ଚ କରାଯାଏ।"
                  : "Your login is securely verified by the server."}
              </p>
            </div>
            <div className="mt-6 text-center">
  <p className="text-sm text-[#64748B]">
    Don&apos;t have an account?{" "}
    <Link
      href="/register"
      className="font-bold text-[#138808] hover:underline"
    >
      Register here
    </Link>
  </p>
</div>
          </div>

          <p className="mt-6 text-center text-xs text-[#64748B]">
            © 2026 AMA-PRAYAS. All rights reserved.
          </p>
        </div>
      </section>
    </main>
  );
}

