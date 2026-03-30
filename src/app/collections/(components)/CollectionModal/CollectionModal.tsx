"use client";
import React, { useEffect, useMemo, useState } from "react";
import Modal from "react-modal";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import styles from "./CollectionModal.module.scss";
import CloseIcon from "../../../../../public/images/close.svg";
import { customStyles } from "@/app/(styles)/customStyles";
import { Checkbox, Title } from "@/app/(components)";
import ButtonWithLoader from "@/app/(components)/ButtonWithLoader/ButtonWithLoader";
import {
  createAudioCollection,
  fetchAudioCollectionById,
  fetchAudioCollections,
  updateAudioCollection,
} from "@/redux/audioCollection/audioCollection.slice";
import { AppDispatch } from "@/redux/store";

interface CollectionModalProps {
  isOpen: boolean;
  toggleModal: () => void;
  /** null → create mode; a summary object → edit mode */
  collection: { id: string; title: string; description: string; published: boolean } | null;
}

/**
 * A track only ever plays if it carries at least one trigger tag — the app has no
 * "play anything untagged" path. Mirrors isPlayableAudioTrack on the backend.
 */
const isPlayable = (track: any): boolean =>
  Boolean(track?.distance_id || track?.incline || track?.cadence || track?.pace_id);

const describeTrack = (track: any): string => {
  const parts = [
    track?.distance_id?.title,
    track?.incline,
    track?.cadence,
    track?.pace_id?.title,
  ].filter(Boolean);

  return parts.length ? parts.join(" · ") : "No trigger — will not play";
};

const CollectionModal: React.FC<CollectionModalProps> = ({ isOpen, toggleModal, collection }) => {
  const dispatch = useDispatch<AppDispatch>();
  const isEdit = Boolean(collection);

  const { audios } = useSelector((state: any) => state.audioTracks.tracks) ?? { audios: [] };
  const { activeCollection, isDetailsLoading, isLoading, errorMessage, isError } = useSelector(
    (state: any) => state.audioCollections
  );

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [published, setPublished] = useState(true);
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>({});
  const [search, setSearch] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    setSubmitted(false);
    setSearch("");

    if (collection) {
      setTitle(collection.title);
      setDescription(collection.description ?? "");
      setPublished(collection.published);
      dispatch(fetchAudioCollectionById(collection.id));
    } else {
      setTitle("");
      setDescription("");
      setPublished(true);
      setSelectedIds({});
    }
  }, [isOpen, collection, dispatch]);

  // Pre-tick the tracks already in the collection once its details arrive.
  useEffect(() => {
    if (!isOpen || !collection || activeCollection?.id !== collection.id) return;

    const preselected: Record<string, boolean> = {};
    (activeCollection.audioTracks ?? []).forEach((track: any) => {
      preselected[track.id] = true;
    });
    setSelectedIds(preselected);
  }, [isOpen, collection, activeCollection]);

  const tracks = useMemo(() => {
    const list = Array.isArray(audios) ? audios : [];
    if (!search) return list;
    return list.filter((track: any) =>
      (track.trackName ?? "").toLowerCase().includes(search.toLowerCase())
    );
  }, [audios, search]);

  const selectedCount = Object.values(selectedIds).filter(Boolean).length;
  const selectedPlayableCount = (Array.isArray(audios) ? audios : []).filter(
    (track: any) => selectedIds[track._id] && isPlayable(track)
  ).length;

  const titleError = submitted && !title.trim() ? "Title is required" : "";
  const trackError = submitted && selectedCount === 0 ? "Pick at least one track" : "";

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitted(true);

    if (!title.trim() || selectedCount === 0) return;

    const audio_ids = Object.entries(selectedIds)
      .filter(([, checked]) => checked)
      .map(([id]) => id);

    const result: any = isEdit
      ? await dispatch(
          updateAudioCollection({
            collectionId: collection!.id,
            title: title.trim(),
            description,
            audio_ids,
            published,
          }),
        )
      : await dispatch(
          createAudioCollection({ title: title.trim(), description, audio_ids, published }),
        );

    if (!result?.error) {
      await dispatch(fetchAudioCollections());
      toggleModal();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={toggleModal}
      contentLabel="Collection Modal"
      style={customStyles}
      ariaHideApp={false}
    >
      <div className={styles.modalBox}>
        <button onClick={toggleModal} className={styles.closeIcon} type="button">
          <Image src={CloseIcon} alt="Close" width={24} height={24} />
        </button>
        <div className={styles.modalContent}>
          <div style={{ textAlign: "center" }}>
            <Title black text={isEdit ? "Edit Collection" : "New Audio Collection"} />
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <label className={styles.inputTitle} htmlFor="collectionTitle">
              Title
            </label>
            <input
              id="collectionTitle"
              className={styles.textField}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. Hill Sprint Session"
            />
            {titleError && <span className={styles.error}>{titleError}</span>}

            <label className={styles.inputTitle} htmlFor="collectionDescription">
              Description
            </label>
            <textarea
              id="collectionDescription"
              className={styles.textArea}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="What this session is for — runners see this in the app"
              rows={3}
            />

            <div className={styles.tracksHeader}>
              <span className={styles.inputTitle}>
                Tracks {selectedCount > 0 && `(${selectedCount} selected)`}
              </span>
              <input
                className={styles.searchField}
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search tracks"
              />
            </div>

            {isDetailsLoading ? (
              <p className={styles.hint}>Loading collection…</p>
            ) : (
              <div className={styles.trackList}>
                {tracks.length === 0 && (
                  <p className={styles.hint}>
                    No audio tracks found. Upload tracks on the Audio Tracks page first.
                  </p>
                )}
                {tracks.map((track: any) => (
                  <label className={styles.trackRow} key={track._id} htmlFor={`track-${track._id}`}>
                    <Checkbox
                      id={`track-${track._id}`}
                      checked={Boolean(selectedIds[track._id])}
                      onChange={() =>
                        setSelectedIds((prev) => ({ ...prev, [track._id]: !prev[track._id] }))
                      }
                    />
                    <span className={styles.trackName}>{track.trackName}</span>
                    <span className={isPlayable(track) ? styles.trackMeta : styles.trackWarning}>
                      {describeTrack(track)}
                    </span>
                  </label>
                ))}
              </div>
            )}
            {trackError && <span className={styles.error}>{trackError}</span>}

            {selectedCount > 0 && selectedPlayableCount === 0 && (
              <span className={styles.warning}>
                None of the selected tracks has a trigger tag, so this collection would play
                nothing. Runners will not see it until at least one track is tagged.
              </span>
            )}

            <label className={styles.publishRow} htmlFor="collectionPublished">
              <Checkbox
                id="collectionPublished"
                checked={published}
                onChange={() => setPublished((prev) => !prev)}
              />
              <span>Visible to runners</span>
            </label>

            {isError && errorMessage && <span className={styles.error}>{errorMessage}</span>}

            <ButtonWithLoader isLoading={isLoading} type="submit">
              {isEdit ? "Save changes" : "Create collection"}
            </ButtonWithLoader>
          </form>
        </div>
      </div>
    </Modal>
  );
};

export default CollectionModal;
