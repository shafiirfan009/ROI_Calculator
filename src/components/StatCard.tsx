type StatCardProps = {
  label: string;
  value: string;
  detail: string;
  tone: "neutral" | "positive" | "warning";
  featured?: boolean;
};

const TONE_STYLES: Record<StatCardProps["tone"], string> = {
  neutral: "border border-slate-200 bg-white",
  positive: "border border-slate-200 bg-white",
  warning: "border border-slate-200 bg-white"
};

export default function StatCard({
  label,
  value,
  detail,
  tone,
  featured = false
}: StatCardProps) {
  const featuredStyles =
    tone === "warning"
      ? "sm:col-span-2 border-2 border-red-200 bg-red-50"
      : "sm:col-span-2 border-2 border-emerald-200 bg-emerald-50";

  return (
    <article
      className={`rounded-xl p-5 shadow-sm ${featured ? featuredStyles : TONE_STYLES[tone]}`}
    >
      <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
        {label}
      </p>
      <p
        className={`mt-4 leading-none text-slate-900 ${
          featured ? "text-4xl font-bold" : "text-3xl font-semibold"
        }`}
      >
        {value}
      </p>
      <p className="mt-1 text-xs text-slate-400">{detail}</p>
    </article>
  );
}
