export const inclineOptions = [
  { value: "incline", label: "Incline" },
  { value: "decline", label: "Decline" },
  { value: "flat", label: "Flat" },
];

export const cadenceOptions = [
  { value: "cadence_start", label: "Start of cadence check" },
  { value: "cadence_after_30s", label: "After cadence check (30 seconds)" },
  { value: "cadence_recheck", label: "Rechecking cadence later in run" },
];

export const intervalOptions = [
  { value: "interval_start", label: "Start of entire interval sequence" },
  { value: "interval_middle", label: "End of interval + start of new" },
  { value: "interval_end", label: "End of full interval sequence" },
];
