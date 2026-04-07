"use client";
import React, { useEffect, useState } from "react";
import styles from "./SelectAudioModal.module.scss";
import { Checkbox, RotatingLoader } from "@/app/(components)";
import ModalShell from "@/app/(components)/ModalShell/ModalShell";
import {
  fetchFreeAudioOnWeek,
  clearFreeAudio,
  addAudioForDay,
} from "@/redux/program/program.slice";
import type { ProgramAudioTrack } from "@/redux/program/program.slice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { AppDispatch } from "@/redux/store";

interface SelectAudioModalProps {
  isModalActive: boolean;
  toggleModal: () => void;
  programId: string | null;
  weekNumber: number | null;
  dayName: string;
  onTracksSelected: (
    weekNumber: number,
    dayName: string,
    tracks: ProgramAudioTrack[]
  ) => void;
}

const SelectAudioModal: React.FC<SelectAudioModalProps> = ({
  isModalActive,
  toggleModal,
  programId,
  weekNumber,
  dayName,
  onTracksSelected,
}) => {
  const dispatch = useAppDispatch();
  const isFreeAudioLoading = useAppSelector((state) => state.program.isFreeAudioLoading);
  const freeAudio = useAppSelector((state) => state.program.freeAudio) ?? [];
  const [selectedTracks, setSelectedTracks] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isModalActive && programId && weekNumber !== null) {
      dispatch(
        fetchFreeAudioOnWeek({ weekId: programId, weekNumber, weekDay: dayName })
      );
    }
    return () => {
      dispatch(clearFreeAudio());
    };
  }, [isModalActive, programId, weekNumber, dayName, dispatch]);

  const handleCheckboxChange = (trackId: string) => {
    setSelectedTracks((prev) => ({ ...prev, [trackId]: !prev[trackId] }));
  };

  const close = () => {
    toggleModal();
    setSelectedTracks({});
  };

  const selectedCount = Object.values(selectedTracks).filter(Boolean).length;

  const handleSubmit = () => {
    const selectedTracksInfo = freeAudio
      .filter((track) => selectedTracks[track.id])
      .map((track) => ({ id: track.id, trackName: track.trackName }));

    if (programId === null || weekNumber === null || selectedTracksInfo.length === 0) {
      return;
    }

    setLoading(true);
    onTracksSelected(weekNumber, dayName, selectedTracksInfo);

    dispatch(
      addAudioForDay({
        week: weekNumber,
        programId: programId.toString(),
        week_day: dayName,
        audio_ids: selectedTracksInfo.map((track) => track.id),
      })
    )
      .unwrap()
      .catch((error: unknown) => {
        console.error("Failed to add audio", error);
      })
      // Previously `.finally(toggleModal())` — that invoked the callback immediately
      // rather than passing it, so the dialog closed before the request settled and
      // `loading` was never cleared.
      .finally(() => {
        setLoading(false);
        setSelectedTracks({});
        toggleModal();
      });
  };

  return (
    <ModalShell
      isOpen={isModalActive}
      onClose={close}
      title="Select audio tracks"
      subtitle={`Pick coaching audio for ${dayName} from your library.`}
      size="md"
      footer={
        <div className={styles.footerActions}>
          <span className={styles.footerCount}>
            {selectedCount} {selectedCount === 1 ? "track" : "tracks"} selected
          </span>
          <div className={styles.footerButtons}>
            <button type="button" className={styles.secondaryButton} onClick={close}>
              Cancel
            </button>
            <button
              type="button"
              className={styles.primaryButton}
              onClick={handleSubmit}
              disabled={selectedCount === 0 || loading}
            >
              {loading && <span className={styles.spinner} aria-hidden="true" />}
              Add
            </button>
          </div>
        </div>
      }
    >
      {isFreeAudioLoading ? (
        <div className={styles.stateBox}>
          <RotatingLoader height="56" width="56" />
        </div>
      ) : freeAudio.length === 0 ? (
        <div className={styles.stateBox}>
          No unused audio tracks left for this day.
        </div>
      ) : (
        <ul className={styles.trackList}>
          {freeAudio.map((track) => {
            const checked = selectedTracks[track.id] || false;

            return (
              <li key={track.id}>
                <label
                  className={`${styles.trackRow} ${checked ? styles.trackRowSelected : ""}`}
                  htmlFor={`track-${track.id}`}
                >
                  <Checkbox
                    id={`track-${track.id}`}
                    checked={checked}
                    onChange={() => handleCheckboxChange(track.id)}
                  />
                  <span className={styles.trackName}>{track.trackName}</span>
                  <span className={styles.duration}>{track.duration}</span>
                </label>
              </li>
            );
          })}
        </ul>
      )}
    </ModalShell>
  );
};

export default SelectAudioModal;
