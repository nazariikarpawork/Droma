"use client";
import { useEffect, useState, FC } from "react";
import styles from "./ProgramWeeks.module.scss";
import { AddIcon, EditIcon } from "@/app/(svg)/AllSvg";
import SetIntensityModal from "./(components)/SetIntensityModal/SetIntensityModal";
import SelectAudioModal from "./(components)/AddAudioModal/SelectAudioModal";
import EditIntensityModal from "./(components)/EditIntensityModal/EditIntensityModal";
import AudioList from "./(components)/AudioList/AudioList";
import { updateProgram } from "@/redux/program/program.slice";
import { useDispatch } from "react-redux";
import SprintsAndIntensity from "./(components)/SprintsAndIntensity/SptintsAndIntensity";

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
  const [weeks, setWeeks] = useState<Week[]>([]);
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
  const dispatch = useDispatch();

  useEffect(() => {
    setWeeks(initialWeeks);
  }, [initialWeeks]);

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
    const newWeek: Week = {
      week_number: newWeekNumber,
      days: Array(7).fill({ exercise_description: "", audioTracks: [] }),
    };
    setWeeks([...weeks, newWeek]);
  };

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

  const saveProgramChanges = () => {
    if (changedDescriptions.length > 0) {
      dispatch(updateProgram(changedDescriptions));
      setChangedDescriptions([]);
    }
  };

  const toggleAudioModal = () => setAudioModalActive(!isAudioModalActive);
  const toggleSetIntensityModal = () =>
    setSetIntensityModalActive(!isSetIntensityModalActive);
  const toggleEditIntensityModal = () =>
    setEditIntensityModalActive(!isEditIntensityModalActive);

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
            {weeks.map((week, weekIndex) => (
              <tr key={week.id || weekIndex} className={styles.weekContainer}>
                <td className={styles.weekA}>
                  <div className={styles.weekNumber}>
                    <span className={styles.adaptiveWeekName}>Week</span>{" "}
                    {week.week_number}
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
                                  setSelectedDayIntensity({
                                    sprintsRecommended: day.sprintsRecommended,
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
                                  setSelectedDayIntensity({
                                    sprintsRecommended: day.sprintsRecommended,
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
            ))}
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
      />
      <EditIntensityModal
        isModalActive={isEditIntensityModalActive}
        toggleModal={toggleEditIntensityModal}
        sprintsRecommended={selectedDayIntensity.sprintsRecommended}
        intensityId={selectedDayIntensity.intensityId}
        intensityTitle={selectedDayIntensity.intensityTitle}
      />
      <SelectAudioModal
        isModalActive={isAudioModalActive}
        toggleModal={toggleAudioModal}
        programId={selectedDayInfo.programId}
        weekNumber={selectedDayInfo.weekNumber}
        dayName={selectedDayInfo.dayName}
      />
    </>
  );
};

export default ProgramWeeks;
