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
import { verifyCode } from "@/redux/forgot/forgot.slice";
import { ThreeDots } from "react-loader-spinner";
import ButtonWithLoader from "@/app/(components)/ButtonWithLoader/ButtonWithLoader";
import AuthHeader from "@/app/(components)/AuthHeader/AuthHeader";

const Code: NextPage = () => {
  const [code, setCode] = useState(new Array(6).fill(""));
  const dispatch = useDispatch();
  const router = useRouter();
  const isCodeVerified = useSelector(
    (state: RootState) => state.password.isCodeVerified
  );
  const [isLoading, setIsLoading] = useState(false); // Оголошення стану isLoading

  const handleSubmit = async (event) => {
    event.preventDefault();
    const fullCode = code.join("");
    setIsLoading(true);
    const response = await dispatch(verifyCode({ code: fullCode }));
    setIsLoading(false);
    // console.log(response.payload, response.payload.message);

    // Перевіряємо, чи відповідь від сервера містить певне успішне повідомлення
    if (
      response.payload &&
      response.payload.message ===
        "Verification code was successfully confirmed"
    ) {
      router.push("/forgot/code/newPassword");
    } else {
      // Обробка ситуації, коли код не вірний
      console.error("Verification code is incorrect or failed to verify");
      // Тут можна додати логіку для повідомлення користувача про помилку
    }
  };

  // const emailFromStorage = localStorage.getItem(userEmi);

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
  // const suptitleText = `We’ve sent a code to your email address ${emailFromStorage}`;

  return (
    <div className={styles.loginContainer}>
      <AuthLogoBanner />
      <div className={styles.login}>
        {/* <Image className={styles.logo} src={Logo} alt="Logo" />
        <p className={styles.title}>Verification code</p>
        <p className={styles.suptitle}>
          We’ve sent a code to your email address email@email.com
        </p> */}
        <AuthHeader
          titleText="Verification code"
          suptitleText="We’ve sent a code to your email address"
        />
        <form className={styles.loginForm} onSubmit={handleSubmit}>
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
          {/* <Link href="/forgot/code/newPassword"> */}
          {/* <button className={styles.loginBtn} type="submit">
            <div className={styles.loaderWrapper}>
            {isLoading ? (
          
                <ThreeDots
                  visible={true}
                  height="30"
                  width="30"
                  color="#fff"
                  radius="9"
                  ariaLabel="three-dots-loading"
                  wrapperStyle={{}}
                  wrapperClass=""
                />
          
            ) : (
              "Continue"
            )}
                </div>
            </button> */}
          <ButtonWithLoader
            isLoading={isLoading}
            type="submit"
            disabled={isLoading}
          >
            Continue
          </ButtonWithLoader>
          {/* </Link> */}
        </form>
      </div>
    </div>
  );
};

export default Code;
function dispatch(arg0: any) {
  throw new Error("Function not implemented.");
}
