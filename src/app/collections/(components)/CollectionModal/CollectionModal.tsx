"use client";
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "./CollectionModal.module.scss";
import { Checkbox } from "@/app/(components)";
import ModalShell from "@/app/(components)/ModalShell/ModalShell";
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

type Chip = { label: string; tone: "phase" | "trigger" | "warning" };

/**
 * A track only ever plays if it carries at least one trigger tag — the app has no
 * "play anything untagged" path. Mirrors isPlayableAudioTrack on the backend.
 */
const isPlayable = (track: any): boolean =>
  Boolean(track?.distance_id || track?.incline || track?.cadence || track?.pace_id);

const triggerChips = (track: any): Chip[] => {
  const chips: Chip[] = [];

  if (track?.distance_id?.title) chips.push({ label: track.distance_id.title, tone: "phase" });
  if (track?.incline) chips.push({ label: track.incline, tone: "trigger" });
  if (track?.cadence) chips.push({ label: track.cadence.replace(/_/g, " "), tone: "trigger" });
  if (track?.pace_id?.title) chips.push({ label: track.pace_id.title, tone: "trigger" });

  return chips.length ? chips : [{ label: "No trigger", tone: "warning" }];
};

const formatDuration = (seconds: unknown): string => {
  const total = Number(seconds);
  if (!total || Number.isNaN(total)) return "";
  const minutes = Math.floor(total / 60);
  const rest = Math.round(total % 60);
  return `${minutes}:${String(rest).padStart(2, "0")}`;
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

  const allTracks = Array.isArray(audios) ? audios : [];

  const visibleTracks = useMemo(() => {
    if (!search) return allTracks;
    return allTracks.filter((track: any) =>
      (track.trackName ?? "").toLowerCase().includes(search.toLowerCase())
    );
  }, [allTracks, search]);

  const selectedCount = Object.values(selectedIds).filter(Boolean).length;
  const selectedPlayableCount = allTracks.filter(
    (track: any) => selectedIds[track._id] && isPlayable(track)
  ).length;

  const allVisibleSelected =
    visibleTracks.length > 0 && visibleTracks.every((track: any) => selectedIds[track._id]);

  const toggleAllVisible = () => {
    setSelectedIds((prev) => {
      const next = { ...prev };
      visibleTracks.forEach((track: any) => {
        next[track._id] = !allVisibleSelected;
      });
      return next;
    });
  };

  const titleError = submitted && !title.trim() ? "Title is required" : "";
  const trackError = submitted && selectedCount === 0 ? "Pick at least one track" : "";

  const handleSubmit = async () => {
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
          })
        )
      : await dispatch(
          createAudioCollection({ title: title.trim(), description, audio_ids, published })
        );

    if (!result?.error) {
      await dispatch(fetchAudioCollections());
      toggleModal();
    }
  };

  const footer = (
    <div className={styles.footer}>
      {isError && errorMessage && <p className={styles.footerError}>{errorMessage}</p>}

      {selectedCount > 0 && selectedPlayableCount === 0 && (
        <p className={styles.footerWarning}>
          None of the selected tracks has a trigger, so this collection would play nothing and
          stays hidden from runners.
        </p>
      )}

      <div className={styles.footerActions}>
        <span className={styles.footerCount}>
          {selectedCount} {selectedCount === 1 ? "track" : "tracks"} selected
        </span>
        <div className={styles.footerButtons}>
          <button type="button" className={styles.secondaryButton} onClick={toggleModal}>
            Cancel
          </button>
          <button
            type="button"
            className={styles.primaryButton}
            onClick={handleSubmit}
            disabled={isLoading}
          >
            {isLoading ? <span className={styles.spinner} aria-hidden="true" /> : null}
            {isEdit ? "Save changes" : "Create collection"}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={toggleModal}
      title={isEdit ? "Edit collection" : "New audio collection"}
      subtitle="A named set of coaching tracks runners can pick and run on its own — no day-by-day plan needed."
      size="lg"
      footer={footer}
    >
      <div className={styles.field}>
        <label className={styles.label} htmlFor="collectionTitle">
          Title
        </label>
        <input
          id="collectionTitle"
          className={`${styles.input} ${titleError ? styles.inputInvalid : ""}`}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="e.g. Hill Sprint Session"
        />
        {titleError && <span className={styles.error}>{titleError}</span>}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="collectionDescription">
          Description <span className={styles.optional}>optional</span>
        </label>
        <textarea
          id="collectionDescription"
          className={styles.textarea}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="What this session is for — runners see this in the app"
          rows={2}
        />
      </div>

      <div className={styles.tracksSection}>
        <div className={styles.tracksHeader}>
          <label className={styles.label} htmlFor="trackSearch">
            Tracks
          </label>
          <div className={styles.tracksControls}>
            <div className={styles.searchWrapper}>
              <svg
                className={styles.searchIcon}
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="7.2" cy="7.2" r="4.8" stroke="currentColor" strokeWidth="1.5" />
                <path d="M11 11L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <input
                id="trackSearch"
                className={styles.search}
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search tracks"
              />
            </div>
            {visibleTracks.length > 0 && (
              <button type="button" className={styles.linkButton} onClick={toggleAllVisible}>
                {allVisibleSelected ? "Clear" : "Select all"}
              </button>
            )}
          </div>
        </div>

        {isDetailsLoading ? (
          <div className={styles.stateBox}>Loading collection…</div>
        ) : allTracks.length === 0 ? (
          <div className={styles.stateBox}>
            No audio tracks yet. Upload some on the Audio Tracks page first.
          </div>
        ) : visibleTracks.length === 0 ? (
          <div className={styles.stateBox}>No tracks match &ldquo;{search}&rdquo;.</div>
        ) : (
          <ul className={`${styles.trackList} ${trackError ? styles.trackListInvalid : ""}`}>
            {visibleTracks.map((track: any) => {
              const checked = Boolean(selectedIds[track._id]);
              const duration = formatDuration(track.duration);

              return (
                <li key={track._id}>
                  <label
                    className={`${styles.trackRow} ${checked ? styles.trackRowSelected : ""}`}
                    htmlFor={`track-${track._id}`}
                  >
                    <Checkbox
                      id={`track-${track._id}`}
                      checked={checked}
                      onChange={() =>
                        setSelectedIds((prev) => ({ ...prev, [track._id]: !prev[track._id] }))
                      }
                    />
                    <span className={styles.trackInfo}>
                      <span className={styles.trackName}>{track.trackName}</span>
                      {duration && <span className={styles.trackDuration}>{duration}</span>}
                    </span>
                    <span className={styles.chips}>
                      {triggerChips(track).map((chip) => (
                        <span key={chip.label} className={`${styles.chip} ${styles[chip.tone]}`}>
                          {chip.label}
                        </span>
                      ))}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        )}

        {trackError && <span className={styles.error}>{trackError}</span>}
      </div>

      <label className={styles.publishRow} htmlFor="collectionPublished">
        <Checkbox
          id="collectionPublished"
          checked={published}
          onChange={() => setPublished((prev) => !prev)}
        />
        <span className={styles.publishText}>
          <span className={styles.publishTitle}>Visible to runners</span>
          <span className={styles.publishHint}>
            Turn off while you are still assembling the session.
          </span>
        </span>
      </label>
    </ModalShell>
  );
};

export default CollectionModal;
