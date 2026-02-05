import React, { useState } from "react";
import Modal from "react-modal";
import styles from "./ProgramModal.module.scss";
import CloseIcon from "../../../../../public/images/close.svg";
import AddFolderIcon from "../../../../../public/images/folder-add.svg";
import Image from "next/image";
import { Field, Form, Formik } from "formik";
import { Title } from "@/app/(components)";

interface ProgramModalProps {
  isOpen: boolean;
  toggleModal: () => void;
}

const ProgramModal: React.FC<ProgramModalProps> = ({ isOpen, toggleModal }) => {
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
      bodyOpenClassName={styles.bodyOpen}
    >
      <div>
        <button onClick={toggleModal} className={styles.closeIcon}>
          <Image src={CloseIcon} alt="Close" width={24} height={24} />
        </button>
        <div className={styles.modalContent}>
          <div style={{ textAlign: "center" }}>
            <Title text="Create new program" />
          </div>
          <Formik
            initialValues={{
              imageUpload: null,
              programTitle: "",
              programGoal: "",
            }}
            onSubmit={(values, { setSubmitting }) => {
              // Обробка відправки форми
              console.log(values);
              setSubmitting(false);
            }}
          >
            {({ setFieldValue, isSubmitting }) => (
              <Form className={styles.formikBox}>
                <label htmlFor="imageUpload" className={styles.uploadField}>
                  <input
                    type="file"
                    id="imageUpload"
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
                      <span className={styles.fileName}>
                        Upload Cover Photo
                      </span>
                    )}
                  </div>
                </label>

                <label htmlFor="programTitle" className={styles.inputTitle}>
                  Program Title
                </label>
                <Field
                  id="programTitle"
                  name="programTitle"
                  placeholder="Program Title"
                  className={styles.textField}
                />

                <label htmlFor="programGoal" className={styles.inputTitle}>
                  Goal
                </label>
                <Field
                  id="programGoal"
                  name="programGoal"
                  placeholder="Program Goal"
                  className={styles.textField}
                />

                <button
                  type="submit"
                  className={styles.submitButton}
                  disabled={isSubmitting}
                >
                  Continue
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </Modal>
  );
};

export default ProgramModal;
