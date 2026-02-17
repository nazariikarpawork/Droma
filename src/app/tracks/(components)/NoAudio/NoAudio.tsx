import styles from "./NoAudio.module.scss";
import Image from "next/image";
import AddIcon from "../../../../../public/images/Plus.svg";
import { useState } from "react";
import TrackModal from "../TracksModal/TracksModal";
import { Audio } from "@/app/(svg)/AllSvg";

interface NoAudioProps{
  text: string,
  showAddBtn: boolean, 
}

const NoAudio: React.FC<NoAudioProps> = ({ text, showAddBtn }) => {
  const [modalIsOpen, setModalIsOpen] = useState<boolean>(false);
  const toggleModal = () => {
    setModalIsOpen(!modalIsOpen);
  };

  const addButton = showAddBtn ? (
    <button onClick={toggleModal} className={styles.addButton}>
      <div style={{ display: "flex", alignItems: "center" }}>
        <Image
          src={AddIcon}
          alt="Add"
          width="24"
          height="24"
          style={{ marginRight: "8px" }}
        />
        <p>Add Audio</p>
      </div>
    </button>
  ) : null;

  return (
    <div className={styles.container}>
      <div className={styles.imageBox}>
        <Audio/>
      </div>

      <p className={styles.noAudioText}>{text}</p>
      {addButton}
      <TrackModal isOpen={modalIsOpen} toggleModal={toggleModal} />
    </div>
  );
};

export default NoAudio;
