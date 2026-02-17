"use client";
import { fetchTrainerProgramById } from "@/redux/program/program.slice";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import ProgramHeader from "./(components)/ProgramHeader/ProgramHeader";
import ProgramToolkit from "./(components)/ProgramToolkit/ProgramControlPanel";
import ProgramWeeks from "./(components)/ProgramWeeks/ProgramWeeks";

export default function ProgramDetails() {
  const pathname = usePathname();
  const segments = pathname.split("/");
  const programId = segments[segments.length - 1];
  const dispatch = useDispatch();

  useEffect(() => {
    if (programId) {
      dispatch(fetchTrainerProgramById(programId));
    }
    
  }, [programId, dispatch]);

  const currentProgram = useSelector((state) => state.program.currentProgram);

  useEffect(() => {
    if (currentProgram) {
      console.log("Current Program Data:", currentProgram);
    }
  }, [currentProgram]);

  if (!currentProgram) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <ProgramHeader />
      <ProgramToolkit
        title={currentProgram.programs.title}
        programId={programId}
      />
      <ProgramWeeks/>
      {/* <Title text={currentProgram.programs.title || "Program Details"} /> */}
    </div>
  );
}
