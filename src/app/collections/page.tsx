"use client";
import React, { useCallback, useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { NextPage } from "next";
import { PageContentLoader, PageIntro, SearchSortAdd } from "../(components)/index";
import { fetchAudioCollections } from "@/redux/audioCollection/audioCollection.slice";
import { fetchAllAudioTracks } from "@/redux/audio/audio.slice";
import { AppDispatch } from "@/redux/store";
import CollectionModal from "./(components)/CollectionModal/CollectionModal";
import CollectionsList from "./(components)/CollectionsList/CollectionsList";
import NoCollections from "./(components)/NoCollections/NoCollections";

const AudioCollections: NextPage = () => {
  const dispatch = useAppDispatch();
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("");

  const { collections, collectionCount, isLoading } = useAppSelector(
    (state: any) => state.audioCollections
  );

  const sortOptions = [
    { value: "latest", label: "Latest first" },
    { value: "oldest", label: "Oldest first" },
    { value: "alphabetical", label: "Title A-Z" },
  ];

  useEffect(() => {
    dispatch(fetchAudioCollections());
    // The create/edit modal picks tracks out of this list, so it has to be warm
    // before the trainer opens it.
    dispatch(fetchAllAudioTracks());
  }, [dispatch]);

  const getSortedCollections = useCallback(() => {
    const sortFunctions: Record<string, (a: any, b: any) => number> = {
      latest: (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      oldest: (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      alphabetical: (a, b) => a.title.localeCompare(b.title),
    };

    return [...(collections ?? [])]
      .sort(sortFunctions[sortOption] || (() => 0))
      .filter((collection: any) =>
        collection.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
  }, [collections, searchQuery, sortOption]);

  const toggleModal = () => setModalIsOpen((prev) => !prev);

  if (isLoading && !collections?.length) {
    return <PageContentLoader />;
  }

  if (!collectionCount) {
    return (
      <>
        <NoCollections onAddClick={toggleModal} />
        <CollectionModal isOpen={modalIsOpen} toggleModal={toggleModal} collection={null} />
      </>
    );
  }

  return (
    <>
      <PageIntro
        num="05"
        kicker={`${collectionCount ?? 0} collections`}
        title="Collections"
        description="Bundles of audio tracks runners can pick up together."
      />
      <SearchSortAdd
        showAddButton
        onAddClick={toggleModal}
        onSort={(event: any) => setSortOption(event.target.value)}
        sortOptions={sortOptions}
        selectedSortOption={sortOption}
        onSearch={(query: string) => setSearchQuery(query.toLowerCase())}
      />
      <CollectionModal isOpen={modalIsOpen} toggleModal={toggleModal} collection={null} />
      <CollectionsList collections={getSortedCollections()} />
    </>
  );
};

export default React.memo(AudioCollections);
