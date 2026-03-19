import type { ROIInputs, ROIResults } from "@/lib/calculations";
import { formatCurrency, formatHours, formatPercent } from "@/lib/formatters";

type SummaryCardProps = {
  inputs: ROIInputs;
  results: ROIResults;
};

export default function SummaryCard({
  inputs,
  results
}: SummaryCardProps) {
  const profitable = results.monthlyNetSavings >= 0;

  return (
    <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-slate-400">
          Summary
        </p>
        <h3 className="mt-3 max-w-md text-xl font-semibold leading-snug text-slate-900 md:text-2xl">
          {profitable
            ? "The workflow drag is already expensive enough to justify a switch."
            : "The gains are close, but not yet fully covering the subscription."}
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-slate-600 md:text-base">
          With {inputs.teamMembers} contributors and {inputs.managers} managers
          involved, your team is spending about{" "}
          <span className="font-semibold text-slate-900">
            {formatHours(results.totalWeeklyHours)}
          </span>{" "}
          every week on status reporting. If StatusFlow removes{" "}
          <span className="font-semibold text-slate-900">
            {formatPercent(inputs.reductionPercent / 100)}
          </span>{" "}
          of that effort, you recover roughly{" "}
          <span className="font-semibold text-slate-900">
            {formatCurrency(results.monthlySavings)}
          </span>{" "}
          in monthly productivity value and land at{" "}
          <span className="font-semibold text-slate-900">
            {formatCurrency(results.monthlyNetSavings)}
          </span>{" "}
          net after software cost.
        </p>
        <div className="mt-6 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6 text-center">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">
              Monthly savings
            </p>
            <p className="mt-1 text-lg font-semibold text-slate-900">
              {formatCurrency(results.monthlySavings)}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">
              Software cost
            </p>
            <p className="mt-1 text-lg font-semibold text-slate-900">
              {formatCurrency(inputs.softwareCost)}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">
              Monthly net
            </p>
            <p
              className={`mt-1 text-lg font-semibold ${
                profitable ? "text-emerald-600" : "text-red-500"
              }`}
            >
              {formatCurrency(results.monthlyNetSavings)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
