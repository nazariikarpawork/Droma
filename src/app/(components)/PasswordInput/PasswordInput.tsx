"use client";
import React, { useState } from "react";
import styles from "./PasswordInput.module.scss";
import EyeIcon from '../../../../public/eye.svg'; // Підставте шлях до вашої іконки
import OpenedEyeIcon from '../../../../public/eye-slash.svg'; // Підставте шлях до вашої іконки
import Image from "next/image";

interface PasswordInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string
}

const PasswordInput: React.FC<PasswordInputProps> = ({placeholder, value, onChange }) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  return (
    <div className={styles.inputWrapper}>
      <input
        id="passwordInput"
        type={isPasswordVisible ? "text" : "password"}
        className={styles.inputPasswordField}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
      <button type='button' onClick={togglePasswordVisibility} className={styles.eyeButton}>
        {isPasswordVisible ? <Image src={EyeIcon} alt="Hide"/>: <Image src={OpenedEyeIcon} alt="Hide"/>}
      </button>
    </div>
  );
};

export default PasswordInput;
