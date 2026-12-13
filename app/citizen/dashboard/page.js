
import Link from "next/link";
import {
  Search,
  FileText,
  UserRound,
  ArrowRight,
  GraduationCap,
  HeartPulse,
  Sprout,
  Users,
  ShieldCheck,
  Languages,
  Landmark,
} from "lucide-react";

const dashboardActions = [
  {
    title: "Explore Government Schemes",
    description: "Discover welfare schemes and support opportunities.",
    href: "/citizen/schemes",
    icon: Search,
    color: "bg-orange-50 text-orange-600",
  },
  {
    title: "Check Eligibility",
    description: "Find schemes that may match your profile.",
    href: "/citizen/check-eligibility",
    icon: FileText,
    color: "bg-green-50 text-green-700",
  },
  {
    title: "My Profile",
    description: "Manage your personal information.",
    href: "/citizen/profile",
    icon: UserRound,
    color: "bg-blue-50 text-blue-700",
  },
];

const categories = [
  {
    title: "Education",
    description: "Scholarships and student assistance.",
    icon: GraduationCap,
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a5a?w=800",
  },
  {
    title: "Healthcare",
    description: "Health and medical support schemes.",
    icon: HeartPulse,
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800",
  },
  {
    title: "Agriculture",
    description: "Support for farmers and rural communities.",
    icon: Sprout,
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800",
  },
  {
    title: "Social Welfare",
    description: "Welfare and community assistance.",
    icon: Users,
    image:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800",
  },
];

export default function CitizenDashboardPage() {
  return (
    <div className="space-y-10 pb-10">
      {/* Hero Section */}
      <section
        className="relative isolate overflow-hidden rounded-3xl bg-[#102A43] bg-cover bg-center px-6 py-12 shadow-lg sm:px-10 sm:py-16 lg:px-14"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(16,42,67,0.96), rgba(16,42,67,0.78), rgba(16,42,67,0.35)), url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1800')",
        }}
      >
        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-white">
            <Landmark size={15} />
            AMA PRAYAS · CITIZEN PORTAL
          </span>

          <h1 className="mt-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Your Gateway to
            <span className="block text-[#FFB15C]">
              Government Schemes
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-100 sm:text-base">
            Apana Odisha. Apananka Adhikara. Apananka Prayas.
            Discover government welfare schemes, understand their
            benefits and find opportunities that may support you
            and your family.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/citizen/schemes"
              className="inline-flex items-center gap-2 rounded-xl bg-[#FF9933] px-6 py-3 font-bold text-[#102A43] transition hover:bg-orange-300"
            >
              Explore Schemes
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/citizen/check-eligibility"
              className="inline-flex items-center gap-2 rounded-xl border border-white/60 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/20"
            >
              Check Eligibility
            </Link>
          </div>
        </div>
      </section>

      {/* Welcome Message */}
      <section>
        <p className="text-sm font-semibold text-[#FF9933]">
          WELCOME TO AMA PRAYAS
        </p>
        <h2 className="mt-2 text-2xl font-bold text-[#1B365D] dark:text-white sm:text-3xl">
          Everything You Need, In One Place
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-[#64748B] dark:text-slate-300 sm:text-base">
          Government scheme information can sometimes be difficult
          to find and understand. AMA PRAYAS brings useful
          information together to make your discovery journey
          simpler and more accessible.
        </p>
      </section>

      {/* Quick Actions */}
      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {dashboardActions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.href}
              href={action.href}
              className="group rounded-2xl border border-[#E5EAF0] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${action.color}`}
              >
                <Icon size={24} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#1B365D] dark:text-white">
                {action.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#64748B] dark:text-slate-300">
                {action.description}
              </p>

              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#138808]">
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

      {/* Category Images */}
      <section>
        <div className="mb-6">
          <p className="text-sm font-semibold text-[#FF9933]">
            DISCOVER OPPORTUNITIES
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#1B365D] dark:text-white sm:text-3xl">
            Explore by Category
          </h2>
          <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300">
            Discover different areas of government welfare and assistance.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.title}
                href="/citizen/schemes"
                className="group relative isolate h-64 overflow-hidden rounded-2xl bg-[#102A43] shadow-md"
              >
                <div
                  className="absolute inset-0 -z-10 bg-cover bg-center transition duration-500 group-hover:scale-110"
                  style={{
                    backgroundImage: `url("${category.image}")`,
                  }}
                />

                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#102A43] via-[#102A43]/35 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <Icon size={25} className="mb-3 text-[#FFB15C]" />

                  <h3 className="text-xl font-bold text-white">
                    {category.title}
                  </h3>

                  <p className="mt-2 text-sm leading-5 text-slate-200">
                    {category.description}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white">
                    Explore
                    <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* How it Works */}
      <section className="rounded-3xl border border-[#E5EAF0] bg-[#F7F9FC] p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-9">
        <div className="text-center">
          <p className="text-sm font-semibold text-[#FF9933]">
            SIMPLE AND ACCESSIBLE
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#1B365D] dark:text-white">
            How AMA PRAYAS Works
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#64748B] dark:text-slate-300">
            Four simple steps to help you discover relevant
            government scheme information.
          </p>
        </div>

        <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              number: "01",
              title: "Discover",
              description: "Explore available government schemes.",
              icon: Search,
            },
            {
              number: "02",
              title: "Check",
              description: "Check potential eligibility matches.",
              icon: FileText,
            },
            {
              number: "03",
              title: "Understand",
              description: "Read benefits and required information.",
              icon: ShieldCheck,
            },
            {
              number: "04",
              title: "Take Action",
              description: "Visit the official government source.",
              icon: ArrowRight,
            },
          ].map((step) => {
            const Icon = step.icon;

            return (
              <div key={step.number} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#1B365D] shadow-sm dark:bg-slate-700 dark:text-white">
                  <Icon size={25} />
                </div>
                <p className="mt-4 text-xs font-bold tracking-widest text-[#FF9933]">
                  STEP {step.number}
                </p>
                <h3 className="mt-2 font-bold text-[#1B365D] dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#64748B] dark:text-slate-300">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Platform Features */}
      <section className="grid gap-4 sm:grid-cols-2">
        <div className="flex gap-4 rounded-2xl border border-[#E5EAF0] bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
          <Languages className="shrink-0 text-[#FF9933]" size={28} />
          <div>
            <h3 className="font-bold text-[#1B365D] dark:text-white">
              English & Odia Support
            </h3>
            <p className="mt-2 text-sm leading-6 text-[#64748B] dark:text-slate-300">
              Access platform information in your preferred language.
            </p>
          </div>
        </div>

        <div className="flex gap-4 rounded-2xl border border-[#E5EAF0] bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
          <ShieldCheck className="shrink-0 text-[#138808]" size={28} />
          <div>
            <h3 className="font-bold text-[#1B365D] dark:text-white">
              Official Source Links
            </h3>
            <p className="mt-2 text-sm leading-6 text-[#64748B] dark:text-slate-300">
              Access available government resources to confirm scheme details.
            </p>
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="rounded-2xl border border-orange-200 bg-orange-50 p-5 dark:border-orange-900 dark:bg-orange-950/30">
        <h3 className="font-bold text-[#1B365D] dark:text-orange-200">
          Important Information
        </h3>
        <p className="mt-2 text-sm leading-7 text-[#64748B] dark:text-slate-300">
          AMA PRAYAS is an informational assistance platform.
          Scheme availability, eligibility and benefits may change.
          Some scheme information may still be awaiting verification.
          Always confirm the latest requirements with the relevant
          government department before applying. Final eligibility
          and approval are determined by the government authority.
        </p>
      </section>
    </div>
  );
}
