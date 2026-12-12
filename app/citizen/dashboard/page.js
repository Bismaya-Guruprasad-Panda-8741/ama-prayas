
import Link from "next/link";
import {
  Search,
  FileText,
  UserRound,
  ArrowRight,
} from "lucide-react";

const dashboardActions = [
  {
    title: "Explore Government Schemes",
    description: "Discover government schemes available to you.",
    href: "/citizen/schemes",
    icon: Search,
  },
  {
    title: "Check Eligibility",
    description: "Find schemes that may match your profile.",
    href: "/citizen/check-eligibility",
    icon: FileText,
  },
  {
    title: "My Profile",
    description: "View and update your personal information.",
    href: "/citizen/profile",
    icon: UserRound,
  },
];

export default function CitizenDashboardPage() {
  return (
    <div className="space-y-8">
      <section>
        <p className="text-sm font-semibold text-[#FF9933]">
          AMA PRAYAS / Citizen Portal
        </p>

        <h1 className="mt-2 text-3xl font-bold text-[#1B365D] dark:text-white">
          Welcome to Your Dashboard
        </h1>

        <p className="mt-2 text-[#64748B] dark:text-slate-300">
          Discover government schemes and services designed to support you.
        </p>
      </section>

      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {dashboardActions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.href}
              href={action.href}
              className="group rounded-2xl border border-[#E5EAF0] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-700 dark:bg-slate-800"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF3E5] text-[#1B365D] dark:bg-slate-700 dark:text-white">
                <Icon size={24} />
              </div>

              <h2 className="mt-5 text-lg font-bold text-[#1B365D] dark:text-white">
                {action.title}
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#64748B] dark:text-slate-300">
                {action.description}
              </p>

              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#138808] dark:text-green-400">
                Get Started
                <ArrowRight
                  size={16}
                  className="transition group-hover:translate-x-1"
                />
              </span>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
