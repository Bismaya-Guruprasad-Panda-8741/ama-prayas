
"use client";

import { useState } from "react";
import {
  UserRound,
  Mail,
  ShieldCheck,
  Building2,
  Pencil,
  Save,
  X,
  LockKeyhole,
  CalendarDays,
} from "lucide-react";

export default function AdminProfilePage() {
  const [isEditing, setIsEditing] = useState(false);

  // Temporary preview data. Real admin details will come from authentication.
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    department: "",
    phone: "",
  });

  const [form, setForm] = useState(profile);

  const handleEdit = () => {
    setForm(profile);
    setIsEditing(true);
  };

  const handleSave = (event) => {
    event.preventDefault();
    setProfile(form);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setForm(profile);
    setIsEditing(false);
  };

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  return (
    <main className="min-h-screen bg-[#F7F9FC] px-4 py-8 text-[#172B4D] dark:bg-[#0B1727] dark:text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-medium text-[#138808]">
            Admin Management
          </p>

          <h1 className="text-3xl font-bold">
            My Profile
          </h1>

          <p className="mt-2 text-sm text-[#64748B] dark:text-slate-400">
            View and manage your administrator account information.
          </p>
        </div>

        {/* Profile Header Card */}
        <section className="mb-6 overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white shadow-sm dark:border-slate-700 dark:bg-[#16263A]">
          <div className="h-32 bg-gradient-to-r from-[#102A43] via-[#1B365D] to-[#138808]" />

          <div className="px-6 pb-6">
            <div className="-mt-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="flex items-end gap-4">
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-[#FFF3E5] text-[#1B365D] shadow-md dark:border-[#16263A]">
                  <UserRound size={42} />
                </div>

                <div className="pb-1">
                  <h2 className="text-xl font-bold">
                    {profile.name || "Administrator"}
                  </h2>
                  <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
                    System Administrator
                  </p>
                </div>
              </div>

              {!isEditing && (
                <button
                  onClick={handleEdit}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#FF9933] px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                >
                  <Pencil size={17} />
                  Edit Profile
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Information Cards */}
        <div className="grid gap-6 lg:grid-cols-3">

          {/* Personal Information */}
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

                {/* Full Name */}
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Full Name
                  </label>
                  <input
                    disabled={!isEditing}
                    value={isEditing ? form.name : profile.name}
                    onChange={(event) =>
                      updateField("name", event.target.value)
                    }
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-[#E5EAF0] bg-[#F7F9FC] px-4 py-3 text-sm outline-none focus:border-[#FF9933] disabled:opacity-75 dark:border-slate-600 dark:bg-[#0B1727]"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    disabled={!isEditing}
                    value={isEditing ? form.email : profile.email}
                    onChange={(event) =>
                      updateField("email", event.target.value)
                    }
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-[#E5EAF0] bg-[#F7F9FC] px-4 py-3 text-sm outline-none focus:border-[#FF9933] disabled:opacity-75 dark:border-slate-600 dark:bg-[#0B1727]"
                  />
                </div>

                {/* Department */}
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Department
                  </label>
                  <input
                    disabled={!isEditing}
                    value={isEditing ? form.department : profile.department}
                    onChange={(event) =>
                      updateField("department", event.target.value)
                    }
                    placeholder="Enter department"
                    className="w-full rounded-xl border border-[#E5EAF0] bg-[#F7F9FC] px-4 py-3 text-sm outline-none focus:border-[#FF9933] disabled:opacity-75 dark:border-slate-600 dark:bg-[#0B1727]"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    disabled={!isEditing}
                    value={isEditing ? form.phone : profile.phone}
                    onChange={(event) =>
                      updateField("phone", event.target.value)
                    }
                    placeholder="Enter phone number"
                    className="w-full rounded-xl border border-[#E5EAF0] bg-[#F7F9FC] px-4 py-3 text-sm outline-none focus:border-[#FF9933] disabled:opacity-75 dark:border-slate-600 dark:bg-[#0B1727]"
                  />
                </div>
              </div>

              {isEditing && (
                <div className="mt-6 flex flex-col-reverse gap-3 border-t border-[#E5EAF0] pt-5 dark:border-slate-700 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="flex items-center justify-center gap-2 rounded-xl border border-[#E5EAF0] px-5 py-3 text-sm font-semibold hover:bg-gray-50 dark:border-slate-600 dark:hover:bg-slate-700"
                  >
                    <X size={17} />
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#138808] px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
                  >
                    <Save size={17} />
                    Save Changes
                  </button>
                </div>
              )}
            </form>
          </section>

          {/* Account Information */}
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
                  Administrator
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs text-[#64748B] dark:text-slate-400">
                  Account Status
                </p>
                <span className="inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                  Preview
                </span>
              </div>

              <div>
                <p className="mb-2 text-xs text-[#64748B] dark:text-slate-400">
                  Permissions
                </p>
                <p className="text-sm font-medium">
                  Admin interface access
                </p>
              </div>

              <div>
                <p className="mb-2 text-xs text-[#64748B] dark:text-slate-400">
                  Account Security
                </p>
                <div className="flex items-center gap-2 text-sm font-medium">
                  <LockKeyhole size={16} />
                  Authentication pending
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Additional Information */}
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
          Profile preview only. Account details and authentication
          will be connected to the backend later.
        </p>
      </div>
    </main>
  );
}
