import { BackNav, Title } from "@/app/(components)";
import React from "react";
import styles from "./WeekHeader.module.scss";
import type { WeekOpen } from "@/redux/clientInfo/clientInfo.slice";

interface WeekHeaderProps {
  data: WeekOpen;
}

const WeekHeader: React.FC<WeekHeaderProps> = ({ data }) => {
  const { start, end } = data.date ?? {};
  return (
    <div className={styles.weekHeader}>
      <div className={styles.programNav}>
        <BackNav
          backText={"My Clients"}
          backPath={"/clients"}
          middleText={data?.clientInfo?.name ?? ""}
          middlePath={`/clients/${data?.clientInfo?.id ?? ""}`}
          secondMiddleText={"Weeks of the program"}
          currentText={`Week ${data?.currentWeek?.week_number ?? ""} `}
        />
      </div>
      <div className={styles.programTitle}>
        <Title text={`Week ${data.currentWeek?.week_number ?? ""}`} />
      </div>
      <p className={styles.weekDate}>
        {start} - {end}
      </p>
    </div>
  );
};

export default WeekHeader;
