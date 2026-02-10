"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../../../../redux/user/user.slice";
import { RootState } from "../../../../redux/store";
import styles from "./newPassword.module.scss";
import Link from "next/link";
import { NextPage } from "next";
import { AuthLogoBanner, PasswordInput } from "../../../(components)";
import Image from "next/image";
import Logo from '../../../../../public/images/logo/TFLogo.png'

const NewPassword: NextPage = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const userInfo = useSelector((state: RootState) => state.user.userInfo); // Селектор для отримання інформації про користувача
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");


  useEffect(() => {
    if (userInfo) {
      router.push("/");
    }
  }, [userInfo, router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(loginUser({ email, password }));
  };

  return (
    <div className={styles.loginContainer}>
      <AuthLogoBanner/>
      <div className={styles.login}>
        <Image className={styles.logo} src={Logo} alt="Logo" />
        <p className={styles.title}>New password</p>
        <p className={styles.suptitle}>Please enter something you will remember</p>
        <form className={styles.loginForm} onSubmit={handleSubmit}>
          <div className={styles.inputBox}>
            
          <label className={styles.inputTitle} htmlFor="password">
              Create password
            </label>
            <PasswordInput
              placeholder="Enter new password"
              value={password}
              onChange={setPassword}
            />
          </div>
          <div className={styles.inputBox} style={{marginTop:'32px'}}>
          <label className={styles.inputTitle} htmlFor="confirmPassword">
              Repeat password
            </label>
            <PasswordInput
              placeholder="Repeat your password"
              value={confirmPassword}
              onChange={setConfirmPassword}
            />
            </div>
            <Link href="./forgot/code">
          <button  className={styles.loginBtn} type="submit">
            Continue
          </button>
          </Link>
        </form>
      </div>
    </div>
  );
};

export default NewPassword;
