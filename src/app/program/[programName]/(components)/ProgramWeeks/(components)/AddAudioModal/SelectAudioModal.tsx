"use client";
import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import CloseIcon from "../../../../../../../../public/images/close.svg";
import Image from "next/image";
import styles from "./SelectAudioModal.module.scss";
import { customStyles } from "@/app/(styles)/customStyles";
import { Title } from "@/app/(components)";
import { fetchFreeAudioOnWeek, clearFreeAudio, addAudioForDay, fetchTrainerProgramById } from "@/redux/program/program.slice";
import { useDispatch, useSelector } from "react-redux";
import Checkbox from "@/app/(components)/Checkbox/CheckBox";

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
}) => {
  // console.log({ programId, weekNumber, dayName });
  const dispatch = useDispatch();
  const freeAudio = useSelector((state) => state.program.freeAudio);
  const [selectedTracks, setSelectedTracks] = useState({});

  // console.log(freeAudio, "free");

  useEffect(() => {
    if (isModalActive && programId && weekNumber !== null) {
      dispatch(
        fetchFreeAudioOnWeek({
          weekId: programId,
          weekNumber,
          weekDay: dayName,
        })
      );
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

    // Фільтрація вибраних треків
    const selectedAudioIds = freeAudio
        .filter(track => selectedTracks[track.id])
        .map(track => track.id);

    // Перевірка, що programId і weekNumber не null і що є вибрані треки
    if (programId !== null && weekNumber !== null && selectedAudioIds.length > 0) {
        dispatch(addAudioForDay({
            week: weekNumber,
            programId: programId.toString(), // Перетворення на string, якщо ваш API цього вимагає
            week_day: dayName,
            audio_ids: selectedAudioIds
        }))

        .unwrap() // Використання unwrap для обробки помилок
        .then(() => {
            console.log("Audio added successfully");
            dispatch(fetchTrainerProgramById(programId))
            toggleModal(); // Закриття модального вікна після успішного запиту
            setSelectedTracks({}); // Очищення вибраних треків
        })
        .catch((error) => {
            console.error("Failed to add audio", error);
        });
    } else {
        console.log("No tracks selected or missing information");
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
                {/* <div className={styles.list}>
                  {freeAudio.map((track) => (
                    <label key={track.id} className={styles.trackLabel}>
                      <div className={styles.checkNameBox}>
                        <input
                          type="checkbox"
                          className={styles.realCheckbox}
                          checked={selectedTracks[track.id] || false}
                          onChange={() => handleCheckboxChange(track.id)}
                        />
                        <div className={styles.customCheckbox}></div>
                        <span className={styles.trackName}>
                          {track.trackName}
                        </span>
                      </div>
                      <span className={styles.duration}>{track.duration}</span>
                    </label>
                  ))}
                </div> */}
                <div className={styles.list}>
                  {freeAudio.map((track) => (
                    <label key={track.id} className={styles.trackLabel}>
                      <Checkbox
                        id={`track-${track.id}`}
                        checked={selectedTracks[track.id] || false}
                        onChange={() => handleCheckboxChange(track.id)}
                        className={styles.customCheckboxStyle} // Add any additional classes if necessary
                      />
                      <span className={styles.trackName}>
                        {track.trackName}
                      </span>
                      <span className={styles.duration}>{track.duration}</span>
                    </label>
                  ))}
                </div>
              </div>
              {/* <div className={styles.submitButtonBox}> */}
              <button type="submit" className={styles.addButton}>
                Add
              </button>
              {/* </div> */}
            </div>
          </form>
        </div>
      </Modal>
    </>
  );
};

export default SelectAudioModal;
