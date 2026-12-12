import CitizenHeader from "@/components/citizen/CitizenHeader";
import CitizenDock from "@/components/citizen/CitizenDock";

export default function CitizenLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#F7F9FC]">
      <CitizenHeader />

      <main className="mx-auto w-full max-w-7xl px-4 py-6 pb-28 sm:px-6 lg:px-10">
        {children}
      </main>

      <CitizenDock />
    </div>
  );
}