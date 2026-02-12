"use client";
import React, { useState } from "react";
import { NextPage } from "next";
import SearchSortAdd from "../(components)/SearchSortAdd/SearchSortAdd";
import TrackModal from "../tracks/(components)/TracksModal/TracksModal";
import { Title } from "../(components)";
import NoAudio from "./(components)/NoAudio/NoAudio";

const AudioTracks: NextPage = () => {
  const [modalIsOpen, setModalIsOpen] = useState<boolean>(false);

  const toggleModal = () => {
    setModalIsOpen(!modalIsOpen);
  };

  const NumberOfTracks = 0;

  return (
    <>
      {NumberOfTracks === 0 ? (
        <NoAudio />
      ) : (
        <>
          <Title text="My Audio Tracks" number={NumberOfTracks} />
          <SearchSortAdd showAddButton={true} onAddClick={toggleModal} />
          <TrackModal isOpen={modalIsOpen} toggleModal={toggleModal} />
        </>
      )}
    </>
  );
};

export default React.memo(AudioTracks);
