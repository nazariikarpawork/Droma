import React from "react";
import styles from "./ProgramHeader.module.scss";
import { BackNav } from "@/app/(components)";

const ProgramHeader: React.FC<{ title: string }> = ({ title }) => {
  return (
    <div className={styles.header}>
      <BackNav
        backText={"My Programs"}
        backPath={"/program"}
        currentText={title} 
      />
    </div>
  );
};

export default React.memo(ProgramHeader);
