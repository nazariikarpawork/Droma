'use client'
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { usePathname } from "next/navigation";
import {
  fetchTrainerProgramById,
  clearCurrentProgram // Імпортування нового екшна
} from "@/redux/program/program.slice";
import ProgramHeader from "./(components)/ProgramHeader/ProgramHeader";
import ProgramToolkit from "./(components)/ProgramToolkit/ProgramControlPanel";
import ProgramWeeks from "./(components)/ProgramWeeks/ProgramWeeks";

export default function ProgramDetails() {
  const pathname = usePathname();
  const segments = pathname.split("/");
  const programId = segments[segments.length - 1];
  const dispatch = useDispatch();
  const currentProgram = useSelector((state) => state.program.currentProgram);

  useEffect(() => {
    if (programId) {
      dispatch(fetchTrainerProgramById(programId));
    }

    // Додаємо функцію очищення, яка буде викликатись при демонтажі компонента
    return () => {
      dispatch(clearCurrentProgram());
    };
  }, [programId, dispatch]);

  useEffect(() => {
    if (currentProgram) {
      // console.log("Current Program Data:", currentProgram);
    }
  }, [currentProgram]);

  if (!currentProgram) {
    return <></>; // Відображення завантаження поки дані відсутні
  }

  return (
    <div>
      <ProgramHeader title={currentProgram.programs.title} />
      <ProgramToolkit
        title={currentProgram.programs.title}
        programId={programId}
      />
      <ProgramWeeks/>
    </div>
  );
}
