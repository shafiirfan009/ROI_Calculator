import type { ROIInputs } from "@/lib/calculations";

type Preset = {
  label: string;
  values: ROIInputs;
};

type InputPanelProps = {
  activePresetLabel: string | null;
  inputs: ROIInputs;
  presets: Preset[];
  onInputChange: <K extends keyof ROIInputs>(key: K, value: ROIInputs[K]) => void;
  onPresetSelect: (values: ROIInputs) => void;
};

type FieldConfig = {
  key: keyof ROIInputs;
  label: string;
  step: number;
  min: number;
  suffix?: string;
  description: string;
};

const FIELD_CONFIGS: FieldConfig[] = [
  {
    key: "teamMembers",
    label: "Team members",
    step: 1,
    min: 0,
    description: "Who submits updates"
  },
  {
    key: "hourlyCost",
    label: "Hourly cost",
    step: 1,
    min: 0,
    suffix: "$",
    description: "Avg. fully loaded cost"
  },
  {
    key: "updatesPerWeek",
    label: "Updates per week",
    step: 1,
    min: 0,
    description: "Per contributor"
  },
  {
    key: "minutesPerUpdate",
    label: "Minutes per update",
    step: 1,
    min: 0,
    suffix: "min",
    description: "Time to write each one"
  },
  {
    key: "managers",
    label: "Managers",
    step: 1,
    min: 0,
    description: "Who reviews or chases"
  },
  {
    key: "managerMinutesPerWeek",
    label: "Manager minutes per week",
    step: 5,
    min: 0,
    suffix: "min",
    description: "Total review + follow-up"
  },
  {
    key: "reductionPercent",
    label: "Reduction %",
    step: 1,
    min: 0,
    suffix: "%",
    description: "Expected drop with StatusFlow"
  },
  {
    key: "softwareCost",
    label: "Software cost",
    step: 1,
    min: 0,
    suffix: "$",
    description: "Monthly subscription"
  }
];

export default function InputPanel({
  activePresetLabel,
  inputs,
  presets,
  onInputChange,
  onPresetSelect
}: InputPanelProps) {
  return (
    <div className="glass-panel rounded-[2rem] p-6">
      <div className="border-b border-slate-200/70 pb-6 mb-5">
        <div>
          <h2 className="font-sans text-lg font-semibold text-slate-900">
            Model your current workflow
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Results update as you type.
          </p>
        </div>
        <div className="mt-5 flex overflow-hidden rounded-lg border border-slate-200 bg-white">
          {presets.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => onPresetSelect(preset.values)}
              className={[
                "flex-1 px-4 py-2 text-sm font-medium transition-colors hover:bg-slate-50",
                preset.label !== presets[0]?.label ? "border-l border-slate-200" : "",
                activePresetLabel === preset.label
                  ? "bg-blue-50 text-blue-700"
                  : "bg-white text-slate-600"
              ].join(" ")}
              aria-pressed={activePresetLabel === preset.label}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {FIELD_CONFIGS.map((field) => {
          const value = inputs[field.key];

          return (
            <label
              key={field.key}
              className="space-y-2"
            >
              <span className="block text-sm font-medium text-slate-700">
                {field.label}
              </span>
              <span className="mt-0.5 block text-xs text-slate-400">
                {field.description}
              </span>
              <div className="relative">
                <input
                  type="number"
                  min="0"
                  step={field.step}
                  inputMode="numeric"
                  value={value}
                  onChange={(event) =>
                    onInputChange(
                      field.key,
                      Math.max(
                        field.min,
                        Number.isFinite(event.target.valueAsNumber)
                          ? event.target.valueAsNumber
                          : field.min
                      ) as ROIInputs[typeof field.key]
                    )
                  }
                  className={[
                    "w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2.5 text-base font-medium text-slate-900 outline-none transition-colors",
                    "focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100",
                    field.suffix ? "pr-10" : ""
                  ].join(" ")}
                />
                {field.suffix ? (
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                    {field.suffix}
                  </span>
                ) : null}
              </div>
            </label>
          );
        })}
      </div>
    </div>
  );
}
