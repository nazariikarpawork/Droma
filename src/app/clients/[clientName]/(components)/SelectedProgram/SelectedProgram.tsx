import React from "react";
import styles from "./SelectedProgram.module.scss";
import MockProgramImg from "../../../../../../public/images/MockProgramImg.png";
import Image from "next/image";
import Link from "next/link";
import { Title } from "@/app/(components)";
import { usePathname } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import ShortenedText from "@/app/(components)/ShortenedText/ShortenedText";

interface SelectedProgramProps {
  programId: string;
  programTitle: string;
  programGoal: string;
  programCode: string;
}

function SelectedProgram({
  programId,
  programTitle,
  programGoal,
  programCode,
}: SelectedProgramProps) {
  const pathname = usePathname();
  const programLink = `${pathname}/${programId}`;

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
            <ShortenedText title={programTitle} maxLength={21} />
          </h3>
          <p className={styles.programInfo}>
            <span>Goal:</span>
            <ShortenedText title={programGoal} maxLength={21} />
          </p>
          <p className={styles.programInfo}>
            <span>Code:</span> {programCode}
          </p>
        </div>
        <Link href={programLink} className={styles.programBtn}>
          View Progress Planner
        </Link>
      </div>
    </div>
  );
}

export default SelectedProgram;
