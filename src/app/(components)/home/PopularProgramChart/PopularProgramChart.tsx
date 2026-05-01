import React from "react";
import { Doughnut } from "react-chartjs-2";
import "chart.js/auto";
import type { ChartOptions } from "chart.js";
import styles from "./PopularProgramChart.module.scss";
import { Title } from "../..";
import NoChart from "./NoChart/NoChart";
import { applyChartTheme, chartColors, chartFonts } from "@/app/(styles)/chartTheme";

applyChartTheme();

import { PopularProgramShare } from "@/redux/program/program.slice";

interface PopularProgramChartProps {
  popularPrograms?: PopularProgramShare[];
}

const PopularProgramChart: React.FC<PopularProgramChartProps> = ({
  popularPrograms,
}) => {
  const isProgramsArray = Array.isArray(popularPrograms);

  const adjustPercentages = (programs: PopularProgramShare[]) => {
    const roundedPercentages = programs.map((program: { percentage: number }) =>
      Math.round(program.percentage)
    );
    let difference =
      100 - roundedPercentages.reduce((sum, num) => sum + num, 0);

    return roundedPercentages.map((rounded, index) => {
      if (difference > 0 && rounded > 0) {
        roundedPercentages[index] += 1;
        difference -= 1;
      } else if (difference < 0 && rounded < 100) {
        roundedPercentages[index] -= 1;
        difference += 1;
      }
      return roundedPercentages[index];
    });
  };

  const chartLabels = isProgramsArray
    ? popularPrograms.map((program, index) => {
        const adjustedPercentages = adjustPercentages(popularPrograms);
        return `${adjustedPercentages[index]}% ${program.title}`;
      })
    : [];

  const chartData = isProgramsArray
    ? popularPrograms.map((program) => program.percentage)
    : [];

  const data = {
    labels: chartLabels,
    datasets: [
      {
        label: "",
        data: chartData,
        backgroundColor: chartColors.series,
        hoverBackgroundColor: chartColors.series,
        borderWidth: 0,
        spacing: 4,
        hoverOffset: 6,
        cutout: "86%",
      },
    ],
  };

  const options: ChartOptions<"doughnut"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          boxWidth: 12,
          usePointStyle: true,
          pointStyle: "circle",
          padding: 18,
          font: {
            family: chartFonts().body,
            size: 12,
          },
          color: chartColors.textMuted,
        },
      },
      tooltip: {
        enabled: true,
      },
    },
  };

  const hasData = data.datasets[0].data.length > 0;

  return (
    <div className={styles.box}>
      <Title text="Most popular programs" />
      <div className={styles.charBox}>
        <div className={styles.chart}>
          {hasData ? (
            <Doughnut data={data} options={options} width={200} height={225} />
          ) : (
            <NoChart text={"No popular programs were found"} />
          )}
        </div>
      </div>
    </div>
  );
};

export default PopularProgramChart;
