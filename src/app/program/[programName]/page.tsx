"use client";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { usePathname } from "next/navigation";
import {
  fetchTrainerProgramById,
  clearCurrentProgram,
  fetchAllProgramIntensity,
  addProgramWeek,
  updateProgram,
} from "@/redux/program/program.slice";
import ProgramHeader from "./(components)/ProgramHeader/ProgramHeader";
import ProgramToolkit from "./(components)/ProgramToolkit/ProgramControlPanel";
import ProgramWeeks from "./(components)/ProgramWeeks/ProgramWeeks";
import { PageContentLoader } from "@/app/(components)";
import { daysOfWeek, modifyDays, modifyUpdateWeeks } from "@/helpers";

export default function ProgramDetails() {
  const pathname = usePathname();
  const segments = pathname.split("/");
  const dispatch = useDispatch();
  const programId = segments[segments.length - 1];
  const [weeks, setWeeks] = useState<any>([]);
  const [weeksToDelete, setWeeksToDelete] = useState<number[]>([]);
  const [onEdit, setOnEdit] = useState(false);
  const [weeksVisibility, setWeeksVisibility] = useState<
    Record<number, boolean>
  >({});
  const isLoadingProgram = useSelector((state) => state.program.isLoading);
  const currentProgram = useSelector((state) => state.program.currentProgram);
  const [changedDescriptions, setChangedDescriptions] = useState([]);
  const [changedIntensities, setChangedIntensities] = useState([]);
  const hasChanges = changedDescriptions.length > 0 || weeksToDelete.length > 0;

  const newWeekNumber =
    weeks.length > 0 ? weeks[weeks.length - 1].week_number + 1 : 1;

  const newWeek = modifyDays({ programId, newWeekNumber });

  const handleAddWeek = async () => {
    const newProgramWeek = {
      days: newWeek,
    };

    try {
      const resultAction = await dispatch(addProgramWeek(newProgramWeek));

      if (addProgramWeek.fulfilled.match(resultAction)) {
        dispatch(fetchTrainerProgramById(programId));
      } else {
        console.error("Failed to add program week:", resultAction.payload);
      }
    } catch (error) {
      console.error("Unexpected error while adding week:", error);
    }
  };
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
      weekNumber,
    }));
    setWeeksToDelete((prev) => prev.filter((num) => num !== weekNumber));
  };

  const saveChanges = async () => {
    const updatedDescriptions = changedDescriptions.filter(
      (desc) => !weeksToDelete.includes(desc.week_number)
    );
    const updatedIntensities = changedIntensities.filter(
      (intensity) => !weeksToDelete.includes(intensity.week_number)
    );
    const changesToSave = [...updatedDescriptions, ...updatedIntensities];
    const updatedProgram = modifyUpdateWeeks({
      deleteWeeks: weeksToDelete,
      updateDays: changesToSave,
    });

    const data = await dispatch(updateProgram({ updatedProgram, programId }));
    setWeeksVisibility({});

    const modArr = data.payload?.currentWeeks;
    setWeeks([...modArr]);
  };
  const updateExerciseDescription = (
    weekIndex: number,
    dayIndex: number,
    newDescription: string
  ) => {
    console.log(weekIndex, dayIndex, newDescription, "datatatattatattatta");
    const updatedWeeks = weeks.map((week, wIndex) =>
      wIndex === weekIndex
        ? {
            ...week,
            days: week.days.map((day, dIndex) =>
              dIndex === dayIndex
                ? { ...day, exercise_description: newDescription, programId }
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
    if (programId) {
      dispatch(fetchTrainerProgramById(programId));
    }

    dispatch(fetchAllProgramIntensity());

    return () => {
      dispatch(clearCurrentProgram());
    };
  }, [programId, dispatch]);

  useEffect(() => {
    const modifyCurrentProgramWeeks =
      currentProgram?.weeksArray?.map(
        ({ week_number, program_id, days }: any) => ({
          week_number,
          program_id,
          days,
        })
      ) ?? [];
    console.log(
      JSON.stringify(modifyCurrentProgramWeeks),
      "modifyCurrentProgramWeeks"
    );
    if (modifyCurrentProgramWeeks.length) {
      setWeeks([...modifyCurrentProgramWeeks]);
    }
  }, [currentProgram]);

  if (isLoadingProgram || !currentProgram) {
    return <PageContentLoader />;
  }
  console.log(weeks, "ewewwwedwedewdewdwededewdewjdoewodowejdowedojwedowed");
  return (
    <div>
      <ProgramHeader title={currentProgram?.programs?.title} />
      <ProgramToolkit
        disabledSaveChanges={hasChanges}
        saveChanges={saveChanges}
        title={currentProgram?.programs?.title}
        programId={programId}
        onEdit={onEdit}
        setOnEdit={setOnEdit}
      />
      {/* /Test */}
      {/* {weeks.map((it) => (
        <>{it.week_number}</>
      ))} */}
      <ProgramWeeks
        updateExerciseDescription={updateExerciseDescription}
        updateDayIntensity={updateDayIntensity}
        returnWeek={returnWeek}
        weeksVisibility={weeksVisibility}
        setWeeks={setWeeks}
        handleDeleteWeek={handleDeleteWeek}
        handleAddWeek={handleAddWeek}
        programId={programId}
        weeks={weeks}
        onEdit={onEdit}
        setOnEdit={setOnEdit}
      />
    </div>
  );
}
