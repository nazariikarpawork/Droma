"use client";
import React from "react";
import Image from "next/image";
import styles from "./NoCollections.module.scss";
import AddIcon from "../../../../../public/images/Plus.svg";
import { Audio } from "@/app/(svg)/AllSvg";

const NoCollections: React.FC<{ onAddClick: () => void }> = ({ onAddClick }) => (
  <div className={styles.container}>
    <div className={styles.imageBox}>
      <Audio />
    </div>

    <p className={styles.text}>You have no audio collections yet</p>
    <p className={styles.subText}>
      A collection is a named set of coaching tracks a runner can pick and run on its own —
      no day-by-day plan needed.
    </p>

    <button onClick={onAddClick} className={styles.addButton} type="button">
      <div style={{ display: "flex", alignItems: "center" }}>
        <Image src={AddIcon} alt="Add" width="24" height="24" style={{ marginRight: "8px" }} />
        <p>Add Collection</p>
      </div>
    </button>
  </div>
);

export default NoCollections;
