"use client";
import React from "react";
import styles from "./ProgressChartSection.module.scss";
import ProgressChart from "./ProgressChart/ProgressChart";
import { Title } from "@/app/(components)";


function ProgressChartSection() {
  return (
    <div className={styles.progressBox}>
      <Title text="Progress"/>
      <ProgressChart/>
    </div>
  );
}

export default ProgressChartSection;
