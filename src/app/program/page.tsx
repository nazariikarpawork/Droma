"use client";
import React, { useState } from "react";
import { NextPage } from "next";
import SearchSortAdd from "../(components)/SearchSortAdd/SearchSortAdd";
import ProgramModal from "./(components)/ProgramModal/ProgramModal";
import { Title } from "../(components)";
import ProgramsList from "./(components)/ProgramsList/ProgramsList";

const Program: NextPage = () => {
  const [modalIsOpen, setModalIsOpen] = useState<boolean>(false);

  const toggleModal = () => {
    setModalIsOpen(!modalIsOpen);
  };

  return (
    <>
      <Title text="My Programs" number={28} />
      <SearchSortAdd showAddButton={true} onAddClick={toggleModal} />
      <ProgramsList/>
      <ProgramModal isOpen={modalIsOpen} toggleModal={toggleModal} />

    </>
  );
};

export default Program;
