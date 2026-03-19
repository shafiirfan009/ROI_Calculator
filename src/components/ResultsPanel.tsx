import StatCard from "@/components/StatCard";
import SummaryCard from "@/components/SummaryCard";
import type { ROIInputs, ROIResults } from "@/lib/calculations";
import { formatCurrency, formatHours, formatPercent } from "@/lib/formatters";

type ResultsPanelProps = {
  inputs: ROIInputs;
  results: ROIResults;
};

export default function ResultsPanel({
  inputs,
  results
}: ResultsPanelProps) {
  const stats = [
    {
      label: "Weekly hours lost",
      value: formatHours(results.totalWeeklyHours),
      tone: "neutral" as const,
      detail: "Employee updates + manager review time"
    },
    {
      label: "Monthly reporting cost",
      value: formatCurrency(results.monthlyCost),
      tone: "neutral" as const,
      detail: "Current monthly overhead"
    },
    {
      label: "Hours saved / month",
      value: formatHours(results.monthlyHoursSaved),
      tone: "positive" as const,
      detail: `At ${formatPercent(inputs.reductionPercent / 100)} efficiency gain`
    },
    {
      label: "Annual gross savings",
      value: formatCurrency(results.annualSavings),
      tone: "positive" as const,
      detail: "Before software cost"
    },
    {
      label: "Annual net ROI",
      value: formatCurrency(results.annualNetROI),
      tone: results.annualNetROI >= 0 ? ("positive" as const) : ("warning" as const),
      detail: "After subtracting software cost",
      featured: true
    }
  ];

  return (
    <div className="md:sticky md:top-6 md:self-start">
      <div className="glass-panel rounded-[2rem] p-6">
        <div>
          <h2 className="font-sans text-2xl font-semibold text-slate-900">
            Projected outcome
            <span className="ml-2 inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 align-middle animate-pulse" />
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Based on your inputs
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>

        <SummaryCard inputs={inputs} results={results} />
      </div>
    </div>
  );
}
