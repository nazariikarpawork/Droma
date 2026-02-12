import styles from "./NoAudio.module.scss";
import Image from "next/image";
import AddIcon from "../../../../../public/images/Plus.svg";
import { useState } from "react";
import TrackModal from "../TracksModal/TracksModal";
import { Audio } from "@/app/(svg)/AllSvg";

const NoAudio: React.FC = () => {
  const [modalIsOpen, setModalIsOpen] = useState<boolean>(false);
  const toggleModal = () => {
    setModalIsOpen(!modalIsOpen);
  };
  return (
    <div className={styles.container}>
      <Audio />
      <p className={styles.noProgramText}>You have no Audio tracks yet</p>
      <button onClick={toggleModal} className={styles.addButton}>
        <Image
          src={AddIcon}
          alt="Add"
          width="24"
          height="24"
          style={{ marginRight: "8px", marginBottom: "1px" }}
        />
        <p>Add Audio</p>
      </button>

      <TrackModal isOpen={modalIsOpen} toggleModal={toggleModal} />
    </div>
  );
};

export default NoAudio;
