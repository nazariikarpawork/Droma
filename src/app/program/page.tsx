"use client";
import React, { useState } from "react";
import { NextPage } from "next";
import ProgramModal from "./(components)/ProgramModal/ProgramModal";
import { Title, SearchSortAdd } from "../(components)";
import ProgramsList from "./(components)/ProgramsList/ProgramsList";
import { useAppSelector } from "@/redux/hooks";

const Program: NextPage = () => {
  const [modalIsOpen, setModalIsOpen] = useState<boolean>(false);
  const [sortOption, setSortOption] = useState<string>("");
  const [searchText, setSearchText] = useState<string>("");

  const programsCount = useAppSelector((state) => {
    const { programs } = state.program;
    // `[]` before the first fetch resolves, which has no `programCount` key.
    return Array.isArray(programs) ? undefined : programs.programCount;
  });

  const toggleModal = () => {
    setModalIsOpen(!modalIsOpen);
  };

  const handleSortChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSortOption(event.target.value);
  };

  const sortOptions = [
    { value: "latest", label: "Latest first" },
    { value: "oldest", label: "Oldest first" },
    { value: "alphabetical", label: "Title A-Z" },
  ];

  const handleSearch = (searchText: string) => {
    setSearchText(searchText);
  };

  if (programsCount === 0) {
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
