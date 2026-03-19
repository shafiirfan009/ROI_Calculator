"use client";

import { useState } from "react";
import InputPanel from "@/components/InputPanel";
import ResultsPanel from "@/components/ResultsPanel";
import type { ROIInputs } from "@/lib/calculations";
import { calculateROI } from "@/lib/calculations";

const DEFAULT_INPUTS: ROIInputs = {
  teamMembers: 15,
  hourlyCost: 35,
  updatesPerWeek: 3,
  minutesPerUpdate: 12,
  managers: 3,
  managerMinutesPerWeek: 90,
  reductionPercent: 40,
  softwareCost: 299
};

const PRESETS: Array<{ label: string; values: ROIInputs }> = [
  {
    label: "Startup",
    values: {
      teamMembers: 8,
      hourlyCost: 28,
      updatesPerWeek: 2,
      minutesPerUpdate: 10,
      managers: 2,
      managerMinutesPerWeek: 60,
      reductionPercent: 30,
      softwareCost: 149
    }
  },
  {
    label: "Growth",
    values: DEFAULT_INPUTS
  },
  {
    label: "Enterprise",
    values: {
      teamMembers: 45,
      hourlyCost: 52,
      updatesPerWeek: 4,
      minutesPerUpdate: 15,
      managers: 7,
      managerMinutesPerWeek: 150,
      reductionPercent: 45,
      softwareCost: 899
    }
  }
];

export default function Calculator() {
  const [inputs, setInputs] = useState<ROIInputs>(DEFAULT_INPUTS);
  const results = calculateROI(inputs);

  const activePresetLabel =
    PRESETS.find((preset) =>
      (Object.keys(preset.values) as Array<keyof ROIInputs>).every(
        (key) => preset.values[key] === inputs[key]
      )
    )?.label ?? null;

  function handleInputChange<K extends keyof ROIInputs>(
    key: K,
    value: ROIInputs[K]
  ) {
    setInputs((current) => ({
      ...current,
      [key]: value
    }));
  }

  return (
    <section
      className="grid gap-8 lg:gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]"
      aria-label="ROI calculator"
    >
      <InputPanel
        activePresetLabel={activePresetLabel}
        inputs={inputs}
        presets={PRESETS}
        onInputChange={handleInputChange}
        onPresetSelect={setInputs}
      />
      <ResultsPanel inputs={inputs} results={results} />
    </section>
  );
}
