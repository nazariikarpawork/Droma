"use client";
import React from "react";
import { Doughnut } from "react-chartjs-2";
import "chart.js/auto";
import styles from "./PopularProgramChart.module.scss";
import { Title } from "../..";

const PopularProgramChart: React.FC = () => {
  const data = {
    labels: [
      "Your First ½ Marathon",
      "10k race",
      "Couch to 5K",
      "Achieving a PR",
    ],
    datasets: [
      {
        label: "# of Votes",
        data: [41, 14, 19, 26],
        backgroundColor: ["#4BC0C0", "#FF6384", "#FFCD56", "#36A2EB"],
        hoverBackgroundColor: ["#4BC0C0", "#FF6384", "#FFCD56", "#36A2EB"],
        borderWidth: 0,
        cutout: "90%",
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom", // Ensure this value is one of the allowed types
        labels: {
          boxWidth: 12,
          usePointStyle: true,
          pointStyle: "circle",
          padding: 20,
          font: {
            family: "'Poppins', sans-serif",
          },
          color: "#3B5A6D",
        },
      },
      tooltip: {
        enabled: true,
      },
    },
};

  return (
    <div className={styles.box}>
      <Title text="Most popular programs" />
      <div className={styles.charBox}>
        <div className={styles.chart}>
          <Doughnut data={data} options={options} width={200} height={225} />
        </div>
      </div>
    </div>
  );
};

export default PopularProgramChart;
