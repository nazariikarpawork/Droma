"use client";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTrainerPrograms } from "@/redux/program/program.slice";
import styles from "./ProgramsList.module.scss";
import ProgramCard from "../ProgramCard/ProgramCard";
import ProgramModal from "../ProgramModal/ProgramModal";
import { List } from "@/app/(svg)/AllSvg";
import AddIcon from "../../../../../public/images/Plus.svg";
import Image from "next/image";
import { PageContentLoader } from "@/app/(components)";
import NoPrograms from "../NoPrograms/NoPrograms";
interface ProgramsListProps {
  sortOption: string;
  searchText: string;
}

const usePrograms = () => {
  const dispatch = useDispatch();
  const programs = useSelector((state) => state.program.programs.programs);
  const isLoading = useSelector((state) => state.program.isLoading);

  React.useEffect(() => {
    dispatch(fetchTrainerPrograms());
  }, [dispatch]);
  return { programs, isLoading };
};

const ProgramsList: React.FC<ProgramsListProps> = ({
  sortOption,
  searchText,
}) => {
  const { programs, isLoading } = usePrograms();
  const [sortOrder, setSortOrder] = useState("latest");
  const [modalIsOpen, setModalIsOpen] = useState<boolean>(false);
  const toggleModal = () => {
    setModalIsOpen(!modalIsOpen);
  };

  const toggleSortOrder = (newOrder) => {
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
      (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
    );
  } else if (sortOption === "oldest") {
    sortedPrograms.sort(
      (a, b) => new Date(a.updatedAt) - new Date(b.updatedAt)
    );
  } else if (sortOption === "alphabetical") {
    sortedPrograms.sort((a, b) =>
      a.title.localeCompare(b.title, "en", { sensitivity: "base" })
    );
  }

  // if (!isLoading && isProgramsArray && programs.length === 0) {
  //   return (
  //     <div className={styles.container}>
  //       <div className={styles.imageBox}>
  //         <List />
  //       </div>

  //       <p className={styles.noProgramText}>You have no Programs yet</p>
  //       <button onClick={toggleModal} className={styles.addButton}>
  //         <Image
  //           src={AddIcon}
  //           alt="Add"
  //           width="24"
  //           height="24"
  //           style={{ marginRight: "8px", marginBottom: "1px" }}
  //         />
  //         <p>Add Program</p>
  //       </button>

  //       <ProgramModal isOpen={modalIsOpen} toggleModal={toggleModal} />
  //     </div>
  //   );
  // }

  if (!isLoading && isProgramsArray && programs.length === 0) {
    return <NoPrograms toggleModal={toggleModal} modalIsOpen={modalIsOpen}  />;
  }
  
  if (isLoading) {
    return <PageContentLoader />;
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
