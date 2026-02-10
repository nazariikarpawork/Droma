"use client";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import Image from "next/image";
import Link from "next/link";
import { fetchTrainerPrograms } from "@/redux/program/program.slice";
import styles from "./ProgramsList.module.scss";
import ProgramImage from "../../../../../public/images/ProgramImage.png";

interface Program {
  title: string;
  goal: string;
  code: string;
  imageUrl: string;
}

const usePrograms = () => {
  const dispatch = useDispatch();
  const programs = useSelector((state) => state.program.programs.programs);
  const isLoading = useSelector((state) => state.program.isLoading);

  React.useEffect(() => {
    dispatch(fetchTrainerPrograms());
  }, [dispatch]);

  console.log(programs, "dash");

  return { programs, isLoading };
};

// ProgramCard component
const ProgramCard: React.FC<{ program: Program }> = ({ program }) => (
  <div className={styles.programCard}>
    <div className={styles.programImageBox}>
      <Image
        className={styles.programImage}
        src={program.imageUrl}
        alt="Program Image"
        width={300}
        height={140}
      />
    </div>
    <div className={styles.programContent}>
      <h3 className={styles.programTitle}>{program.title}</h3>
      <p className={styles.programInfo}>
        <span>Goal:</span> {program.goal}
      </p>
      <p className={styles.programInfo}>
        <span>Code:</span> {program.code}
      </p>
    </div>
    <Link
      href={`/clients/${program.title.toLowerCase().replace(/\s+/g, "-")}`}
      passHref
    >
      <button className={styles.programBtn}>Open program</button>
    </Link>
  </div>
);

const ProgramsList = () => {
  const { programs, isLoading } = usePrograms();

  if (isLoading) {
    return <div className={styles.loading}>Loading...</div>;
  }

  return (
    <div className={styles.programList}>
      {programs && programs.length > 0 ? (
        programs.map((program, index) => (
          <ProgramCard key={index} program={program} />
        ))
      ) : (
        <div>No programs available.</div>
      )}
    </div>
  );
};

export default ProgramsList;
