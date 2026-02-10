"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../../redux/user/user.slice";
import { RootState } from "../../redux/store";
import styles from "./forgotPassword.module.scss";
import Link from "next/link";
import { NextPage } from "next";
import { AuthLogoBanner, PasswordInput } from "../(components)";
import Image from "next/image";
import Logo from '../../../public/images/logo/TFLogo.png'

const ForgotPassword: NextPage = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const userInfo = useSelector((state: RootState) => state.user.userInfo); // Селектор для отримання інформації про користувача

  const [email, setEmail] = useState<string>("");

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
        <p className={styles.title}>Forgot password</p>
        <p className={styles.suptitle}>Enter email address associated with your profile</p>
        <form className={styles.loginForm} onSubmit={handleSubmit}>
          <div className={styles.inputBox}>
            <label className={styles.inputTitle} htmlFor="email">
              Email:
            </label>
            <input
              id="email"
              placeholder="Enter your email address"
              className={styles.emailInput}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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

export default ForgotPassword;
