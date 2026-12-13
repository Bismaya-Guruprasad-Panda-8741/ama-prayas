
"use client";

import { useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import Link from "next/link";
import {
  ArrowRight,
  Search,
  ClipboardCheck,
  HandHeart,
  Menu,
  X,
  Languages,
  ShieldCheck,
  Users,
} from "lucide-react";

const translations = {
  en: {
    home: "Home",
    about: "About",
    how: "How It Works",
    login: "Login",
    badge: "A smarter way to discover government schemes",
    heading: "Government Schemes,",
    headingAccent: "Made Accessible to Everyone.",
    description:
      "Discover government welfare schemes, check your eligibility, and find benefits designed to support you and your family.",
    getStarted: "Get Started",
    learnMore: "Learn More",
    aboutTitle: "Making Government Benefits Easier to Access",
    aboutDescription:
      "AMA-PRAYAS helps citizens discover relevant government schemes through a simple, accessible, and user-friendly platform.",
    featureTitle: "How It Works",
    featureDescription:
      "Getting started is simple. Follow these three steps to discover schemes that may benefit you.",
    features: [
      {
        title: "Discover Schemes",
        description:
          "Explore government schemes and find information about available benefits.",
      },
      {
        title: "Check Eligibility",
        description:
          "Provide a few details to check which schemes you may be eligible for.",
      },
      {
        title: "Access Benefits",
        description:
          "Understand scheme requirements and learn how to apply.",
      },
    ],
    ctaTitle: "Your Benefits, Just a Few Clicks Away",
    ctaDescription:
      "Start exploring government schemes that may support you and your family.",
    ctaButton: "Explore Now",
    footer: "An independent platform for discovering government schemes.",
  },
  or: {
    home: "ମୂଳପୃଷ୍ଠା",
    about: "ଆମ ବିଷୟରେ",
    how: "ଏହା କିପରି କାମ କରେ",
    login: "ଲଗଇନ୍",
    badge: "ସରକାରୀ ଯୋଜନା ଜାଣିବାର ଏକ ସରଳ ଉପାୟ",
    heading: "ସରକାରୀ ଯୋଜନା,",
    headingAccent: "ସମସ୍ତଙ୍କ ପାଇଁ ସହଜ ଓ ସୁଲଭ।",
    description:
      "ସରକାରୀ କଲ୍ୟାଣକାରୀ ଯୋଜନା ଖୋଜନ୍ତୁ, ନିଜର ଯୋଗ୍ୟତା ଯାଞ୍ଚ କରନ୍ତୁ ଏବଂ ଆପଣଙ୍କ ପରିବାର ପାଇଁ ଉପଯୁକ୍ତ ସୁବିଧା ବିଷୟରେ ଜାଣନ୍ତୁ।",
    getStarted: "ଆରମ୍ଭ କରନ୍ତୁ",
    learnMore: "ଅଧିକ ଜାଣନ୍ତୁ",
    aboutTitle: "ସରକାରୀ ସୁବିଧା ପାଇବାକୁ ଆହୁରି ସହଜ କରିବା",
    aboutDescription:
      "AMA-PRAYAS ଏକ ସରଳ ଓ ସହଜ ବ୍ୟବହାରଯୋଗ୍ୟ ପ୍ଲାଟଫର୍ମ ମାଧ୍ୟମରେ ନାଗରିକମାନଙ୍କୁ ଉପଯୁକ୍ତ ସରକାରୀ ଯୋଜନା ଖୋଜିବାରେ ସାହାଯ୍ୟ କରେ।",
    featureTitle: "ଏହା କିପରି କାମ କରେ",
    featureDescription:
      "ଆରମ୍ଭ କରିବା ଅତି ସହଜ। ଆପଣଙ୍କ ପାଇଁ ଉପଯୁକ୍ତ ଯୋଜନା ଖୋଜିବାକୁ ଏହି ତିନୋଟି ପଦକ୍ଷେପ ଅନୁସରଣ କରନ୍ତୁ।",
    features: [
      {
        title: "ଯୋଜନା ଖୋଜନ୍ତୁ",
        description:
          "ସରକାରୀ ଯୋଜନା ଏବଂ ଉପଲବ୍ଧ ସୁବିଧା ବିଷୟରେ ଜାଣନ୍ତୁ।",
      },
      {
        title: "ଯୋଗ୍ୟତା ଯାଞ୍ଚ କରନ୍ତୁ",
        description:
          "କେତେକ ତଥ୍ୟ ଦେଇ ଆପଣ କେଉଁ ଯୋଜନା ପାଇଁ ଯୋଗ୍ୟ ହୋଇପାରନ୍ତି ଜାଣନ୍ତୁ।",
      },
      {
        title: "ସୁବିଧା ପାଆନ୍ତୁ",
        description:
          "ଯୋଜନାର ଆବଶ୍ୟକତା ଏବଂ ଆବେଦନ ପ୍ରକ୍ରିୟା ବିଷୟରେ ଜାଣନ୍ତୁ।",
      },
    ],
    ctaTitle: "ଆପଣଙ୍କ ସୁବିଧା ଏବେ ଆଉ କିଛି କ୍ଲିକ୍ ଦୂରରେ",
    ctaDescription:
      "ଆପଣ ଓ ଆପଣଙ୍କ ପରିବାର ପାଇଁ ଉପଯୁକ୍ତ ସରକାରୀ ଯୋଜନା ଖୋଜିବା ଆରମ୍ଭ କରନ୍ତୁ।",
    ctaButton: "ଏବେ ଖୋଜନ୍ତୁ",
    footer: "ସରକାରୀ ଯୋଜନା ଖୋଜିବା ପାଇଁ ଏକ ସ୍ୱାଧୀନ ପ୍ଲାଟଫର୍ମ।",
  },
};

const featureIcons = [Search, ClipboardCheck, HandHeart];

export default function HomePage() {
  const { language, setLanguage } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const t = translations[language];

  function toggleLanguage() {
    setLanguage(language === "en" ? "or" : "en");
  }

  return (
    <main className="min-h-screen bg-white text-[#172B4D]">

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-[#E5EAF0] bg-white/95 backdrop-blur">
        {/* Top Saffron Strip */}
        <div className="h-1.5 w-full bg-[#FF9933]" />

        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1B365D] text-lg font-bold text-white">
              AP
            </div>
            <div>
              <p className="text-xl font-extrabold tracking-tight text-[#1B365D]">
                AMA-PRAYAS
              </p>
              <p className="text-xs text-[#64748B]">
                Government Scheme Discovery
              </p>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            <a href="#" className="text-sm font-medium hover:text-[#FF9933]">
              {t.home}
            </a>
            <a
              href="#about"
              className="text-sm font-medium hover:text-[#FF9933]"
            >
              {t.about}
            </a>
            <a
              href="#how-it-works"
              className="text-sm font-medium hover:text-[#FF9933]"
            >
              {t.how}
            </a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 rounded-lg border border-[#E5EAF0] px-3 py-2 text-sm font-semibold hover:bg-[#F7F9FC]"
            >
              <Languages size={17} />
              {language === "en" ? "ଓଡ଼ିଆ" : "English"}
            </button>

            <Link
              href="/login"
              className="rounded-lg bg-[#138808] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0F7006]"
            >
              {t.login}
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 hover:bg-[#F7F9FC] md:hidden"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Bottom Green Strip */}
        <div className="h-1 w-full bg-[#138808]" />

        {/* Mobile navigation */}
        {menuOpen && (
          <div className="border-t border-[#E5EAF0] bg-white px-5 py-5 md:hidden">
            <nav className="flex flex-col gap-5">
              <a href="#" onClick={() => setMenuOpen(false)}>
                {t.home}
              </a>
              <a href="#about" onClick={() => setMenuOpen(false)}>
                {t.about}
              </a>
              <a href="#how-it-works" onClick={() => setMenuOpen(false)}>
                {t.how}
              </a>

              <button
                onClick={toggleLanguage}
                className="flex items-center gap-2 text-left font-semibold"
              >
                <Languages size={18} />
                {language === "en" ? "ଓଡ଼ିଆ" : "English"}
              </button>

              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg bg-[#138808] px-5 py-3 text-center font-semibold text-white"
              >
                {t.login}
              </Link>
            </nav>
          </div>
        )}
      </header>


      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#F7F9FC]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#FFE0BD] bg-[#FFF3E5] px-4 py-2 text-xs font-semibold text-[#A85D12] sm:text-sm">
              <ShieldCheck size={17} />
              {t.badge}
            </div>

            <h1 className="max-w-2xl text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              {t.heading}
              <span className="mt-2 block text-[#138808]">
                {t.headingAccent}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#64748B] sm:text-lg">
              {t.description}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FF9933] px-6 py-3.5 font-bold text-[#172B4D] shadow-sm transition hover:bg-[#F28A1B]"
              >
                {t.getStarted}
                <ArrowRight size={19} />
              </Link>

              <a
                href="#about"
                className="rounded-xl border border-[#D7DEE8] bg-white px-6 py-3.5 font-semibold transition hover:bg-[#F7F9FC]"
              >
                {t.learnMore}
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-[#64748B]">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-[#138808]" />
                Easy to access
              </div>
              <div className="flex items-center gap-2">
                <Users size={18} className="text-[#138808]" />
                Citizen focused
              </div>
            </div>
          </div>

          {/* Decorative illustration */}
          <div className="relative mx-auto flex w-full max-w-lg items-center justify-center">
            <div className="absolute h-72 w-72 rounded-full bg-[#EAF6ED] sm:h-96 sm:w-96" />

            <div className="relative w-full rounded-3xl border border-[#E5EAF0] bg-white p-7 shadow-xl sm:p-10">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-[#64748B]">
                    AMA-PRAYAS
                  </p>
                  <p className="mt-1 text-xl font-bold">ସମସ୍ତଙ୍କ ପାଇଁ</p>
                </div>
                <div className="rounded-2xl bg-[#FFF3E5] p-4 text-3xl">
                  🏛️
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 rounded-2xl bg-[#F7F9FC] p-4">
                  <div className="rounded-xl bg-[#FFF3E5] p-3 text-2xl">
                    🔎
                  </div>
                  <div>
                    <p className="font-bold">Find Schemes</p>
                    <p className="text-sm text-[#64748B]">
                      Explore available benefits
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl bg-[#F7F9FC] p-4">
                  <div className="rounded-xl bg-[#EAF6ED] p-3 text-2xl">
                    📋
                  </div>
                  <div>
                    <p className="font-bold">Check Eligibility</p>
                    <p className="text-sm text-[#64748B]">
                      Find schemes matching your needs
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl bg-[#F7F9FC] p-4">
                  <div className="rounded-xl bg-[#EAF6ED] p-3 text-2xl">
                    🤝
                  </div>
                  <div>
                    <p className="font-bold">Get Information</p>
                    <p className="text-sm text-[#64748B]">
                      Understand how to apply
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex h-2 overflow-hidden rounded-full">
                <div className="w-1/3 bg-[#FF9933]" />
                <div className="w-1/3 bg-white" />
                <div className="w-1/3 bg-[#138808]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-3 text-sm font-bold tracking-widest text-[#138808] uppercase">
            About AMA-PRAYAS
          </p>
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            {t.aboutTitle}
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-[#64748B] sm:text-lg">
            {t.aboutDescription}
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section id="how-it-works" className="bg-[#F7F9FC] px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold tracking-widest text-[#138808] uppercase">
              Simple Process
            </p>
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              {t.featureTitle}
            </h2>
            <p className="mt-5 leading-7 text-[#64748B]">
              {t.featureDescription}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {t.features.map((feature, index) => {
              const Icon = featureIcons[index];

              return (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-[#E5EAF0] bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF6ED] text-[#138808]">
                    <Icon size={27} />
                  </div>

                  <p className="mb-3 text-sm font-bold text-[#FF9933]">
                    0{index + 1}
                  </p>

                  <h3 className="text-xl font-bold">{feature.title}</h3>

                  <p className="mt-4 leading-7 text-[#64748B]">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-3xl bg-[#1B365D] px-6 py-14 text-center text-white sm:px-12">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            {t.ctaTitle}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/75">
            {t.ctaDescription}
          </p>

          <Link
            href="/login"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#FF9933] px-7 py-3.5 font-bold text-[#172B4D] transition hover:bg-[#F28A1B]"
          >
            {t.ctaButton}
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E5EAF0] bg-[#F7F9FC] px-5 py-8 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-extrabold">AMA-PRAYAS</p>
            <p className="mt-1 text-sm text-[#64748B]">{t.footer}</p>
          </div>

          <p className="text-sm text-[#64748B]">
            © 2026 AMA-PRAYAS. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
