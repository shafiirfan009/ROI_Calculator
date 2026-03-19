import BottomCTA from "@/components/BottomCTA";
import Calculator from "@/components/Calculator";
import Hero from "@/components/Hero";

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[38rem] bg-hero-grid bg-[size:28px_28px] opacity-70"
        aria-hidden="true"
      />
      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 pb-16 pt-10 md:px-6">
        <Hero />
        <Calculator />
        <BottomCTA />
      </div>
    </main>
  );
}
