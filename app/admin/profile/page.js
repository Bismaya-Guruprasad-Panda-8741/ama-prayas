
"use client";

import { useEffect, useState } from "react";
import {
  UserRound,
  ShieldCheck,
  Building2,
  Pencil,
  Save,
  X,
  LockKeyhole,
  CalendarDays,
  MapPin,
  Phone,
  Mail,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

export default function AdminProfilePage() {
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadProfile() {
      try {
        const response = await fetch("/api/auth/me", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Unable to load profile."
          );
        }

        const user = result.data.user;

        if (user.role !== "admin") {
          throw new Error("Administrator access required.");
        }

        if (isMounted) {
          setProfile(user);
          setForm({
            fullName: user.fullName || "",
            phone: user.phone || "",
          });
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadProfile();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleEdit = () => {
    setForm({
      fullName: profile.fullName || "",
      phone: profile.phone || "",
    });
    setError("");
    setSuccess("");
    setIsEditing(true);
  };

  const handleCancel = () => {
    setForm({
      fullName: profile.fullName || "",
      phone: profile.phone || "",
    });
    setError("");
    setIsEditing(false);
  };

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSave = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (form.fullName.trim().length < 2) {
      setError("Full name must contain at least 2 characters.");
      return;
    }

    setIsSaving(true);

    try {
      const response = await fetch("/api/auth/me", {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: form.fullName,
          phone: form.phone,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to update profile."
        );
      }

      const updatedUser = result.data.user;

      setProfile(updatedUser);
      setForm({
        fullName: updatedUser.fullName || "",
        phone: updatedUser.phone || "",
      });

      setIsEditing(false);
      setSuccess("Your profile has been updated successfully.");
    } catch (err) {
      setError(err.message || "Profile update failed.");
    } finally {
      setIsSaving(false);
    }
  };

  const formatDate = (date) => {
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
  };

  if (isLoading) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#F7F9FC] dark:bg-[#0B1727]">
        <div className="text-center">
          <LoaderCircle
            size={36}
            className="mx-auto animate-spin text-[#138808]"
          />
          <p className="mt-4 text-sm text-slate-500">
            Loading administrator profile...
          </p>
        </div>
      </main>
    );
  }

  if (!profile) {
    return (
      <main className="min-h-screen bg-[#F7F9FC] px-4 py-12 dark:bg-[#0B1727]">
        <div className="mx-auto max-w-xl rounded-2xl border border-red-200 bg-white p-8 text-center dark:border-red-900 dark:bg-[#16263A]">
          <AlertCircle
            size={36}
            className="mx-auto text-red-500"
          />
          <h1 className="mt-4 text-xl font-bold">
            Unable to Load Profile
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            {error || "Please log in again and try once more."}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 rounded-xl bg-[#138808] px-5 py-3 text-sm font-semibold text-white"
          >
            Try Again
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F9FC] px-4 py-8 text-[#172B4D] dark:bg-[#0B1727] dark:text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl">

        <div className="mb-8">
          <p className="mb-2 text-sm font-medium text-[#138808]">
            Admin Management
          </p>
          <h1 className="text-3xl font-bold">My Profile</h1>
          <p className="mt-2 text-sm text-[#64748B] dark:text-slate-400">
            View and manage your administrator account information.
          </p>
        </div>

        {error && (
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300">
            <AlertCircle size={19} />
            {error}
          </div>
        )}

        {success && (
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700 dark:border-green-900 dark:bg-green-950/30 dark:text-green-300">
            <CheckCircle2 size={19} />
            {success}
          </div>
        )}


        <section className="mb-6 overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white shadow-sm dark:border-slate-700 dark:bg-[#16263A]">

          {/* Subtle Tricolour Accent */}
          <div className="flex h-2 w-full">
            <div className="w-1/3 bg-[#FF9933]" />
            <div className="w-1/3 bg-white" />
            <div className="w-1/3 bg-[#138808]" />
          </div>

          <div className="px-6 py-6">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

              {/* Admin Identity */}
              <div className="flex min-w-0 items-center gap-4">

                {/* Clearly Visible Profile Icon */}
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-2 border-[#FF9933] bg-[#FFF3E5] text-[#1B365D] shadow-sm">
                  <UserRound size={42} strokeWidth={1.8} />
                </div>

                <div className="min-w-0">
                  <h2 className="break-words text-xl font-bold text-[#1B365D] dark:text-white">
                    {profile.fullName}
                  </h2>

                  <p className="mt-1 text-sm font-medium text-[#64748B] dark:text-slate-400">
                    System Administrator
                  </p>

                  <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-[#138808]">
                    <ShieldCheck size={14} />
                    Verified Admin Account
                  </div>
                </div>
              </div>

              {/* Edit Profile */}
              {!isEditing && (
                <button
                  onClick={handleEdit}
                  className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#FF9933] px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                >
                  <Pencil size={17} />
                  Edit Profile
                </button>
              )}

            </div>
          </div>

        </section>


        <div className="grid gap-6 lg:grid-cols-3">

          <section className="rounded-2xl border border-[#E5EAF0] bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-[#16263A] lg:col-span-2">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-orange-50 p-3 text-[#FF9933]">
                <UserRound size={21} />
              </div>
              <div>
                <h3 className="font-bold">Personal Information</h3>
                <p className="text-xs text-[#64748B] dark:text-slate-400">
                  Your administrator details
                </p>
              </div>
            </div>

            <form onSubmit={handleSave}>
              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Full Name
                  </label>
                  <input
                    required
                    minLength={2}
                    maxLength={100}
                    disabled={!isEditing || isSaving}
                    value={isEditing ? form.fullName : profile.fullName}
                    onChange={(event) =>
                      updateField("fullName", event.target.value)
                    }
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-[#E5EAF0] bg-[#F7F9FC] px-4 py-3 text-sm outline-none focus:border-[#FF9933] disabled:opacity-75 dark:border-slate-600 dark:bg-[#0B1727]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B]" />
                    <input
                      disabled
                      value={profile.email || ""}
                      className="w-full rounded-xl border border-[#E5EAF0] bg-[#F7F9FC] py-3 pl-10 pr-4 text-sm opacity-90 dark:border-slate-600 dark:bg-[#0B1727]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    District
                  </label>
                  <div className="relative">
                    <MapPin size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B]" />
                    <input
                      disabled
                      value={profile.district || ""}
                      className="w-full rounded-xl border border-[#E5EAF0] bg-[#F7F9FC] py-3 pl-10 pr-4 text-sm opacity-90 dark:border-slate-600 dark:bg-[#0B1727]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B]"
                    />
                    <input
                      type="tel"
                      maxLength={20}
                      disabled={!isEditing || isSaving}
                      value={isEditing ? form.phone : profile.phone}
                      onChange={(event) =>
                        updateField("phone", event.target.value)
                      }
                      placeholder="Enter phone number"
                      className="w-full rounded-xl border border-[#E5EAF0] bg-[#F7F9FC] py-3 pl-10 pr-4 text-sm outline-none focus:border-[#FF9933] disabled:opacity-75 dark:border-slate-600 dark:bg-[#0B1727]"
                    />
                  </div>
                </div>
              </div>

              {isEditing && (
                <div className="mt-6 flex flex-col-reverse gap-3 border-t border-[#E5EAF0] pt-5 dark:border-slate-700 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={handleCancel}
                    className="flex items-center justify-center gap-2 rounded-xl border border-[#E5EAF0] px-5 py-3 text-sm font-semibold hover:bg-gray-50 disabled:opacity-50 dark:border-slate-600 dark:hover:bg-slate-700"
                  >
                    <X size={17} />
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={isSaving}
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#138808] px-5 py-3 text-sm font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSaving ? (
                      <LoaderCircle size={17} className="animate-spin" />
                    ) : (
                      <Save size={17} />
                    )}
                    {isSaving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              )}
            </form>
          </section>

          <section className="rounded-2xl border border-[#E5EAF0] bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-[#16263A]">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-green-50 p-3 text-[#138808]">
                <ShieldCheck size={21} />
              </div>
              <div>
                <h3 className="font-bold">Account Details</h3>
                <p className="text-xs text-[#64748B] dark:text-slate-400">
                  Account permissions
                </p>
              </div>
            </div>

            <div className="space-y-5">

              <div>
                <p className="mb-2 text-xs text-[#64748B] dark:text-slate-400">
                  Account Role
                </p>
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <ShieldCheck size={17} className="text-[#138808]" />
                  {profile.role === "admin" ? "Administrator" : profile.role}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs text-[#64748B] dark:text-slate-400">
                  Account Status
                </p>
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${profile.isActive
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                    }`}
                >
                  {profile.isActive ? "Active" : "Inactive"}
                </span>
              </div>

              <div>
                <p className="mb-2 text-xs text-[#64748B] dark:text-slate-400">
                  Preferred Language
                </p>
                <p className="text-sm font-medium">
                  {profile.preferredLanguage === "or" ? "Odia" : "English"}
                </p>
              </div>

              <div>
                <p className="mb-2 text-xs text-[#64748B] dark:text-slate-400">
                  Account Created
                </p>
                <div className="flex items-center gap-2 text-sm font-medium">
                  <CalendarDays size={16} />
                  {formatDate(profile.createdAt)}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs text-[#64748B] dark:text-slate-400">
                  Account Security
                </p>
                <div className="flex items-center gap-2 text-sm font-medium">
                  <LockKeyhole size={16} />
                  Session authenticated
                </div>
              </div>

            </div>
          </section>
        </div>

        <section className="mt-6 rounded-2xl border border-[#E5EAF0] bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-[#16263A]">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-orange-50 p-3 text-[#FF9933]">
              <Building2 size={22} />
            </div>
            <div>
              <h3 className="font-bold">
                AMA PRAYAS Administration
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#64748B] dark:text-slate-400">
                This administrative workspace helps authorized
                administrators manage government schemes and
                their categories for the AMA PRAYAS platform.
              </p>
            </div>
          </div>
        </section>

        <p className="mt-5 text-center text-xs text-[#64748B] dark:text-slate-500">
          Your profile information is securely retrieved from your
          authenticated account.
        </p>

      </div>
    </main>
  );
}
