"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../../../redux/user/user.slice";
import { RootState } from "../../../redux/store";
import styles from "./code.module.scss";
import { NextPage } from "next";
import { AuthLogoBanner } from "../../(components)";
import Image from "next/image";
import Logo from "../../../../public/images/logo/TFLogo.png";
import Link from "next/link";

const Code: NextPage = () => {
  const [code, setCode] = useState(new Array(6).fill(""));

  const handleChange = (element, index) => {
    const newCode = [...code];
    newCode[index] = element.value;
    setCode(newCode);

    // Auto-focus next input on entry
    if (element.value && element.nextSibling) {
      element.nextSibling.focus();
    }
  };

  const handleKeyDown = (event, index) => {
    if (event.key === "Backspace" && !code[index]) {
      // Focus previous input if current is empty and backspace is pressed
      const prevSibling = event.target.previousSibling;
      if (prevSibling) {
        prevSibling.focus();
      }
    }
  };

  const handleKeyUp = (event, index) => {
    if (event.key === "Backspace" && code[index]) {
      // Clear the current input on backspace
      const newCode = [...code];
      newCode[index] = "";
      setCode(newCode);
    }
  };

  return (
    <div className={styles.loginContainer}>
      <AuthLogoBanner />
      <div className={styles.login}>
        <Image className={styles.logo} src={Logo} alt="Logo" />
        <p className={styles.title}>Verification code</p>
        <p className={styles.suptitle}>
          We’ve sent a code to your email address email@email.com
        </p>
        <form className={styles.loginForm}>
          <div className={styles.codeInputContainer}>
            {code.map((digit, index) => (
              <input
                className={styles.digitInput}
                type="text"
                key={index}
                maxLength="1"
                value={digit}
                onChange={(e) => handleChange(e.target, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                onKeyUp={(e) => handleKeyUp(e, index)}
                onFocus={(e) => e.target.select()}
              />
            ))}
          </div>
          <Link href="/forgot/code/newPassword">
            <button className={styles.loginBtn} type="submit">
              Continue
            </button>
          </Link>
        </form>
      </div>
    </div>
  );
};

export default Code;
