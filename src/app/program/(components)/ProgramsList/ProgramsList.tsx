"use client";
import React, { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchTrainerPrograms } from "@/redux/program/program.slice";
import styles from "./ProgramsList.module.scss";
import ProgramCard from "../ProgramCard/ProgramCard";
import { List } from "@/app/(svg)/AllSvg";
import { PageContentLoader } from "@/app/(components)";
import NoPrograms from "../NoPrograms/NoPrograms";
interface ProgramsListProps {
  sortOption: string;
  searchText: string;
}

const usePrograms = () => {
  const dispatch = useAppDispatch();
  const programs = useAppSelector((state) => {
    const { programs } = state.program;
    // `[]` before the first fetch resolves, which has no `programs` key.
    return Array.isArray(programs) ? undefined : programs.programs;
  });
  const isLoading = useAppSelector((state) => state.program.isLoading);
  // From this request's own result: the slice's isError is shared with every
  // other program action and can be stale.
  const [loadError, setLoadError] = useState<string | null>(null);

  React.useEffect(() => {
    dispatch(fetchTrainerPrograms()).then((result) => {
      setLoadError(
        fetchTrainerPrograms.rejected.match(result)
          ? (result.payload as string | undefined) ?? "Unknown error"
          : null
      );
    });
  }, [dispatch]);
  return { programs, isLoading, loadError };
};

const ProgramsList: React.FC<ProgramsListProps> = ({
  sortOption,
  searchText,
}) => {
  const { programs, isLoading, loadError } = usePrograms();
  const [sortOrder, setSortOrder] = useState("latest");
  const [modalIsOpen, setModalIsOpen] = useState<boolean>(false);
  const toggleModal = () => {
    setModalIsOpen(!modalIsOpen);
  };

  const toggleSortOrder = (newOrder: string) => {
    setSortOrder(newOrder);
  };

  const isProgramsArray = Array.isArray(programs);
  const filteredPrograms = isProgramsArray
    ? programs.filter((program: { title: string }) =>
        program.title.toLowerCase().includes(searchText.toLowerCase())
      )
    : [];

  const sortedPrograms = [...filteredPrograms];
  if (sortOption === "latest") {
    sortedPrograms.sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  } else if (sortOption === "oldest") {
    sortedPrograms.sort(
      (a, b) => new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime()
    );
  } else if (sortOption === "alphabetical") {
    sortedPrograms.sort((a, b) =>
      a.title.localeCompare(b.title, "en", { sensitivity: "base" })
    );
  }

  if (!isLoading && isProgramsArray && programs.length === 0) {
    return <NoPrograms toggleModal={toggleModal} modalIsOpen={modalIsOpen}  />;
  }
  
  if (isLoading) {
    return <PageContentLoader />;
  }

  if (loadError) {
    return (
      <div className={styles.container}>
        <List />
        <p className={styles.noProgramText}>Could not load programs: {loadError}</p>
      </div>
    );
  }

  if (sortedPrograms.length === 0) {
    return (
      <div className={styles.container}>
        <List />
        <p className={styles.noProgramText}>
          No programs with this name were found
        </p>
      </div>
    );
  }

  return (
    <div className={styles.programList}>
      {sortedPrograms.map((program, index) => (
        <ProgramCard key={index} program={program} />
      ))}
    </div>
  );
};

export default ProgramsList;
