"use client";
import React, { useState } from "react";
import { NextPage } from "next";
import SearchSortAdd from "../(components)/SearchSortAdd/SearchSortAdd";
import TrackModal from "../tracks/(components)/TracksModal/TracksModal";
import { Title } from "../(components)";

const AudioTracks: NextPage = () => {
  const [modalIsOpen, setModalIsOpen] = useState<boolean>(false);

  const toggleModal = () => {
    setModalIsOpen(!modalIsOpen);
  };

  return (
    <>
      <Title text="My Audio Tracks" number={25} />

      <SearchSortAdd showAddButton={true} onAddClick={toggleModal} />
      <TrackModal isOpen={modalIsOpen} toggleModal={toggleModal} />
    </>
  );
};

export default AudioTracks;