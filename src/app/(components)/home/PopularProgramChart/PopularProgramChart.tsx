import React from "react";
import { Doughnut } from "react-chartjs-2";
import "chart.js/auto";
import styles from "./PopularProgramChart.module.scss";
import { Title } from "../..";
import NoChart from "./NoChart/NoChart";

interface PopularProgram {
  title: string;
  percentage: number;
}

interface PopularProgramChartProps {
  popularPrograms: object;
  mostPopularPrograms: PopularProgram[];
}

const PopularProgramChart: React.FC<PopularProgramChartProps> = ({
  popularPrograms,
}) => {
  // console.log(popularPrograms, "popularPrograms");
  const isProgramsArray = Array.isArray(popularPrograms);
  
  const adjustPercentages = (programs: any[]) => {
    const roundedPercentages = programs.map((program: { percentage: number; }) => Math.round(program.percentage));
    let difference = 100 - roundedPercentages.reduce((sum, num) => sum + num, 0);
    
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
        position: "bottom",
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

  console.log(data, 'ddddd')
  const hasData = data.datasets[0].data.length > 0;

  return (
    <div className={styles.box}>
      <Title text="Most popular programs" />
      <div className={styles.charBox}>

          <div className={styles.chart}>
          {hasData ? (
            <Doughnut data={data} options={options} width={200} height={225} />
          ) : (
            <NoChart text={"No popular programs were found"}/> // This will render an empty div when there's no data
          )}
          </div>
       
      </div>
    </div>
  );
};

export default PopularProgramChart;
