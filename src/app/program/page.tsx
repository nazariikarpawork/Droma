"use client";
import React, { useState } from "react";
import { NextPage } from "next";
import SearchSortAdd from "../(components)/SearchSortAdd/SearchSortAdd";
import ProgramModal from "./(components)/ProgramModal/ProgramModal";
import { Title } from "../(components)";
import ProgramsList from "./(components)/ProgramsList/ProgramsList";
import { useSelector } from "react-redux";

const Program: NextPage = () => {
  const [modalIsOpen, setModalIsOpen] = useState<boolean>(false);

  // Fetch the number of programs from Redux state
  const programsCount = useSelector(state => state.program.programs.programCount);

  const toggleModal = () => {
    setModalIsOpen(!modalIsOpen);
  };

console.log(programsCount, 'count')

  return (
    <>
      {/* Pass the fetched programs count to the Title component */}
      <Title text="My Programs" number={programsCount} />
      <SearchSortAdd showAddButton={true} onAddClick={toggleModal} />
      <ProgramsList/>
      <ProgramModal isOpen={modalIsOpen} toggleModal={toggleModal} />
    </>
  );
};


export default Program;
