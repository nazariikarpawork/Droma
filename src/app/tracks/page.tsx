"use client";
import React, { useEffect, useState, useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { NextPage } from "next";
import { PageContentLoader, PageIntro, SearchSortAdd } from "../(components)/index";
import TrackModal from "./(components)/TracksModal/TracksModal";
import NoAudio from "./(components)/NoAudio/NoAudio";
import AudioTrackList from "./(components)/TracksList/TracksList";
import { AudioTrack, fetchAllAudioTracks } from "@/redux/audio/audio.slice";
import TrackList from "./(components)/TracksList/TracksList";

const AudioTracks: NextPage = () => {
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("");
  const dispatch = useAppDispatch();
  const { tracks: audio } = useAppSelector(
    (state) => state.audioTracks
  );

  const sortOptions = [
    { value: "latest", label: "Latest first" },
    { value: "oldest", label: "Oldest first" },
    { value: "alphabetical", label: "Title A-Z" },
  ];

  useEffect(() => {
    dispatch(fetchAllAudioTracks());
  }, [dispatch]);

  const getSortedTracks = useCallback(() => {
    let sortedTracks = [...(audio.audios ?? [])];
    const sortFunctions: Record<string, (a: AudioTrack, b: AudioTrack) => number> = {
      latest: (a: AudioTrack, b: AudioTrack) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      oldest: (a: AudioTrack, b: AudioTrack) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      alphabetical: (a: AudioTrack, b: AudioTrack) =>
        a.trackName.localeCompare(b.trackName),
    };
    sortedTracks.sort(sortFunctions[sortOption] || (() => 0));
    return sortedTracks.filter((track) =>
      track.trackName.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [audio.audios, searchQuery, sortOption]);

  const toggleModal = () => setModalIsOpen((prev) => !prev);
  const handleSearch = (query: string) => setSearchQuery(query.toLowerCase());
  const handleSortChange = (event: {
    target: { value: React.SetStateAction<string> };
  }) => setSortOption(event.target.value);

  const filteredTracks = getSortedTracks();

  return (
    <>
      {audio.audioCount === 0 ? (
        <NoAudio text="You have no Audio tracks yet" showAddBtn={true} />
      ) : (
        <>
          <PageIntro
            num="04"
            kicker={`${audio.audioCount ?? 0} tracks`}
            title="Audio Tracks"
            description="Coaching cues that play when a runner hits a distance, incline, cadence or pace."
          />
          <SearchSortAdd
            showAddButton
            onAddClick={toggleModal}
            onSort={handleSortChange}
            sortOptions={sortOptions}
            selectedSortOption={sortOption}
            onSearch={handleSearch}
          />
          <TrackModal isOpen={modalIsOpen} toggleModal={toggleModal} />
          {audio.audios ? (
            <TrackList tracks={filteredTracks} />
          ) : (
            <PageContentLoader/> 
          )}
        </>
      )}
    </>
  );
};

export default React.memo(AudioTracks);