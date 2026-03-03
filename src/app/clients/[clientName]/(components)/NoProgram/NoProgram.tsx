import React from "react";
import styles from "./NoProgram.module.scss";
import MockProgramImg from "../../../../../../public/images/MockProgramImg.png";
import Image from "next/image";
import { Title } from "@/app/(components)";
import ShortenedText from "@/app/(components)/ShortenedText/ShortenedText";

interface NoProgramProps {
  message: 'string'
}

function NoProgram({message}: NoProgramProps) {
  return (
    <div className={styles.box}>
      <Title text="Selected Program" />
      <div className={styles.programCard}>
        <div className={styles.programImageBox}>
          <Image
            className={styles.programImage}
            src={MockProgramImg}
            alt="Program Image"
            width={300}
            height={140}
          />
        </div>
        <div className={styles.programContent}>
          <h3 className={styles.programTitle}>
            <ShortenedText title={message} maxLength={21} />
          </h3>
        </div>
      </div>
    </div>
  );
}

export default NoProgram;
