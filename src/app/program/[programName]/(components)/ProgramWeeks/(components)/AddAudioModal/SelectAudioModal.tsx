"use client";
import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import CloseIcon from "../../../../../../../../public/images/close.svg";
import Image from "next/image";
import styles from "./SelectAudioModal.module.scss";
import { customStyles } from "@/app/(styles)/customStyles";
import { Title, Checkbox, RotatingLoader } from "@/app/(components)";
import {
  fetchFreeAudioOnWeek,
  clearFreeAudio,
  addAudioForDay,
  fetchTrainerProgramById,
} from "@/redux/program/program.slice";
import { useDispatch, useSelector } from "react-redux";

interface SelectAudioModalProps {
  isModalActive: boolean;
  toggleModal: () => void;
  programId: number | null;
  weekNumber: number | null;
  dayName: string;
}

const SelectAudioModal: React.FC<SelectAudioModalProps> = ({
  isModalActive,
  toggleModal,
  programId,
  weekNumber,
  dayName,
  onTracksSelected,
}) => {
  const dispatch = useDispatch();
  const freeAudio = useSelector((state) => state.program.freeAudio);
  const [selectedTracks, setSelectedTracks] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isModalActive && programId && weekNumber !== null) {
      setLoading(true);
      dispatch(
        fetchFreeAudioOnWeek({
          weekId: programId,
          weekNumber,
          weekDay: dayName,
        })
      ).finally(() => setLoading(false));
    }
    return () => {
      dispatch(clearFreeAudio());
    };
  }, [isModalActive, programId, weekNumber, dayName, dispatch]);

  const handleCheckboxChange = (trackId) => {
    setSelectedTracks((prevSelectedTracks) => ({
      ...prevSelectedTracks,
      [trackId]: !prevSelectedTracks[trackId],
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setLoading(true);
  
    // Збирання об'єктів із ідентифікатором та назвою для вибраних аудіотреків
    const selectedTracksInfo = freeAudio
      .filter((track) => selectedTracks[track.id])
      .map((track) => ({ id: track.id, trackName: track.trackName }));
  
    if (
      programId !== null &&
      weekNumber !== null &&
      selectedTracksInfo.length > 0
    ) {
      dispatch(
        addAudioForDay({
          week: weekNumber,
          programId: programId.toString(),
          week_day: dayName,
          audio_ids: selectedTracksInfo.map(track => track.id), // Використання лише ідентифікаторів для запиту
        })
      )
        .unwrap()
        .then(() => {
          onTracksSelected(weekNumber, dayName, selectedTracksInfo); // Передача інформації про вибрані треки
          console.log("Audio added successfully");
          
          // dispatch(fetchTrainerProgramById(programId));
          toggleModal();
          setSelectedTracks({});
        })
        .catch((error) => {
          console.error("Failed to add audio", error);
        })
        .finally(() => setLoading(false));
    } else {
      console.log("No tracks selected or missing information");
      setLoading(false);
    }
  };

  

  return (
    <>
      <Modal
        isOpen={isModalActive}
        onRequestClose={() => {
          toggleModal();
          setSelectedTracks({});
        }}
        contentLabel="Select Audio Modal"
        style={customStyles}
        bodyOpenClassName={styles.bodyOpen}
        ariaHideApp={false}
      >
        <div>
          <button
            onClick={() => {
              toggleModal();
              setSelectedTracks({});
            }}
            className={styles.closeIcon}
          >
            <Image src={CloseIcon} alt="Close" width={24} height={24} />
          </button>
          <form onSubmit={handleSubmit}>
            <div className={styles.modalContent}>
              <div style={{ textAlign: "center" }}>
                <Title text="Select Audio Tracks" />
                <p className={styles.suptitle}>
                  Select an audio track for this training day from your
                  AudioTracks
                </p>
                {loading ? (
                  <RotatingLoader height="56" width="56" />
                ) : (
                  <>
                    <div className={styles.scrollableTracksContainer}>
                      {freeAudio.length === 0 ? (
                        <p className={styles.NoAudio}>
                          No free audio recordings were found for this day.
                        </p>
                      ) : (
                        freeAudio.map((track) => (
                          <label key={track.id} className={styles.trackLabel}>
                            <Checkbox
                              id={`track-${track.id}`}
                              checked={selectedTracks[track.id] || false}
                              onChange={() => handleCheckboxChange(track.id)}
                              className={styles.customCheckboxStyle}
                            />
                            <span className={styles.trackName}>
                              {track.trackName}
                            </span>
                            <span className={styles.duration}>
                              {track.duration}
                            </span>
                          </label>
                        ))
                      )}
                    </div>
                  </>
                )}
              </div>
              <button type="submit" className={styles.addButton}>
                Add
              </button>
            </div>
          </form>
        </div>
      </Modal>
    </>
  );
};

export default SelectAudioModal;
