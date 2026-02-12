"use client";
import React, { useState } from "react";
import { NextPage } from "next";
// import SearchSortAdd from "../(components)";
import ProgramModal from "./(components)/ProgramModal/ProgramModal";
import { Title, SearchSortAdd } from "../(components)";
import ProgramsList from "./(components)/ProgramsList/ProgramsList";
import { useSelector } from "react-redux";

const Program: NextPage = () => {
  const [modalIsOpen, setModalIsOpen] = useState<boolean>(false);
  const [sortOption, setSortOption] = useState<string>("");
  const [searchText, setSearchText] = useState<string>("");

  const programsCount = useSelector(
    (state) => state.program.programs.programCount
  );

  const toggleModal = () => {
    setModalIsOpen(!modalIsOpen);
  };

  const handleSortChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSortOption(event.target.value);
  };

  const sortOptions = [
    { value: "latest", label: "Latest first" },
    { value: "oldest", label: "Oldest first" },
    { value: "alphabetical", label: "Alphabetical A-Z" },
  ];

  const handleSearch = (searchText: string) => {
    setSearchText(searchText);
  };
  console.log(programsCount, "programCount");

  if (programsCount === 0) {
    console.log(programsCount, "programCount");
    return <ProgramsList sortOption={sortOption} searchText={searchText} />;
  } else {
    return (
      <>
        <Title text="My Programs" number={programsCount} />
        <SearchSortAdd
          showAddButton={true}
          onAddClick={toggleModal}
          onSort={handleSortChange}
          sortOptions={sortOptions}
          selectedSortOption={sortOption}
          onSearch={handleSearch}
        />
        <ProgramsList sortOption={sortOption} searchText={searchText} />
        <ProgramModal isOpen={modalIsOpen} toggleModal={toggleModal} />
      </>
    );
  }
};

export default React.memo(Program);
