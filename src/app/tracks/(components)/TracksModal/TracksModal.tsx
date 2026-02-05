import React, { useState } from "react";
import Modal from "react-modal";
import styles from "./TracksModal.module.scss";
import CloseIcon from "../../../../../public/images/close.svg";
import AddFolderIcon from "../../../../../public/images/folder-add.svg";
import Image from "next/image";
import { Field, Form, Formik } from "formik";
import { Title } from "@/app/(components)";

interface TrackModalProps {
  isOpen: boolean;
  toggleModal: () => void;
}

const TrackModal: React.FC<TrackModalProps> = ({ isOpen, toggleModal }) => {
  const customStyles = {
    content: {
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      marginRight: "-50%",
      transform: "translate(-50%, -50%)",
      borderRadius: "24px",
    },
  };

  const [fileName, setFileName] = useState("");

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      setFileName(file.name);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={toggleModal}
      contentLabel="Track Modal"
      style={customStyles}
    >
      <div>
        <button onClick={toggleModal} className={styles.closeIcon}>
          <Image src={CloseIcon} alt="Close" width={24} height={24} />
        </button>
        <div className={styles.modalContent}>
          <div style={{textAlign: 'center'}}>
          <Title text="Add Audio Track" />
          </div>
         

          <Formik
            initialValues={{
              audionUpload: null,
              programTitle: "",
              programGoal: "",
            }}
            onSubmit={(values, { setSubmitting }) => {
              console.log(values);
              setSubmitting(false);
            }}
          >
            {({ setFieldValue, isSubmitting }) => (
              <Form className={styles.formikBox}>
                <label htmlFor="audioUpload" className={styles.uploadField}>
                  <input
                    type="file"
                    id="audioUpload"
                    style={{ display: "none" }}
                    onChange={handleFileSelect}
                  />
                  <div className={styles.uploadButton}>
                    <span className={styles.plusIcon}>
                      <Image src={AddFolderIcon} alt="Add Photo" />
                    </span>
                    {fileName ? (
                      <span
                        className={styles.fileName}
                      >{`${fileName} uploaded`}</span>
                    ) : (
                      <span className={styles.fileName}>Upload audio file</span>
                    )}
                  </div>
                </label>

                <label htmlFor="programTitle" className={styles.inputTitle}>
                  Pace
                </label>
                <select
                  id="programGoal"
                  name="programGoal"
                  className={styles.textField}
                  onfocus="this.size=4;"
                  onblur="this.size=1;"
                  onchange="this.size=1; this.blur();"
                >
                  <option value="" disabled selected hidden>
                    Select Pace
                  </option>
                  <option value="">At goal pace</option>
                  <option value="">Below goal pace</option>
                  <option value="">Above goal pace</option>
                </select>

                <label htmlFor="programGoal" className={styles.inputTitle}>
                  Intensity
                </label>
                <select
                  id="programGoal"
                  name="programGoal"
                  className={styles.textField}
                  onfocus="this.size=4;"
                  onblur="this.size=1;"
                  onchange="this.size=1; this.blur();"
                >
                  <option value="" disabled selected hidden>
                    Select Intensity
                  </option>
                  <option value="desired">At desired intensity</option>
                  <option value="below">Below goal intensity</option>
                  <option value="above">Above goal intensity</option>
                </select>

                <label htmlFor="programGoal" className={styles.inputTitle}>
                  Distance
                </label>
                <select
                  id="programGoal"
                  name="programGoal"
                  className={styles.textField}
                  onfocus="this.size=4;"
                  onblur="this.size=1;"
                  onchange="this.size=1; this.blur();"
                >
                  <option value="" disabled selected hidden>
                    {" "}
                    Select Distance
                  </option>
                  <option value="">Warm-up (first 5 min)</option>
                  <option value="">Middle</option>
                  <option value="">Coal-down (last 10 min)</option>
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
