import React from 'react';
import styles from "./ProgressChartSection.module.scss";
import ProgressChart from "./ProgressChart/ProgressChart";
import { Title } from "@/app/(components)";
import type { ProgressCharts } from "@/redux/clientInfo/clientInfo.slice";

interface ProgressChartSectionProps {
  data: ProgressCharts;
}

const ProgressChartSection: React.FC<ProgressChartSectionProps> = ({ data }) => {
  return (
    <div className={styles.progressBox}>
      <Title text="Progress" />
      <ProgressChart data={data}/>
      {/* <ProgressChart /> */}
    </div>
  );
}

export default ProgressChartSection;
