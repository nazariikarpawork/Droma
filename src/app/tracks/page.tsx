"use client"
import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { NextPage } from "next";
import SearchSortAdd from "../(components)/SearchSortAdd/SearchSortAdd";
import TrackModal from "../tracks/(components)/TracksModal/TracksModal";
import { Title } from "../(components)";
import NoAudio from "./(components)/NoAudio/NoAudio";
import AudioTrackList from './(components)/TracksList/TracksList'; // Додайте імпорт для нового компонента
import { fetchAllAudioTracks } from "@/redux/audio/audio.slice";

const AudioTracks: NextPage = () => {
  const [modalIsOpen, setModalIsOpen] = useState<boolean>(false);
  const dispatch = useDispatch();
  const audio = useSelector((state: any) => state.audioTracks.tracks);

  useEffect(() => {
    dispatch(fetchAllAudioTracks());
  }, [dispatch]);

  const toggleModal = () => {
    setModalIsOpen(!modalIsOpen);
  };

  console.log(audio, 'audio')

  return (
    <>
      {audio.audioCount === 0 ? (
        <NoAudio />
      ) : (
        <>
          <Title text='My Audio Tracks' number={audio.audioCount} />
          <SearchSortAdd showAddButton={true} onAddClick={toggleModal} />
          <TrackModal isOpen={modalIsOpen} toggleModal={toggleModal} />
          <AudioTrackList tracks={audio.audios} />

        </>
      )}
    </>
  );
};

export default React.memo(AudioTracks);
