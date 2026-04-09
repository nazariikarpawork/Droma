"use client";
import React, { useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { usePathname, useRouter } from "next/navigation";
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
import type { Week } from "./(components)/ProgramWeeks/ProgramWeeks";
import { PageContentLoader } from "@/app/(components)";
import ConfirmDialog from "@/app/(components)/ConfirmDialog/ConfirmDialog";
import { daysOfWeek, modifyDays, modifyUpdateWeeks } from "@/helpers";
import type { DescriptionChange, IntensityChange } from "@/helpers";

export default function ProgramDetails() {
  const pathname = usePathname();
  const segments = pathname.split("/");
  const router = useRouter();
  const dispatch = useAppDispatch();
  const programId = segments[segments.length - 1];
  const [weeks, setWeeks] = useState<Week[]>([]);
  const [weeksToDelete, setWeeksToDelete] = useState<number[]>([]);
  const [onEdit, setOnEdit] = useState(false);
  const [weeksVisibility, setWeeksVisibility] = useState<
    Record<number, boolean>
  >({});
  const isLoadingProgram = useAppSelector((state) => state.program.isLoading);
  const currentProgram = useAppSelector((state) => state.program.currentProgram);
  const haveUserProgram = useAppSelector((state) => state.program.haveUserProgram);
  const [changedDescriptions, setChangedDescriptions] = useState<
    DescriptionChange[]
  >([]);
  const [changedIntensities, setChangedIntensities] = useState<
    IntensityChange[]
  >([]);
  // A failed save: the message, and whether the edits are still pending (a
  // full failure, so retrying makes sense) or were partly applied (207).
  const [saveProblem, setSaveProblem] = useState<
    { message: string; details: string[]; canRetry: boolean } | null
  >(null);
  const isDashBordEdited =
    !!changedDescriptions.length ||
    !!weeksToDelete.length ||
    !!changedIntensities.length;

  const newWeekNumber =
    weeks.length > 0 ? weeks[weeks.length - 1].week_number + 1 : 1;

  const newWeek = modifyDays({ programId, newWeekNumber });

  const handleAddWeek = async () => {
    const newProgramWeek = {
      week_number: newWeekNumber,
      programId,
      days: newWeek,
    };

    try {
      setWeeks([...weeks, newProgramWeek]);
      await dispatch(addProgramWeek(newProgramWeek));
    } catch (error) {
      console.error("Unexpected error while adding week:", error);
    }
  };
  const handleDeleteWeek = (weekNumber: number) => {
    setWeeksVisibility((prev) => ({
      ...prev,
      [weekNumber]: true,
    }));
    setWeeksToDelete((prev) => Array.from(new Set([...prev, weekNumber])));
  };

  const returnWeek = (weekNumber: number) => {
    setWeeksVisibility((prev) => ({
      ...prev,
      [weekNumber]: false,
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

    const result = await dispatch(updateProgram({ updatedProgram, programId }));

    // Nothing was saved: keep every pending edit so the trainer can retry.
    // This used to clear them first and then throw on the missing response.
    if (!updateProgram.fulfilled.match(result)) {
      setSaveProblem({
        message: (result.payload as string | undefined) ?? "The program could not be saved.",
        details: [],
        canRetry: true,
      });
      return;
    }

    setWeeksVisibility({});
    setWeeksToDelete([]);
    setChangedDescriptions([]);
    setChangedIntensities([]);
    setWeeks([...result.payload.currentWeeks]);

    // 207: the rest was saved and currentWeeks is the server's state, but some
    // changes were rejected — say which instead of reporting success.
    const errors = (result.payload.errors ?? []) as { error?: string }[];
    if (errors.length) {
      setSaveProblem({
        message: "Some changes were not saved.",
        details: errors.map((e) => e.error ?? "Unknown error"),
        canRetry: false,
      });
    }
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
    dayName: string,
    intensityId: string | null,
    intensityTitle: string | null,
    sprintsRecommended: boolean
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
    if (!haveUserProgram && isLoadingProgram) {
      router.push("/program");
    }
  }, [haveUserProgram, isLoadingProgram]);

  useEffect(() => {
    // Only the fetched program carries `weeksArray`; a save's payload and `[]` don't.
    const weeksArray =
      currentProgram && "weeksArray" in currentProgram
        ? currentProgram.weeksArray
        : undefined;
    const modifyCurrentProgramWeeks =
      weeksArray?.map(({ week_number, program_id, days }) => ({
        week_number,
        program_id,
        days,
      })) ?? [];

    if (modifyCurrentProgramWeeks.length) {
      setWeeks([...modifyCurrentProgramWeeks]);
    }
  }, [currentProgram]);

  if (!currentProgram) {
    return <PageContentLoader />;
  }
  // `[]` (saving, or a failed fetch) has no title. "" renders exactly like undefined did.
  const programTitle =
    (Array.isArray(currentProgram)
      ? undefined
      : currentProgram.programs?.title) ?? "";
  return (
    <div>
      <ProgramHeader title={programTitle} />
      <ProgramToolkit
        disabledSaveChanges={isDashBordEdited}
        saveChanges={saveChanges}
        title={programTitle}
        programId={programId}
        onEdit={onEdit}
        setOnEdit={setOnEdit}
      />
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
      <ConfirmDialog
        isOpen={saveProblem !== null}
        title={saveProblem?.canRetry ? "Changes not saved" : "Saved with errors"}
        onCancel={() => setSaveProblem(null)}
        onConfirm={() => {
          const retry = saveProblem?.canRetry;
          setSaveProblem(null);
          if (retry) saveChanges();
        }}
        confirmLabel={saveProblem?.canRetry ? "Try again" : "OK"}
        cancelLabel="Close"
      >
        <p>{saveProblem?.message}</p>
        {saveProblem?.canRetry && <p>Your edits are still here.</p>}
        {!!saveProblem?.details.length && (
          <ul>
            {saveProblem.details.map((detail, i) => (
              <li key={i}>{detail}</li>
            ))}
          </ul>
        )}
      </ConfirmDialog>
    </div>
  );
}
