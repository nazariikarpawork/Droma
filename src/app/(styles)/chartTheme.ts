import { Chart } from "chart.js";

/**
 * Chart.js theme for the Droma dark UI: pink series, muted grids, Inter ticks.
 * Canvas text can't read CSS variables, so the next/font family names are
 * resolved from the document at runtime.
 */
export const chartColors = {
  accent: "#fa9bb6",
  accentSoft: "rgba(250, 155, 182, 0.18)",
  accentFaint: "rgba(250, 155, 182, 0.04)",
  text: "#ffffff",
  textMuted: "rgba(255, 255, 255, 0.42)",
  textFaint: "rgba(255, 255, 255, 0.22)",
  grid: "rgba(255, 255, 255, 0.06)",
  surface: "#0d0d0d",
  /** Categorical series, accent first, then neutrals so pink stays the hero. */
  series: [
    "#fa9bb6",
    "#ffffff",
    "rgba(250, 155, 182, 0.45)",
    "rgba(255, 255, 255, 0.32)",
    "rgba(250, 155, 182, 0.2)",
    "rgba(255, 255, 255, 0.14)",
  ],
};

const readFont = (variable: string, fallback: string) => {
  if (typeof window === "undefined") return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
  return value ? `${value}, ${fallback}` : fallback;
};

export const chartFonts = () => ({
  body: readFont("--font-inter", "Inter, system-ui, sans-serif"),
  display: readFont("--font-unbounded", "Unbounded, system-ui, sans-serif"),
});

let applied = false;

/** Sets Chart.js global defaults once per page load. */
export const applyChartTheme = () => {
  if (applied || typeof window === "undefined") return;
  applied = true;

  const fonts = chartFonts();
  Chart.defaults.color = chartColors.textMuted;
  Chart.defaults.borderColor = chartColors.grid;
  Chart.defaults.font.family = fonts.body;
  Chart.defaults.font.size = 11;

  const tooltip = Chart.defaults.plugins.tooltip;
  tooltip.backgroundColor = "#000";
  tooltip.borderColor = "rgba(250, 155, 182, 0.35)";
  tooltip.borderWidth = 1;
  tooltip.cornerRadius = 0;
  tooltip.padding = 12;
  tooltip.titleColor = chartColors.text;
  tooltip.bodyColor = "rgba(255, 255, 255, 0.72)";
  tooltip.titleFont = { family: fonts.display, size: 11, weight: "bold" };
  tooltip.bodyFont = { family: fonts.body, size: 12 };
  tooltip.displayColors = true;
  tooltip.boxPadding = 4;
};
