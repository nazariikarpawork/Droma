"use client";
import React, { useState } from "react";
import { Bar, Line } from "react-chartjs-2";
import styles from "./ProgressChart.module.scss";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const options = {
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    x: {
      grid: {
        display: false,
        drawBorder: false,
      },
      ticks: {
        font: {
          size: 14,
        },
      },
    },
    y: {
      grid: {
        color: "#E0E0E0",
        borderDash: [8, 4],
        drawBorder: false,
        beginAtZero: true,
      },
      ticks: {
        font: {
          size: 14,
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
      backgroundColor: "#4BC0C0",
      borderRadius: 20,
      borderSkipped: "bottom",
    },
  },
};

const mockData = {
  today: {
    // Припустимо, графік "сьогодні" використовує лінійний графік
    labels: ["1", "2", "4", "6", "8", "10", "15", "20", "25", "30", "35"],
    datasets: [
      {
        label: "Time (min) per distance (mi)",
        data: [5, 9, 10, 16, 42, 44, 57, 57, 74, 74, 90],
        fill: false,
        borderColor: "#8BC53F",
        borderWidth: 4,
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
        backgroundColor: "#8BC53F",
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
        backgroundColor: "#8BC53F",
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
        backgroundColor: "#8BC53F",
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
        drawBorder: false,
      },
      ticks: {
        font: {
          size: 14,
          weight: '400',
        },
        color: '#838383'
      },
    },
    y: {
      grid: {
        color: "#E0E0E0",
        borderDash: [8, 4],
        drawBorder: false,
        beginAtZero: true,
      },
      ticks: {
        font: {
          size: 14,
          weight: '500',
        },
        color: '#2C2C30',
        padding: 10,
      },
      border: {
        display: false,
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
      backgroundColor: "#4BC0C0",
      borderRadius: 20,
      borderSkipped: "bottom",
      barThickness: 10,
      maxBarThickness: 1, // Changed from '1px' to 1
      barPercentage: 0.1,
    },
  },
};

const lineChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  clip: false,
  scales: {
    x: {
      grid: {
        display: false,
        drawBorder: false,
      },
      ticks: {
        font: {
          size: 14,
          weight: '400',
        //   weight: 500,
        },
       color: '#838383'
      },
    },
    y: {
      grid: {
        drawTicks: false,
        color: "#E0E0E0",
        borderDash: [8, 4],
        drawBorder: false,
        beginAtZero: true,
      },
      ticks: {
        font: {
          size: 14,
          weight: '500',
        },
        padding: 10,
        color: '#2C2C30',
      },
      border: {
        display: false,
      },
    },
  },
  plugins: {
    legend: {
      display: false, // You might want to display the legend for line charts
    },
    tooltip: {
      enabled: true,
      mode: "index",
      intersect: false,
    },
  },
  elements: {
    line: {
      borderColor: "#4BC0C0",
      borderWidth: 2,
      fill: false,
      tension: 0.1, // This adds some curvature to your lines, for a smoother appearance
    },
    point: {
      radius: 0,
      backgroundColor: "#4BC0C0",
      borderColor: "#ffffff",
      borderWidth: 2,
    },
  },
};

function ProgressChart() {
   const [activeChart, setActiveChart] = useState("Today");

  const getChartComponent = () => {
    switch (activeChart) {
      case "Today":
        return <Line data={mockData.today} options={lineChartOptions} />;
      case "This week":
        return <Bar data={mockData.week} options={barChartOptions} />;
      case "This month":
        return <Bar data={mockData.month} options={barChartOptions} />;
      case "This year":
        return <Bar data={mockData.year} options={barChartOptions} />;
      default:
        return <div>Please select a time period</div>;
    }
  };

  return (
    <div className={styles.box}>
        
        <div className={styles.buttonContainer}>
  {[
    { full: "Today", short: "Today" },
    { full: "This week", short: "Week" },
    { full: "This month", short: "Month" },
    { full: "This year", short: "Year" },
  ].map(({ full, short }) => (
    <button
      key={full}
      data-period={full}
      className={`${styles.button} ${activeChart === full ? styles.active : ""}`}
      onClick={() => setActiveChart(full)}
    >
      <span className={styles.fullText}>{full}</span>
      <span className={styles.shortText}>{short}</span>
    </button>
  ))}
</div>
      <div className={styles.chartContainer}>
          <p className={styles.chartTitle}>{activeChart== 'Today' ? 'Time (min) per distance(mi)' : 'Distance (mi)'}</p>  
        {getChartComponent()}</div>
    </div>
  );
}

export default ProgressChart;