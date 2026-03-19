import Disclaimer from "@/components/Disclaimer";

export default function BottomCTA() {
  return (
    <section
      className="mt-10 rounded-2xl px-6 py-14 shadow-soft lg:mt-14 md:px-12"
      style={{ backgroundColor: "#0f172a" }}
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <p
            className="mb-3 text-xs font-medium uppercase tracking-widest text-slate-400"
            style={{ color: "#94a3b8" }}
          >
              Ready to use this in a sales motion?
          </p>
          <h2
            className="font-sans text-2xl font-semibold leading-snug text-white md:text-3xl"
            style={{ color: "#ffffff" }}
          >
            Turn the estimate into a live conversation with your prospects.
          </h2>
          <p
            className="mt-3 max-w-xl text-sm text-slate-400 md:text-base"
            style={{ color: "#94a3b8" }}
          >
            Use the calculator during demos, outbound campaigns, or discovery
            calls to show the operational cost of fragmented reporting.
          </p>
        </div>

        <div className="flex-shrink-0">
          <button
            type="button"
            className="mt-6 rounded-lg px-8 py-3.5 text-sm font-semibold shadow-sm transition-colors md:mt-0"
            style={{ backgroundColor: "#ffffff", color: "#0f172a" }}
          >
            Book a StatusFlow walkthrough
          </button>
        </div>
      </div>
      <Disclaimer />
    </section>
  );
}
