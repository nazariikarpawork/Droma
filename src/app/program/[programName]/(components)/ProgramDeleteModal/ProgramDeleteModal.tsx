"use client";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import styles from "./ProgramDeleteModal.module.scss";
import { deleteProgram } from "@/redux/program/program.slice";
import { Delete } from "@/app/(svg)/AllSvg";
import ConfirmDialog from "@/app/(components)/ConfirmDialog/ConfirmDialog";
import { AppDispatch } from "@/redux/store";

const ProgramDeleteModal: React.FC<{ programId: string }> = ({ programId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const toggleModal = () => {
    setIsOpen(!isOpen);
  };

  const handleDelete = () => {
    dispatch(deleteProgram(programId));
    toggleModal();
    router.push("/program");
  };

  return (
    <>
      <div className={styles.logout}>
        <button className={styles.logoutButton} onClick={toggleModal}>
          <Delete /> Delete Program
        </button>
      </div>

      <ConfirmDialog
        isOpen={isOpen}
        title="Delete program?"
        confirmLabel="Delete"
        tone="danger"
        onCancel={toggleModal}
        onConfirm={handleDelete}
      >
        <p>This program and its weekly plan will be removed.</p>
        <p>Runners following it will no longer see it in the app.</p>
      </ConfirmDialog>
    </>
  );
};

export default ProgramDeleteModal;
