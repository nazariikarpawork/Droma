import React from "react";
import { List } from "@/app/(svg)/AllSvg";
import AddIcon from "../../../../../public/images/Plus.svg";
import Image from "next/image";
import styles from "./NoPrograms.module.scss";
import ProgramModal from "../ProgramModal/ProgramModal";

interface NoProgramsProps {
  toggleModal: () => void;
  modalIsOpen: boolean;
}

const NoPrograms: React.FC<NoProgramsProps> = ({
  toggleModal,
  modalIsOpen,
}) => {
  return (
    <div className={styles.container}>
      <div className={styles.imageBox}>
        <List />
      </div>
      <p className={styles.noProgramText}>You have no Programs yet</p>
      <button onClick={toggleModal} className={styles.addButton}>
        <Image
          src={AddIcon}
          alt="Add"
          width="24"
          height="24"
          style={{ marginRight: "4px", marginBottom: "2px" }}
        />
        <p>Add Program</p>
      </button>
      <ProgramModal isOpen={modalIsOpen} toggleModal={toggleModal} />
    </div>
  );
};

export default NoPrograms;
