"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { RootState } from "../../../redux/store";
import styles from "./code.module.scss";
import { NextPage } from "next";
import { AuthLogoBanner } from "../../(components)";
import { verifyCode } from "@/redux/forgot/forgot.slice";
import ButtonWithLoader from "@/app/(components)/ButtonWithLoader/ButtonWithLoader";
import AuthHeader from "@/app/(components)/AuthHeader/AuthHeader";

const Code: NextPage = () => {
  const [code, setCode] = useState<string[]>(new Array(6).fill(""));
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  // `state.user` is the whole slice and always truthy, which bounced everyone
  // off this page before they could enter the code.
  const userInfo = useAppSelector((state: RootState) => state.user.userInfo);

  useEffect(() => {
    if (userInfo) {
      router.push("/");
    }
  }, [userInfo, router]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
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

  const handleChange = (element: HTMLInputElement, index: number) => {
    const newCode = [...code];
    newCode[index] = element.value;
    setCode(newCode);

    const next = element.nextSibling;
    if (element.value && next instanceof HTMLElement) {
      next.focus();
    }
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (event.key === "Backspace" && !code[index]) {
      const prevSibling = event.currentTarget.previousSibling;
      if (prevSibling instanceof HTMLElement) {
        prevSibling.focus();
      }
    }
  };

  const handleKeyUp = (
    event: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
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
          kicker="Recovery 02 / 03"
          suptitleText="We’ve sent a code to your email address"
        />
        <form className={styles.loginForm} onSubmit={handleSubmit}>
          <div className={styles.codeInputContainer}>
            {code.map((digit, index) => (
              <input
                className={styles.digitInput}
                type="text"
                key={index}
                maxLength={1}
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
