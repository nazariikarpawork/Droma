"use client";
import React, { useState } from "react";
import styles from "./PasswordInput.module.scss";
import EyeIcon from "../../../../public/eye.svg";
import OpenedEyeIcon from "../../../../public/eye-slash.svg";
import Image from "next/image";

interface PasswordInputProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  error?: string;
}

const PasswordInput: React.FC<PasswordInputProps> = ({
  id,
  placeholder,
  value,
  onChange,
  error,
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };
  const inputClassName = error
    ? styles.inputPasswordFieldError
    : styles.inputPasswordField;

  return (
    <div className={styles.inputWrapper}>
      <input
        id={id}
        type={isPasswordVisible ? "text" : "password"}
        className={inputClassName}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
      <button
        type="button"
        onClick={togglePasswordVisibility}
        className={styles.eyeButton}
      >
        {isPasswordVisible ? (
          <Image src={OpenedEyeIcon} alt="Показати" />
        ) : (
          <Image src={EyeIcon} alt="Приховати" />
        )}
      </button>
    </div>
  );
};

export default PasswordInput;
