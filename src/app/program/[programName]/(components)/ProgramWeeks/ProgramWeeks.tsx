"use client";
import { useEffect, useState, FC } from "react";
import styles from "./ProgramWeeks.module.scss";
import { AddIcon, Delete, EditIcon } from "@/app/(svg)/AllSvg";
import SetIntensityModal from "./(components)/SetIntensityModal/SetIntensityModal";
import SelectAudioModal from "./(components)/AddAudioModal/SelectAudioModal";
import EditIntensityModal from "./(components)/EditIntensityModal/EditIntensityModal";
import AudioList from "./(components)/AudioList/AudioList";
import { deleteWeeks, fetchTrainerProgramById, updateProgram } from "@/redux/program/program.slice";
import { useDispatch } from "react-redux";
import SprintsAndIntensity from "./(components)/SprintsAndIntensity/SptintsAndIntensity";
import ReturnDeletedWeek from "./(components)/ReturnDeletedWeek/ReturnDeletedWeek";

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
  setOnEdit: (value: boolean) => void;
}

const ProgramWeeks: FC<ProgramWeeksProps> = ({
  programId,
  weeks: initialWeeks,
  onEdit,
  setOnEdit,
}) => {
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [changesMade, setChangesMade] = useState(false);
  const [hasAddedInitialWeek, setHasAddedInitialWeek] = useState(false);
  const dispatch = useDispatch();
  const [loadedWeeks, setLoadedWeeks] = useState<Week[]>([]);
  const [weeks, setWeeks] = useState<Week[]>([]);
  const [weeksToDelete, setWeeksToDelete] = useState<number[]>([]);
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
  const [changedDescriptions, setChangedDescriptions] = useState([]);
  const [changedIntensities, setChangedIntensities] = useState([]);

  const toggleAudioModal = () => setAudioModalActive(!isAudioModalActive);
  const toggleSetIntensityModal = () =>
    setSetIntensityModalActive(!isSetIntensityModalActive);
  const toggleEditIntensityModal = () =>
    setEditIntensityModalActive(!isEditIntensityModalActive);

  const [weeksVisibility, setWeeksVisibility] = useState<
    Record<number, boolean>
  >({});

  const handleDeleteWeek = (weekNumber: number) => {
    setWeeksVisibility((prev) => ({
      ...prev,
      [weekNumber]: true,
    }));
    setWeeksToDelete((prev) => [...new Set([...prev, weekNumber])]);
  };

  const returnWeek = (weekNumber: number) => {
    setWeeksVisibility((prev) => ({
      ...prev,
      [weekNumber]: false,
    }));
    setWeeksToDelete((prev) => prev.filter((num) => num !== weekNumber));
  };

  useEffect(() => {
    const adjustTextareaHeight = (textarea) => {
      textarea.style.height = "auto";
      textarea.style.height = `${textarea.scrollHeight}px`;
    };

    const textareas = document.querySelectorAll("textarea");
    textareas.forEach(adjustTextareaHeight);
  }, [weeks]);

  useEffect(() => {
    if (!onEdit) {
      saveProgramChanges();
    }
  }, [onEdit]);

  const daysOfWeek = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const handleAddWeek = () => {
    const newWeekNumber =
      weeks.length > 0 ? weeks[weeks.length - 1].week_number + 1 : 1;
    const newDays = daysOfWeek.map((dayName) => ({
      week_day: dayName,
      exercise_description: "",
      audioTracks: [],
      sprintsRecommended: false,
    }));
    const newWeek: Week = {
      week_number: newWeekNumber,
      days: newDays,
    };
    setWeeks([...weeks, newWeek]);

    setWeeksToDelete((prev) => prev.filter((num) => num !== newWeekNumber));
  };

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

  const updateDayIntensity = (
    weekNumber: number,
    dayName: string | undefined,
    intensityId: any,
    intensityTitle: any,
    sprintsRecommended: any
  ) => {
    setWeeks((weeks) =>
      weeks.map((week) => {
        if (week.week_number === weekNumber) {
          return {
            ...week,
            days: week.days.map((day) => {
              if (day.week_day === dayName) {
                const updatedDay = {
                  ...day,
                  intensity_id: intensityId,
                  intensity_title: intensityTitle,
                  sprintsRecommended: sprintsRecommended,
                };
                const change = {
                  program_id: programId,
                  week_day: dayName,
                  week_number: weekNumber,
                  intensity_id: intensityId,
                  intensity_title: intensityTitle,
                  sprintsRecommended: sprintsRecommended,
                };
                setChangedIntensities((prevChanges) => {
                  const changesWithoutCurrent = prevChanges.filter(
                    (changeItem) =>
                      changeItem.week_day !== dayName ||
                      changeItem.week_number !== weekNumber
                  );
                  return [...changesWithoutCurrent, change];
                });

                return updatedDay;
              }
              return day;
            }),
          };
        }
        return week;
      })
    );
  };

  useEffect(() => {
    if (initialWeeks.length === 0) {
      setOnEdit(true);
      handleAddWeek();
    } else {
      setWeeks(initialWeeks);
      setLoadedWeeks(initialWeeks)
    }

    setIsDataLoaded(true);
  }, [setWeeks]);

  const updateExerciseDescription = (
    weekIndex: number,
    dayIndex: number,
    newDescription: string
  ) => {
    const updatedWeeks = weeks.map((week, wIndex) =>
      wIndex === weekIndex
        ? {
            ...week,
            days: week.days.map((day, dIndex) =>
              dIndex === dayIndex
                ? { ...day, exercise_description: newDescription }
                : day
            ),
          }
        : week
    );
    setWeeks(updatedWeeks);

    const change = {
      program_id: programId,
      week_number: weekIndex + 1,
      week_day: daysOfWeek[dayIndex],
      exercise_description: newDescription,
    };
    setChangedDescriptions([
      ...changedDescriptions.filter(
        (description) =>
          description.week_day !== change.week_day ||
          description.week_number !== change.week_number
      ),
      change,
    ]);
  };

  const renumberLocalWeeks = (weeksToRenumber: any[]) => {  
    setChangesMade(true);
    setWeeksVisibility([])
    const renumberedWeeks = weeksToRenumber.map((week, index) => ({
      ...week,
      week_number: index + 1
    }));
    setWeeks(renumberedWeeks);

  };
  
  const saveProgramChanges = () => {
    const updatedDescriptions = changedDescriptions.filter(
      desc => !weeksToDelete.includes(desc.week_number)
    );
    const updatedIntensities = changedIntensities.filter(
      intensity => !weeksToDelete.includes(intensity.week_number)
    );

    setChangedDescriptions(updatedDescriptions);
    setChangedIntensities(updatedIntensities);
    if (weeksToDelete.length > 0) {
      const filteredWeeksToDelete = weeksToDelete.filter((weekNumber) =>
        initialWeeks.some((week) => week.week_number === weekNumber)
      );
      if(filteredWeeksToDelete.length !== 0){
        dispatch(deleteWeeks({ programId, weeks: filteredWeeksToDelete }));
      }
      
    
      const updatedWeeks = weeks.filter((week) =>
        !weeksToDelete.includes(week.week_number) ||
        filteredWeeksToDelete.includes(week.week_number)
      );

      renumberLocalWeeks(updatedWeeks);
    }
    
    const changesToSave = [...updatedDescriptions, ...updatedIntensities];
    if (changesToSave.length > 0) {
      dispatch(updateProgram(changesToSave));
    }

    setChangedDescriptions([]);
    setChangedIntensities([]);
    setWeeksToDelete([]);
  };
  


  useEffect(() => {
    if (onEdit && changesMade) {
      dispatch(fetchTrainerProgramById(programId));
      setChangesMade(false);
    }
  }, [onEdit, dispatch, programId, changesMade]);

  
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
                <tr key={weekIndex + 1} className={styles.weekContainer}>
                  <td>
                    <div className={styles.weekNumber}>
                      <p>
                        <span className={styles.adaptiveWeekName}>Week</span>
                        {week.week_number}
                      </p>
                      {onEdit && (
                        <button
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
                    key={`hidden-${weekIndex}`}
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
          <div className={styles.addWeek} onClick={handleAddWeek}>
            <AddIcon /> Add week
          </div>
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
