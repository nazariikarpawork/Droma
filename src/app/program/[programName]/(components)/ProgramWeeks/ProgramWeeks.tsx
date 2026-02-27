"use client";
import { useEffect, useState, FC } from "react";
import styles from "./ProgramWeeks.module.scss";
import { AddIcon, CloseIcon, Edit, EditIcon } from "@/app/(svg)/AllSvg";
import SetIntensityModal from "./(components)/SetIntensityModal/SetIntensityModal";
import SelectAudioModal from "./(components)/AddAudioModal/SelectAudioModal";
import { deleteAudioForDay } from "@/redux/program/program.slice";
import { useDispatch } from "react-redux";
import EditIntensityModal from "./(components)/EditIntensityModal/EditIntensityModal";
import ShortenedText from "@/app/(components)/ShortenedText/ShortenedText";
import AudioList from "./(components)/AudioList/AudioList";

interface ProgramWeeksProps {
  programId: string;
  weeks: Week[];
  onEdit: boolean;
  setOnEdit: boolean;
}

const ProgramWeeks: FC<ProgramWeeksProps> = ({
  programId,
  weeks: initialWeeks,
  onEdit,
  setOnEdit,
}) => {
  const [weeks, setWeeks] = useState<Week[]>([]);
  console.log(weeks, "weeks");
  const [editableCell, setEditableCell] = useState<{ [key: string]: boolean }>(
    {}
  );
  const dispatch = useDispatch();
  const [isAudioModalActive, setAudioModalActive] = useState(false);
  const [isSetIntensityModalActive, setSetIntensityModalActive] =
    useState(false);
  const [isEditIntensityModalActive, setEditIntensityModalActive] =
    useState(false);

  const toggleAudioModal = () => setAudioModalActive(!isAudioModalActive);
  const toggleSetIntensityModal = () =>
    setSetIntensityModalActive(!isSetIntensityModalActive);
  const toggleEditIntensityModal = () =>
    setEditIntensityModalActive(!isEditIntensityModalActive);

  const [selectedDayInfo, setSelectedDayInfo] = useState({
    programId: null,
    weekNumber: null,
    dayName: "",
  });

  useEffect(() => {
    setWeeks(initialWeeks);
  }, [initialWeeks]);

  const daysOfWeek = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const toggleEditability = (weekIndex: number, dayIndex: number) => {
    const key = `week-${weekIndex}-day-${dayIndex}`;
    setEditableCell((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAddWeek = () => {
    const newWeekNumber =
      weeks.length > 0 ? weeks[weeks.length - 1].week_number + 1 : 1;
    const newWeek = {
      week_number: newWeekNumber,
      days: Array(7).fill({ exercise_description: "", audioTracks: [] }),
    };
    setWeeks([...weeks, newWeek]);
  };
  const updateExerciseDescription = (weekIndex, dayIndex, newDescription) => {
    setWeeks((weeks) =>
      weeks.map((week, wIndex) => {
        if (wIndex === weekIndex) {
          return {
            ...week,
            days: week.days.map((day, dIndex) => {
              if (dIndex === dayIndex) {
                return { ...day, exercise_description: newDescription };
              }
              return day;
            }),
          };
        }
        return week;
      })
    );
  };

  // const Shortened = (title, maxLength = 10) => {
  //   if (title.length > maxLength) {
  //     return title.substring(0, maxLength) + "...";
  //   }
  //   return title;
  // };



  return (
    <>
      <div className={styles.program}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.weekTitle}>Week</th>
              {daysOfWeek.map((dayName, index) => (
                // <th key={`header-${index}`}>{dayName}</th>
                <th key={`header-${index}`}>{dayName}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {weeks.map((week, weekIndex) => (
              <tr key={`week-${week.week_number}`}>
                <td className={styles.weekA}>
                  <div className={styles.weekNumber}>
                    <span className={styles.adaptiveWeekName}>Week</span>{" "}
                    {week.week_number}
                  </div>
                </td>
                {week.days.map((day, dayIndex) => {
                  const key = `week-${weekIndex}-day-${dayIndex}`;
                  return (
                    <>
                      <td className={styles.adaptiveDayName}>{day.week_day}</td>
                      <td key={key}>
                        <div className={styles.dayContent}>
                          <div className={styles.textarea}>
                            <textarea
                              className={styles.dayInput}
                              value={day.exercise_description}
                              readOnly={!onEdit}
                              onChange={(e) =>
                                updateExerciseDescription(
                                  weekIndex,
                                  dayIndex,
                                  e.target.value
                                )
                              }
                            />
                          </div>
                          <div className={styles.buttonsBox}>
                            <div className={styles.audioTracksList}>
                              <AudioList
                                audioTracks={day.audioTracks}
                                programId={programId}
                                weekNumber={week.week_number}
                                dayName={daysOfWeek[dayIndex]}
                              />
                            </div>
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
                            {day.intensity_id ? (
                              <button
                                className={styles.editBtn}
                                onClick={toggleEditIntensityModal}
                              >
                                <EditIcon />
                                Edit Intensity
                              </button>
                            ) : (
                              <button
                                className={styles.audioBtn}
                                onClick={toggleSetIntensityModal}
                              >
                                <AddIcon /> Set Intensity
                              </button>
                            )}
                          </div>
                        </div>
                      </td>
                    </>
                  );
                })}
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
      />
      <EditIntensityModal
        isModalActive={isEditIntensityModalActive}
        toggleModal={toggleEditIntensityModal}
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

{
  /* <textarea
                          className={styles.dayInput}
                          value={day.exercise_description}
                          readOnly={!editableCell[key]}
                          onChange={(e) =>
                            updateExerciseDescription(
                              weekIndex,
                              dayIndex,
                              e.target.value
                            )
                          }
                        /> */
}
// const updateExerciseDescription = (
//   programId: number,
//   dayIndex: number,
//   newDescription: string
// ) => {
//   setWeeks((currentWeeks) =>
//     currentWeeks.map((week, wIndex) => {
//       if (wIndex === weekIndex) {
//         return {
//           ...week,
//           days: week.days.map((day, dIndex) => {
//             if (dIndex === dayIndex) {
//               return { ...day, exercise_description: newDescription };
//             }
//             return day;
//           }),
//         };
//       }
//       return week;
//     })
//   );
// };
