import React from "react";
import styles from "./ReturnDeletedWeek.module.scss";

interface ReturnDeletedWeekProps {
  weekNumber: number;
  onReturn: (weekNumber: number) => void;
  colSpan: number;
}

const ReturnDeletedWeek: React.FC<ReturnDeletedWeekProps> = ({
  weekNumber,
  onReturn,
  colSpan,
}) => {
  return (
    <tr className={styles.returnDeletedWeek}>
      <td colSpan={colSpan} style={{ textAlign: "center" }}>
        <div>
          <button onClick={() => onReturn(weekNumber)}>
            Return week {weekNumber}
          </button>
        </div>
      </td>
    </tr>
  );
};

export default ReturnDeletedWeek;
