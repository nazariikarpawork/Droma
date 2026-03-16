import React, { useState } from "react";
import styles from "./ProgramControlPanel.module.scss";
import { Title } from "@/app/(components)";
import ProgramDeleteModal from "../ProgramDeleteModal/ProgramDeleteModal";
import { Edit } from "@/app/(svg)/AllSvg";

const ProgramToolkit: React.FC<{
  saveChanges: any;
  disabledSaveChanges: any;
  title: string;
  programId: string;
  onEdit: boolean;
  setOnEdit: any;
}> = ({
  title,
  programId,
  onEdit,
  setOnEdit,
  saveChanges,
  disabledSaveChanges,
}) => {
  const Shortened = (title: string, maxLength = 25) => {
    if (title?.length > maxLength) {
      return title.substring(0, maxLength) + "...";
    }
    return title;
  };

  const handleEdit = () => {
    setOnEdit(true);
  };

  const handleDone = () => {
    saveChanges();
    setOnEdit(false);
  };

  return (
    <>
      <div className={styles.toolBox}>
        <Title text={Shortened(title)} />

        <div className={styles.buttonsBox}>
          {onEdit ? (
            <>
              <button
                disabled={!disabledSaveChanges}
                onClick={handleDone}
                className={styles.doneBtn}
              >
                Done
              </button>
              <ProgramDeleteModal programId={programId} />
            </>
          ) : (
            <button onClick={handleEdit} className={styles.editBtn}>
              <Edit />
              Edit
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default ProgramToolkit;
