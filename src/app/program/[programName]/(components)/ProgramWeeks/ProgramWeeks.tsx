"use client";
import React, { useEffect, useState, FC } from "react";
import styles from "./ProgramWeeks.module.scss";
import { AddIcon, Delete, EditIcon } from "@/app/(svg)/AllSvg";
import SetIntensityModal from "./(components)/SetIntensityModal/SetIntensityModal";
import SelectAudioModal from "./(components)/AddAudioModal/SelectAudioModal";
import EditIntensityModal from "./(components)/EditIntensityModal/EditIntensityModal";
import AudioList from "./(components)/AudioList/AudioList";
import { useAppSelector } from "@/redux/hooks";
import SprintsAndIntensity from "./(components)/SprintsAndIntensity/SptintsAndIntensity";
import ReturnDeletedWeek from "./(components)/ReturnDeletedWeek/ReturnDeletedWeek";
import { daysOfWeek, modifyDays, modifyUpdateWeeks } from "@/helpers";
import { PageContentLoader } from "@/app/(components)";
import type { ProgramAudioTrack } from "@/redux/program/program.slice";

// Days fetched from the backend have intensity fields; days built by modifyDays don't.
export interface Day {
  sprintsRecommended: boolean;
  exercise_description: string;
  audioTracks: ProgramAudioTrack[];
  week_day: string;
  intensity_id?: string | null;
  intensity_title?: string | null;
}

export interface Week {
  week_number: number;
  days: Day[];
}

export type IntensityChangeHandler = (
  weekNumber: number,
  dayName: string,
  intensityId: string | null,
  intensityTitle: string | null,
  sprintsRecommended: boolean
) => void;

interface SelectedDayInfo {
  programId: string | null;
  weekNumber: number | null;
  dayName: string;
}

interface SelectedDayIntensity {
  sprintsRecommended: boolean;
  intensityId?: string | null;
  intensityTitle?: string | null;
}

interface ProgramWeeksProps {
  programId: string;
  weeks: Week[];
  onEdit: boolean;
  setWeeks: React.Dispatch<React.SetStateAction<Week[]>>;
  weeksVisibility: Record<number, boolean>;
  handleAddWeek: () => void;
  updateExerciseDescription: (
    weekIndex: number,
    dayIndex: number,
    newDescription: string
  ) => void;
  handleDeleteWeek: (weekNumber: number) => void;
  updateDayIntensity: IntensityChangeHandler;
  returnWeek: (weekNumber: number) => void;
  setOnEdit: (value: boolean) => void;
}

const ProgramWeeks: FC<ProgramWeeksProps> = ({
  programId,
  setWeeks,
  updateDayIntensity,
  updateExerciseDescription,
  returnWeek,
  weeksVisibility,
  handleAddWeek,
  handleDeleteWeek,
  weeks,
  onEdit,
}) => {
  const isLoadingProgram = useAppSelector((state) => state.program.isLoading);

  const [isAudioModalActive, setAudioModalActive] = useState(false);
  const [isSetIntensityModalActive, setSetIntensityModalActive] =
    useState(false);
  const [isEditIntensityModalActive, setEditIntensityModalActive] =
    useState(false);
  const [selectedDayInfo, setSelectedDayInfo] = useState<SelectedDayInfo>({
    programId: null,
    weekNumber: null,
    dayName: "",
  });
  const [selectedDayIntensity, setSelectedDayIntensity] =
    useState<SelectedDayIntensity>({
      sprintsRecommended: false,
      intensityId: "",
    });

  const toggleAudioModal = () => setAudioModalActive(!isAudioModalActive);
  const toggleSetIntensityModal = () =>
    setSetIntensityModalActive(!isSetIntensityModalActive);
  const toggleEditIntensityModal = () =>
    setEditIntensityModalActive(!isEditIntensityModalActive);

  useEffect(() => {
    const adjustTextareaHeight = (textarea: HTMLTextAreaElement) => {
      textarea.style.height = "auto";
      textarea.style.height = `${textarea.scrollHeight}px`;
    };

    const textareas = document.querySelectorAll("textarea");
    textareas.forEach(adjustTextareaHeight);
  }, [weeks]);

  const addSelectedTracksToDay = (
    weekNumber: number,
    dayName: string,
    selectedTracksInfo: ProgramAudioTrack[]
  ) => {
    setWeeks((currentWeeks) => {
      const weekIndex = currentWeeks.findIndex(
        (w) => w.week_number === weekNumber
      );
      const dayIndex = currentWeeks[weekIndex]?.days.findIndex(
        (d) => d.week_day === dayName
      );

      if (weekIndex === -1 || dayIndex === -1) {
        return currentWeeks;
      }
      const newTracks = [
        ...currentWeeks[weekIndex].days[dayIndex].audioTracks,
        ...selectedTracksInfo,
      ];

      const updatedDay = {
        ...currentWeeks[weekIndex].days[dayIndex],
        audioTracks: newTracks,
      };

      const updatedWeek = {
        ...currentWeeks[weekIndex],
        days: [
          ...currentWeeks[weekIndex].days.slice(0, dayIndex),
          updatedDay,
          ...currentWeeks[weekIndex].days.slice(dayIndex + 1),
        ],
      };

      const updatedWeeks = [
        ...currentWeeks.slice(0, weekIndex),
        updatedWeek,
        ...currentWeeks.slice(weekIndex + 1),
      ];

      return updatedWeeks;
    });
  };

  const deleteTrackFromDay = (
    audioId: string,
    weekNumber: number,
    dayName: string
  ) => {
    setWeeks((currentWeeks) => {
      const weekIndex = currentWeeks.findIndex(
        (w) => w.week_number === weekNumber
      );
      const dayIndex = currentWeeks[weekIndex]?.days.findIndex(
        (d) => d.week_day === dayName
      );

      if (weekIndex === -1 || dayIndex === -1) {
        return currentWeeks;
      }

      const newAudioTracks = currentWeeks[weekIndex].days[
        dayIndex
      ].audioTracks.filter((track) => track.id !== audioId);
      const newDay = {
        ...currentWeeks[weekIndex].days[dayIndex],
        audioTracks: newAudioTracks,
      };
      const newWeek = {
        ...currentWeeks[weekIndex],
        days: [
          ...currentWeeks[weekIndex].days.slice(0, dayIndex),
          newDay,
          ...currentWeeks[weekIndex].days.slice(dayIndex + 1),
        ],
      };

      return [
        ...currentWeeks.slice(0, weekIndex),
        newWeek,
        ...currentWeeks.slice(weekIndex + 1),
      ];
    });
  };

  if (isLoadingProgram) {
    return <PageContentLoader />;
  }
  return (
    <>
      <div className={styles.program}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.weekTitle}>Week</th>
              {daysOfWeek.map((dayName, index) => (
                <th key={`header-${index}`}>{dayName}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {weeks.map((week, weekIndex) =>
              !weeksVisibility[week.week_number] ? (
                <tr key={week.week_number} className={styles.weekContainer}>
                  <td>
                    <div className={styles.weekNumber}>
                      <p>
                        <span className={styles.adaptiveWeekName}>Week</span>
                        {week.week_number}
                      </p>
                      {onEdit && (
                        <button
                          disabled={isLoadingProgram}
                          className={styles.deleteWeekBtn}
                          onClick={() => handleDeleteWeek(week.week_number)}
                        >
                          <Delete />
                        </button>
                      )}
                    </div>
                  </td>
                  {week.days.map((day, dayIndex) => (
                    <React.Fragment key={dayIndex}>
                      <td className={styles.adaptiveDayName}>{day.week_day}</td>
                      <td
                        key={`week-${weekIndex}-day-${dayIndex}`}
                        className={`${styles.dayColumn} ${styles.noVertical}`}
                      >
                        <div className={styles.dayContent}>
                          <textarea
                            className={`${styles.dayInput} ${
                              onEdit ? styles.active : ""
                            }`}
                            value={day.exercise_description}
                            readOnly={!onEdit}
                            onChange={(e) => {
                              const textarea = e.target;
                              textarea.style.height = "auto";
                              textarea.style.height = `${textarea.scrollHeight}px`;
                              updateExerciseDescription(
                                weekIndex,
                                dayIndex,
                                e.target.value
                              );
                            }}
                            style={{ overflowY: "hidden" }}
                          />
                          <SprintsAndIntensity
                            sprintsRecommended={day.sprintsRecommended}
                            intensityTitle={day.intensity_title}
                          />
                          <div className={styles.audioList}>
                            <AudioList
                              audioTracks={day.audioTracks}
                              programId={programId}
                              weekNumber={week.week_number}
                              dayName={daysOfWeek[dayIndex]}
                              onDeleteTrack={(audioId) =>
                                deleteTrackFromDay(
                                  audioId,
                                  week.week_number,
                                  daysOfWeek[dayIndex]
                                )
                              }
                            />
                          </div>
                          <div className={styles.buttonBox}>
                            <button
                              className={styles.audioBtn}
                              onClick={() => {
                                setSelectedDayInfo({
                                  programId,
                                  weekNumber: week.week_number,
                                  dayName: daysOfWeek[dayIndex],
                                });
                                toggleAudioModal();
                              }}
                            >
                              <AddIcon /> Add Audio
                            </button>
                            {onEdit &&
                              (day.intensity_title ? (
                                <button
                                  className={styles.editBtn}
                                  onClick={() => {
                                    setSelectedDayInfo({
                                      programId,
                                      weekNumber: week.week_number,
                                      dayName: day.week_day,
                                    });
                                    setSelectedDayIntensity({
                                      sprintsRecommended:
                                        day.sprintsRecommended,
                                      intensityId: day.intensity_id,
                                      intensityTitle: day.intensity_title,
                                    });
                                    toggleEditIntensityModal();
                                  }}
                                >
                                  <EditIcon /> Edit Intensity
                                </button>
                              ) : (
                                <button
                                  className={styles.editBtn}
                                  onClick={() => {
                                    setSelectedDayInfo({
                                      programId,
                                      weekNumber: week.week_number,
                                      dayName: day.week_day,
                                    });
                                    setSelectedDayIntensity({
                                      sprintsRecommended:
                                        day.sprintsRecommended,
                                      intensityId: day.intensity_id,
                                    });
                                    toggleSetIntensityModal();
                                  }}
                                >
                                  <AddIcon /> Set Intensity
                                </button>
                              ))}
                          </div>
                        </div>
                      </td>
                    </React.Fragment>
                  ))}
                </tr>
              ) : (
                onEdit && (
                  <ReturnDeletedWeek
                    key={week.week_number}
                    weekNumber={week.week_number}
                    onReturn={returnWeek}
                    colSpan={daysOfWeek.length + 1}
                  />
                )
              )
            )}
          </tbody>
        </table>
        {onEdit && (
          <button
            disabled={isLoadingProgram}
            className={styles.addWeek}
            onClick={handleAddWeek}
          >
            <AddIcon /> Add week
          </button>
        )}
      </div>

      <SetIntensityModal
        isModalActive={isSetIntensityModalActive}
        toggleModal={toggleSetIntensityModal}
        sprintsRecommended={selectedDayIntensity.sprintsRecommended}
        intensityId={selectedDayIntensity.intensityId}
        weekNumber={selectedDayInfo.weekNumber}
        dayName={selectedDayInfo.dayName}
        onIntensityChange={updateDayIntensity}
      />

      <EditIntensityModal
        isModalActive={isEditIntensityModalActive}
        toggleModal={toggleEditIntensityModal}
        sprintsRecommended={selectedDayIntensity.sprintsRecommended}
        intensityId={selectedDayIntensity.intensityId}
        intensityTitle={selectedDayIntensity.intensityTitle}
        onIntensityChange={updateDayIntensity}
        weekNumber={selectedDayInfo.weekNumber}
        dayName={selectedDayInfo.dayName}
      />
      <SelectAudioModal
        isModalActive={isAudioModalActive}
        toggleModal={toggleAudioModal}
        programId={selectedDayInfo.programId}
        weekNumber={selectedDayInfo.weekNumber}
        dayName={selectedDayInfo.dayName}
        onTracksSelected={addSelectedTracksToDay}
      />
    </>
  );
};

export default ProgramWeeks;
