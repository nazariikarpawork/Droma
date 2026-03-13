"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import styles from "./code.module.scss";
import { NextPage } from "next";
import { AuthLogoBanner } from "../../(components)";
import { verifyCode } from "@/redux/forgot/forgot.slice";
import ButtonWithLoader from "@/app/(components)/ButtonWithLoader/ButtonWithLoader";
import AuthHeader from "@/app/(components)/AuthHeader/AuthHeader";

const Code: NextPage = () => {
  const [code, setCode] = useState(new Array(6).fill(""));
  const dispatch = useDispatch();
  const router = useRouter();
  const isCodeVerified = useSelector(
    (state: RootState) => state.password.isCodeVerified
  );
  const [isLoading, setIsLoading] = useState(false);

  const userInfo = useSelector((state: RootState) => state.user);

  useEffect(() => {
    if (userInfo) {
      router.push("/");
    }
  }, [userInfo, router]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const fullCode = code.join("");
    setIsLoading(true);
    const response = await dispatch(verifyCode({ code: fullCode }));
    setIsLoading(false);

    if (
      response.payload &&
      response.payload.message ===
        "Verification code was successfully confirmed"
    ) {
      router.push("/forgot/code/newPassword");
    } else {
      console.error("Verification code is incorrect or failed to verify");
    }
  };

  const handleChange = (element, index) => {
    const newCode = [...code];
    newCode[index] = element.value;
    setCode(newCode);

    if (element.value && element.nextSibling) {
      element.nextSibling.focus();
    }
  };

  const handleKeyDown = (event, index) => {
    if (event.key === "Backspace" && !code[index]) {
      const prevSibling = event.target.previousSibling;
      if (prevSibling) {
        prevSibling.focus();
      }
    }
  };

  const handleKeyUp = (event, index) => {
    if (event.key === "Backspace" && code[index]) {
      const newCode = [...code];
      newCode[index] = "";
      setCode(newCode);
    }
  };

  return (
    <div className={styles.loginContainer}>
      <AuthLogoBanner />
      <div className={styles.login}>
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
          <ButtonWithLoader
            isLoading={isLoading}
            type="submit"
            disabled={isLoading}
          >
            Continue
          </ButtonWithLoader>
        </form>
      </div>
    </div>
  );
};

export default Code;
function dispatch(arg0: any) {
  throw new Error("Function not implemented.");
}
