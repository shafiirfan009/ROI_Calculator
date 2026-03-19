export type ROIInputs = {
  teamMembers: number;
  hourlyCost: number;
  updatesPerWeek: number;
  minutesPerUpdate: number;
  managers: number;
  managerMinutesPerWeek: number;
  reductionPercent: number;
  softwareCost: number;
};

export type ROIResults = {
  employeeHoursPerWeek: number;
  managerHoursPerWeek: number;
  totalWeeklyHours: number;
  monthlyCost: number;
  monthlyHoursSaved: number;
  monthlySavings: number;
  monthlyNetSavings: number;
  annualSavings: number;
  annualNetROI: number;
};

const WEEKS_PER_MONTH = 4.33;

function sanitize(value: number) {
  return Number.isFinite(value) && value > 0 ? value : 0;
}

export function calculateROI(inputs: ROIInputs): ROIResults {
  const reductionRatio = Math.min(1, sanitize(inputs.reductionPercent) / 100);

  const employeeHoursPerWeek =
    sanitize(inputs.teamMembers) *
    sanitize(inputs.updatesPerWeek) *
    sanitize(inputs.minutesPerUpdate) /
    60;

  const managerHoursPerWeek =
    sanitize(inputs.managers) * sanitize(inputs.managerMinutesPerWeek) / 60;

  const totalWeeklyHours = employeeHoursPerWeek + managerHoursPerWeek;
  const monthlyCost = totalWeeklyHours * sanitize(inputs.hourlyCost) * WEEKS_PER_MONTH;
  const monthlyHoursSaved = totalWeeklyHours * reductionRatio * WEEKS_PER_MONTH;
  const monthlySavings = monthlyCost * reductionRatio;
  const monthlyNetSavings = monthlySavings - sanitize(inputs.softwareCost);
  const annualSavings = monthlySavings * 12;
  const annualNetROI = annualSavings - sanitize(inputs.softwareCost) * 12;

  return {
    employeeHoursPerWeek,
    managerHoursPerWeek,
    totalWeeklyHours,
    monthlyCost,
    monthlyHoursSaved,
    monthlySavings,
    monthlyNetSavings,
    annualSavings,
    annualNetROI
  };
}

