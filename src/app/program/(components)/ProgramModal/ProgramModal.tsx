"use client";
import React, { useState } from "react";
import Modal from "react-modal";
import styles from "./ProgramModal.module.scss";
import CloseIcon from "../../../../../public/images/close.svg";
import AddFolderIcon from "../../../../../public/images/folder-add.svg";
import Image from "next/image";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Title } from "@/app/(components)";
import { customStyles } from "@/app/(styles)/customStyles";
import { useDispatch } from "react-redux";
import { createProgram } from "@/redux/program/program.slice";
import { useRouter } from "next/navigation";
import { combineReducers } from "@reduxjs/toolkit";

interface ProgramModalProps {
  isOpen: boolean;
  toggleModal: () => void;
}
const validationSchema = Yup.object({
  programTitle: Yup.string().required("Enter Program title"),
  programGoal: Yup.string().required("Enter program goal"),
  description: Yup.string().required("Enter program description"),
  file: Yup.string().required("Upload Cover photo of a program"),
});

const ProgramModal: React.FC<ProgramModalProps> = ({ isOpen, toggleModal }) => {
  const dispatch = useDispatch();
  const [file, setFile] = useState<File | null>(null);
  const router = useRouter(); // Використання useRouter
  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const selectedFile = event.target.files[0];
      setFile(selectedFile);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={toggleModal}
      contentLabel="Track Modal"
      style={customStyles}
      bodyOpenClassName={styles.bodyOpen}
      ariaHideApp={false}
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
              programTitle: "",
              programGoal: "",
              file: null,
              description: "",
            }}
            validationSchema={validationSchema}
            onSubmit={async (values, { setSubmitting, resetForm }) => {
              const formData = new FormData();
              if (file) {
                formData.append("image", file);
              }
              formData.append("title", values.programTitle);
              formData.append("goal", values.programGoal);
              formData.append("description", values.description);
            
              try {
                // Чекаємо на завершення запиту на створення програми
                const result = await dispatch(createProgram(formData)).unwrap();
                console.log(result, 'result')
                // Якщо створення програми було успішним, виконуємо запит на отримання списку програм
                // router.push(`/`);
                // Перенаправляємо користувача на сторінку вибраної програми за ID
                // Замініть "65d85fe246f2a8f9a769e190" на `result._id`, якщо відповідь містить ID створеної програми
                router.push(`/program/${result.program._id}?test=true`);
                // router.push({
                //   pathname: `/program/${result.program._id}`,
                //   query: {edit: true },
                // })
                console.log('good')
              } catch (error) {
                console.error("Failed to create program", error);
                // Тут може бути обробка помилок
                // router.push(`/`);|
                console.log('fail')
                // Після успішного створення програми
                // router.push(`/program/${result.program._id}?edit=true`);

              }
            
              setSubmitting(false);
              resetForm();
              setFile(null);
              toggleModal();
            }}
          >
            {({ isSubmitting, setFieldValue }) => (
              <Form className={styles.formikBox}>
                <label htmlFor="imageUpload" className={styles.uploadField}>
                  <input
                    type="file"
                    id="imageUpload"
                    style={{ display: "none" }}
                    accept="image/jpeg, image/png"
                    onChange={(event) => {
                      handleFileSelect(event);
                      setFieldValue("file", event.currentTarget.files[0]);
                    }}
                  />
                  <div className={styles.uploadButton}>
                    <span className={styles.plusIcon}>
                      <Image src={AddFolderIcon} alt="Add Photo" />
                    </span>
                    {file ? (
                      <span
                        className={styles.fileName}
                      >{`${file.name.slice(0, 15)} uploaded`}</span>
                    ) : (
                      <span className={styles.fileName}>
                        Upload Cover Photo
                      </span>
                    )}
                  </div>
                </label>
                <ErrorMessage
                  name="file"
                  component="div"
                  className={styles.error}
                />
                <label htmlFor="programTitle" className={styles.inputTitle}>
                  Program Title
                </label>

                <Field
                  id="programTitle"
                  name="programTitle"
                  placeholder="Program Title"
                  className={styles.textField}
                />
                <ErrorMessage
                  name="programTitle"
                  component="div"
                  className={styles.error}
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
                <ErrorMessage
                  name="programGoal"
                  component="div"
                  className={styles.error}
                />
                <label
                  htmlFor="programDescription"
                  className={styles.inputTitle}
                >
                  Program description
                </label>
                <Field
                  id="programDescription"
                  name="description"
                  placeholder="Enter a description"
                  className={styles.textField}
                />
                <ErrorMessage
                  name="description"
                  component="div"
                  className={styles.error}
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