"use client";
import React, { useState } from "react";
import { Bar, Line } from "react-chartjs-2";
import styles from "./ProgressChart.module.scss";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import NoProgress from "../NoProgress/NoProgress";
import { applyChartTheme, chartColors } from "@/app/(styles)/chartTheme";
import type { ProgressCharts } from "@/redux/clientInfo/clientInfo.slice";

// The "today" chart is a line: without these two it only worked if the home
// page had already loaded chart.js/auto, which registers everything.
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
);
applyChartTheme();

interface ProgressChartProps {
  data: ProgressCharts;
}

/** One period's chart: today is drawn as a line, the others as bars. */
interface PeriodChart {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    fill?: boolean;
    borderColor?: string;
    borderWidth?: number;
    tension?: number;
    backgroundColor?: string;
    maxBarThickness?: number;
  }[];
}

const ProgressChart: React.FC<ProgressChartProps> = ({ data }) => {
  const [activeChart, setActiveChart] = useState("today");

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        grid: {
          display: false,
        },
        border: {
          display: false,
        },
        ticks: {
          font: {
            size: 11,
          },
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: chartColors.grid,
        },
        // chart.js 4 moved the axis line and the grid-line dash from `grid`
        // to `border`, and beginAtZero belongs to the scale; the v3 keys here
        // were silently ignored.
        border: {
          display: false,
          dash: [2, 6],
        },
        ticks: {
          font: {
            size: 11,
          },
          padding: 10,
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
        mode: "index",
        intersect: false,
      },
    },
    elements: {
      bar: {
        backgroundColor: chartColors.accent,
        borderRadius: 0,
        borderSkipped: "bottom",
      },
    },
  };

  const ChartData: Record<string, PeriodChart | undefined> = {
    today: {
      labels: data.today.labels,
      datasets: [
        {
          label: "Time (min) per distance (mi)",
          data: data.today.data,
          fill: false,
          borderColor: chartColors.accent,
          borderWidth: 2,
          tension: 0,
        },
      ],
    },
    week: {
      labels: data.week.labels,
      datasets: [
        {
          label: "Distance (mi)",
          data: data.week.data,
          backgroundColor: chartColors.accent,
          maxBarThickness: 16,
        },
      ],
    },
    month: {
      labels: data.month.labels,
      datasets: [
        {
          label: "Distance (mi)",
          data: data.month.data,
          backgroundColor: chartColors.accent,
          maxBarThickness: 16,
        },
      ],
    },
    year: {
      labels: data.year.labels,
      datasets: [
        {
          label: "Distance (mi)",
          data: data.year.data,
          backgroundColor: chartColors.accent,
          maxBarThickness: 16,
        },
      ],
    },
  };

  const mockData = {
    today: {
      labels: ["1", "2", "4", "6", "8", "10", "15", "20", "25", "30", "35"],
      datasets: [
        {
          label: "Time (min) per distance (mi)",
          data: [5, 9, 10, 16, 42, 44, 57, 57, 74, 74, 90],
          fill: false,
          borderColor: chartColors.accent,
          borderWidth: 2,
          tension: 0,
        },
      ],
    },
    week: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      datasets: [
        {
          label: "Distance (mi)",
          data: [12, 19, 3, 5, 2, 3, 9],
          backgroundColor: chartColors.accent,
          maxBarThickness: 16,
        },
      ],
    },
    month: {
      labels: Array.from({ length: 30 }, (_, index) => index + 1),
      datasets: [
        {
          label: "Distance (mi)",
          data: Array.from(
            { length: 30 },
            () => Math.floor(Math.random() * (35 - 5 + 1)) + 5
          ),
          backgroundColor: chartColors.accent,
          maxBarThickness: 16,
        },
      ],
    },
    year: {
      labels: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ],
      datasets: [
        {
          label: "Distance (mi)",
          data: [20, 25, 30, 35, 40, 45, 30, 35, 40, 25, 20, 30],
          backgroundColor: chartColors.accent,
          maxBarThickness: 16,
        },
      ],
    },
  };

  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        grid: {
          display: false,
        },
        border: {
          display: false,
        },
        ticks: {
          font: {
            size: 11,
            weight: "400",
          },
          color: chartColors.textMuted,
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: chartColors.grid,
        },
        // chart.js 4 moved the axis line and the grid-line dash from `grid`
        // to `border`, and beginAtZero belongs to the scale; the v3 keys here
        // were silently ignored.
        border: {
          display: false,
          dash: [2, 6],
        },
        ticks: {
          font: {
            size: 11,
            weight: "500",
          },
          color: chartColors.textMuted,
          padding: 10,
        },
      },
    },

    plugins: {
      legend: {
        display: false,
      },

      tooltip: {
        enabled: true,
        mode: "index" as const,
        intersect: false,
      },
    },
    elements: {
      bar: {
        backgroundColor: chartColors.accent,
        borderRadius: 0,
        borderSkipped: "bottom" as const,
        barThickness: 10,
        maxBarThickness: 1,
        barPercentage: 0.1,
      },
    },
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    clip: false as const,
    scales: {
      x: {
        grid: {
          display: false,
        },
        border: {
          display: false,
        },
        ticks: {
          font: {
            size: 11,
            weight: "400",
          },
          color: chartColors.textMuted,
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          drawTicks: false,
          color: chartColors.grid,
        },
        // chart.js 4 moved the axis line and the grid-line dash from `grid`
        // to `border`, and beginAtZero belongs to the scale; the v3 keys here
        // were silently ignored.
        border: {
          display: false,
          dash: [2, 6],
        },
        ticks: {
          font: {
            size: 11,
            weight: "500",
          },
          padding: 10,
          color: chartColors.textMuted,
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
        mode: "index" as const,
        intersect: false,
      },
    },
    elements: {
      line: {
        borderColor: chartColors.accent,
        borderWidth: 2,
        fill: false,
        tension: 0.1,
      },
      point: {
        radius: 0,
        backgroundColor: chartColors.accent,
        borderColor: "#000",
        borderWidth: 2,
      },
    },
  };

  const currentData = ChartData[activeChart.toLowerCase()];

  const hasNonZeroData = (dataset: number[]) => {
    return dataset.some((value) => value > 0);
  };
  const getChartComponent = () => {
    const currentData = ChartData[activeChart.toLowerCase()];

    if (!currentData || !hasNonZeroData(currentData.datasets[0].data)) {
      return <NoProgress />;
    }

    switch (activeChart) {
      case "today":
        return <Line data={currentData} options={lineChartOptions} />;
      case "week":
      case "month":
      case "year":
        return <Bar data={currentData} options={barChartOptions} />;
      default:
        return <div>Please select a time period</div>;
    }
  };

  return (
    <div className={styles.box}>
      <div className={styles.buttonContainer}>
        {[
          { full: "Today", short: "Today", key: "today" },
          { full: "This week", short: "Week", key: "week" },
          { full: "This month", short: "Month", key: "month" },
          { full: "This year", short: "Year", key: "year" },
        ].map(({ full, short, key }) => (
          <button
            key={key}
            data-period={full}
            className={`${styles.button} ${activeChart === key ? styles.active : ""
              }`}
            onClick={() => setActiveChart(key)}
          >
            <span className={styles.fullText}>{full}</span>
            <span className={styles.shortText}>{short}</span>
          </button>
        ))}
      </div>
    
    {currentData && hasNonZeroData(currentData.datasets[0].data) ? (
        <div className={styles.chartContainer}>
        <p className={styles.chartTitle}>
          {/* The key is lowercase; comparing with "Today" never matched. */}
          {activeChart === "today" ? "Time (min) per distance (mi)" : "Distance (mi)"}
        </p>
        <div className={styles.canvasBox}>{getChartComponent()}</div>
        </div>
    ) : (
      <NoProgress />
    )}


    </div>
  );
};

export default ProgressChart;