"use client";
import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import styles from "./TracksModal.module.scss";
import CloseIcon from "../../../../../public/images/close.svg";
import AddFolderIcon from "../../../../../public/images/folder-add.svg";
import Image from "next/image";
import { Form, Formik } from "formik";
import { Title } from "@/app/(components)";
import { customStyles } from "@/app/(styles)/customStyles";
import {
  createAudioTrack,
  fetchAllAudioTracks,
  fetchDistanceId,
  fetchIntensityId,
  fetchPaceId,
} from "@/redux/audio/audio.slice";
import { useDispatch } from "react-redux";

interface TrackModalProps {
  isOpen: boolean;
  toggleModal: () => void;
}

const TrackModal: React.FC<TrackModalProps> = ({ isOpen, toggleModal }) => {
  const [fileName, setFileName] = useState("");
  const [audioFile, setAudioFile] = useState(null);
  const [audioDuration, setAudioDuration] = useState(null);
  const [paceOptions, setPaceOptions] = useState([]);
  const [intensityOptions, setIntensityOptions] = useState([]);
  const [distanceOptions, setDistanceOptions] = useState([]);

  const dispatch = useDispatch();

  useEffect(() => {
    if (isOpen) {
      dispatch(fetchPaceId()).then((response) => {
        setPaceOptions(response.payload);
      });
      dispatch(fetchIntensityId()).then((response) => {
        setIntensityOptions(response.payload);
      });
      dispatch(fetchDistanceId()).then((response) => {
        setDistanceOptions(response.payload);
      });
    }
  }, [isOpen, dispatch]);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      setFileName(file.name);
      setAudioFile(file);
      handleAudioUpload(file); // Додаємо цю лінію для обробки файлу
    }
  };

  const handleAudioUpload = (file: Blob) => {
    const reader = new FileReader();
    reader.readAsArrayBuffer(file);

    reader.onload = async () => {
      const arrayBuffer = reader.result;
      const audioContext = new (window.AudioContext ||
        window.webkitAudioContext)();
      try {
        const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
        const duration = audioBuffer.duration;
        setAudioDuration(duration); // Встановлюємо тривалість аудіо
        // console.log("Тривалість аудіофайлу:", duration);
      } catch (error) {
        console.error("Помилка при обробці аудіофайлу:", error);
      }
    };

    reader.onerror = (error) => {
      console.error("Помилка при читанні аудіофайлу:", error);
    };
  };

  const handleSubmit = (values) => {
    if (audioDuration !== null) {
      const roundedDuration = Math.round(audioDuration);
  
      const audioData = {
        ...values,
        audioFile,
        duration: roundedDuration,
      };


      // Диспетчеризація створення аудіо-доріжки
      dispatch(createAudioTrack(audioData))
        .then(toggleModal())
        .then(() => {

          // Успішне додавання аудіо-доріжки
          // Тут можна викликати функцію оновлення
          dispatch(fetchAllAudioTracks());
        })
        .catch((error) => {
          dispatch(fetchAllAudioTracks());
          // Обробка помилок
          console.error("Помилка під час додавання аудіо-доріжки: ", error);
        });
    } else {
      dispatch(fetchAllAudioTracks());
      console.error("Тривалість аудіо не встановлена");
    }

     
  };
  

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={toggleModal}
      contentLabel="Track Modal"
      style={customStyles}
      ariaHideApp={false}
    >
      <div className={styles.modalBox}>
        <button onClick={toggleModal} className={styles.closeIcon}>
          <Image src={CloseIcon} alt="Close" width={24} height={24} />
        </button>
        <div className={styles.modalContent}>
          <div style={{ textAlign: "center" }}>
            <Title text="Add Audio Track" />
          </div>
          <Formik
            initialValues={{
              pace_id: "",
              intensity_id: "",
              distance_id: "",
            }}
            onSubmit={(values, { setSubmitting }) => {
              handleSubmit(values);
              setSubmitting(false);
            }}
          >
            {({ values, handleChange, isSubmitting }) => (
              <Form className={styles.formikBox}>
                <label htmlFor="audioUpload" className={styles.uploadField}>
                  <input
                    type="file"
                    id="audioUpload"
                    name="audioUpload"
                    style={{ display: "none" }}
                    onChange={handleFileSelect}
                  />
                  <div className={styles.uploadButton}>
                    <span className={styles.plusIcon}>
                      <Image src={AddFolderIcon} alt="Add Folder" />
                    </span>
                    {fileName ? (
                      <span
                        className={styles.fileName}
                      >{`${fileName.slice(0, 15)} uploaded`}
                      </span>
                    ) : (
                      <span className={styles.fileName}>Upload audio file</span>
                    )}
                  </div>
                </label>

                <label htmlFor="programPace" className={styles.inputTitle}>
                  Pace
                </label>
                <select
                  id="programPace"
                  name="pace_id"
                  value={values.pace_id}
                  onChange={handleChange}
                  className={styles.textField}
                >
                  <option value="" disabled hidden>
                    Select Pace
                  </option>
                  {paceOptions.map((option) => (
                    <option key={option._id} value={option._id}>
                      {option.title}
                    </option>
                  ))}
                </select>

                <label htmlFor="programIntensity" className={styles.inputTitle}>
                  Intensity
                </label>
                <select
                  id="programIntensity"
                  name="intensity_id"
                  value={values.intensity_id}
                  onChange={handleChange}
                  className={styles.textField}
                >
                  <option value="" disabled hidden>
                    Select Intensity
                  </option>
                  {intensityOptions.map((option) => (
                    <option key={option._id} value={option._id}>
                      {option.title}
                    </option>
                  ))}
                </select>

                <label htmlFor="programDistance" className={styles.inputTitle}>
                  Distance
                </label>
                <select
                  id="programDistance"
                  name="distance_id"
                  value={values.distance_id}
                  onChange={handleChange}
                  className={styles.textField}
                >
                  <option value="" disabled hidden>
                    Select Distance
                  </option>
                  {distanceOptions.map((option) => (
                    <option key={option._id} value={option._id}>
                      {option.title}
                    </option>
                  ))}
                </select>

                <button
                  type="submit"
                  className={styles.submitButton}
                  disabled={isSubmitting}
                >
                  Save
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </Modal>
  );
};

export default TrackModal;