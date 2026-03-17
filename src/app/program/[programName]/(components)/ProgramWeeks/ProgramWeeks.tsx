"use client";
import { useEffect, useState, FC } from "react";
import styles from "./ProgramWeeks.module.scss";
import { AddIcon, Delete, EditIcon } from "@/app/(svg)/AllSvg";
import SetIntensityModal from "./(components)/SetIntensityModal/SetIntensityModal";
import SelectAudioModal from "./(components)/AddAudioModal/SelectAudioModal";
import EditIntensityModal from "./(components)/EditIntensityModal/EditIntensityModal";
import AudioList from "./(components)/AudioList/AudioList";
import { useSelector } from "react-redux";
import SprintsAndIntensity from "./(components)/SprintsAndIntensity/SptintsAndIntensity";
import ReturnDeletedWeek from "./(components)/ReturnDeletedWeek/ReturnDeletedWeek";
import { daysOfWeek, modifyDays, modifyUpdateWeeks } from "@/helpers";
import { PageContentLoader } from "@/app/(components)";

interface Day {
  sprintsRecommended: boolean;
  exercise_description: string;
  audioTracks: any[];
  week_day?: string;
  intensity_id?: any;
  intensity_title?: string;
}

interface Week {
  week_number: number;
  days: Day[];
}

interface ProgramWeeksProps {
  programId: string;
  weeks: Week[];
  onEdit: boolean;
  setWeeks: any;
  weeksVisibility: any;
  handleAddWeek: () => void;
  updateExerciseDescription: () => void;
  handleDeleteWeek: (weekNumber: number) => void;
  updateDayIntensity: any;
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
  const isLoadingProgram = useSelector((state) => state.program.isLoading);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [changesMade, setChangesMade] = useState(false);
  const [hasAddedInitialWeek, setHasAddedInitialWeek] = useState(false);

  const [loadedWeeks, setLoadedWeeks] = useState<Week[]>([]);

  const [isAudioModalActive, setAudioModalActive] = useState(false);
  const [isSetIntensityModalActive, setSetIntensityModalActive] =
    useState(false);
  const [isEditIntensityModalActive, setEditIntensityModalActive] =
    useState(false);
  const [selectedDayInfo, setSelectedDayInfo] = useState({
    programId: null,
    weekNumber: null,
    dayName: "",
  });
  const [selectedDayIntensity, setSelectedDayIntensity] = useState({
    sprintsRecommended: "",
    intensityId: "",
    title: "",
  });

  const toggleAudioModal = () => setAudioModalActive(!isAudioModalActive);
  const toggleSetIntensityModal = () =>
    setSetIntensityModalActive(!isSetIntensityModalActive);
  const toggleEditIntensityModal = () =>
    setEditIntensityModalActive(!isEditIntensityModalActive);

  useEffect(() => {
    const adjustTextareaHeight = (textarea) => {
      textarea.style.height = "auto";
      textarea.style.height = `${textarea.scrollHeight}px`;
    };

    const textareas = document.querySelectorAll("textarea");
    textareas.forEach(adjustTextareaHeight);
  }, [weeks]);

  const addSelectedTracksToDay = (
    weekNumber: number,
    dayName: string | undefined,
    selectedTracksInfo: any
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
    audioId: any,
    weekNumber: number,
    dayName: string | undefined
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
                <tr className={styles.weekContainer}>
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
                    <>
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
                    </>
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
