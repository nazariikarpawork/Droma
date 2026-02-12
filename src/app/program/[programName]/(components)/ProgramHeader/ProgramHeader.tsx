"use client";
import React from "react";
import styles from "./ProgramHeader.module.scss";

const ProgramHeader: React.FC<{}> = () => {
  return (
    <>
      <div className={styles.breadcrumb}>
        <span>My Programs</span>
        <span className={styles.divider}>/</span>
        <span className={styles.programTitle}>Program title</span>
      </div>
    </>
  );
};

export default ProgramHeader;
