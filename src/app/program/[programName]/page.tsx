"use client";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { usePathname } from "next/navigation";
import {
  fetchTrainerProgramById,
  clearCurrentProgram,
  fetchAllProgramIntensity,
} from "@/redux/program/program.slice";
import ProgramHeader from "./(components)/ProgramHeader/ProgramHeader";
import ProgramToolkit from "./(components)/ProgramToolkit/ProgramControlPanel";
import ProgramWeeks from "./(components)/ProgramWeeks/ProgramWeeks";
import { PageContentLoader } from "@/app/(components)";

export default function ProgramDetails() {
  const pathname = usePathname();
  const segments = pathname.split("/");
  const programId = segments[segments.length - 1];
  
  const dispatch = useDispatch();
  const currentProgram = useSelector((state) => state.program.currentProgram);
  const [onEdit, setOnEdit] = useState(false)
  const [editMode, setEditMode] = useState(false);
  useEffect(() => {
    if (programId) {
      dispatch(fetchTrainerProgramById(programId));
    }
  
    dispatch(fetchAllProgramIntensity());

    return () => {
      dispatch(clearCurrentProgram());
    };
  }, [programId, dispatch]);

  if (!currentProgram) {
    return <PageContentLoader/>;
  }

  return (
    <div>
      <ProgramHeader title={currentProgram.programs.title} />
      <ProgramToolkit
        title={currentProgram.programs.title}
        programId={programId}
        onEdit={onEdit}
        setOnEdit={setOnEdit}
      />
      <ProgramWeeks
        programId={programId}
        weeks={currentProgram.weeksArray}
        onEdit={onEdit}
        setOnEdit={setOnEdit}
      />
    </div>
  );
}
