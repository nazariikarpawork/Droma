"use client";
import { NextPage } from "next";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import styles from "./register.module.scss";
import { AuthLogoBanner, PasswordInput } from "../(components)";
import Image from "next/image";
import Logo from "../../../public/images/logo/TFLogo.png";
import { useDispatch } from "react-redux";
import { loginUser, registerUser } from "@/redux/user/user.slice";
import { unwrapResult } from "@reduxjs/toolkit";

const Register: NextPage = () => {
  const dispatch = useDispatch();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const router = useRouter();

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (fullName && email && password && confirmPassword) {
      try {
        const response = await dispatch(
          registerUser({ email, password, fullname: fullName })
        );
        const result = unwrapResult(response);
        if (result) {
          // Login after registration
          // dispatch(loginUser({ email, password }));
          localStorage.setItem("userEmail", email);
          localStorage.setItem("userPassword", password);
          router.push("/register/photo");
        }
      } catch (error) {}
    }
  };

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className={styles.loginContainer}>
      <AuthLogoBanner />
      <div className={styles.login}>
        <Image className={styles.logo} src={Logo} alt="Logo" />
        <p className={styles.title}>Create Account</p>
        <p className={styles.suptitle}>
          Here you can create training programs, record audio for trainings and
          track the progress of your clients
        </p>

        <form onSubmit={handleSubmit} className={styles.loginForm}>
          <div className={styles.inputBox}>
            <label className={styles.inputTitle} htmlFor="fullName">
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              placeholder="Enter your full name"
              className={styles.inputField}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>
          <div className={styles.inputBox}>
            <label className={styles.inputTitle} htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email address"
              className={styles.inputField}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className={styles.inputBox}>
            <label className={styles.inputTitle} htmlFor="password">
              Create password
            </label>
            <PasswordInput
              placeholder="Enter password"
              value={password}
              onChange={setPassword}
            />
          </div>
          <div className={styles.inputBox}>
            <label className={styles.inputTitle} htmlFor="confirmPassword">
              Repeat password
            </label>
            <PasswordInput
              placeholder="Repeat your password"
              value={confirmPassword}
              onChange={setConfirmPassword}
            />
          </div>
          <button className={styles.loginBtn} type="submit">
            Continue
          </button>
        </form>
        <p className={styles.registerText}>
          Already have an account?
          <Link className={styles.registedLink} href="/login">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
