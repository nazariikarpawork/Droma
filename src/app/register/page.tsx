"use client";
import { NextPage } from "next";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./register.module.scss";
import { AuthLogoBanner, PasswordInput } from "../(components)";
import Image from "next/image";
import Logo from "../../../public/images/logo/TFLogo.png";
import { useDispatch } from "react-redux";
import { loginUser, registerUser } from "@/redux/user/user.slice";
import { unwrapResult } from "@reduxjs/toolkit";

const Register: NextPage = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errors, setErrors] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const validateFields = () => {
    let newErrors = {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    };

    if (!fullName) newErrors.fullName = "Please enter your full name";

    if (!email) {
      newErrors.email = "Please enter your email";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Invalid email format";
    }

    if (!password) {
      newErrors.password = "Please create a password";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    } else if (!/[A-Z]/.test(password)) {
      newErrors.password =
        "Password must contain at least one uppercase letter";
    } else if (!/\d/.test(password)) {
      newErrors.password = "Password must contain at least one digit";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return newErrors;
  };

  useEffect(() => {
    setErrors(validateFields());
  }, [fullName, email, password, confirmPassword]);
  const handleSubmit = async (event: { preventDefault: () => void; }) => {
    event.preventDefault();

    // Виклик функції перевірки полів
    const formErrors = validateFields();

    // Перевірка чи немає помилок перед відправкою форми
    if (Object.values(formErrors).every((msg) => msg === "")) {
      try {
        const response = await dispatch(
          registerUser({ email, password, fullname: fullName })
        );
        const result = unwrapResult(response);
        if (result) {
          localStorage.setItem("userEmail", email);
          localStorage.setItem("userPassword", password);
          router.push("/register/photo");
        }
      } catch (error) {}
    }
  };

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
              className={`${styles.inputField} ${
                errors.fullName ? styles.inputError : ""
              }`}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
            {errors.fullName && (
              <p className={styles.errorMessage}>{errors.fullName}</p>
            )}
          </div>
          <div className={styles.inputBox}>
            <label className={styles.inputTitle} htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email address"
              className={`${styles.inputField} ${
                errors.email ? styles.inputError : ""
              }`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errors.email && (
              <p className={styles.errorMessage}>{errors.email}</p>
            )}
          </div>
          <div className={styles.inputBox}>
            <label className={styles.inputTitle} htmlFor="createPassword">
              Create password
            </label>
            <PasswordInput
            id="createPassword"
              placeholder="Enter password"
              value={password}
              onChange={setPassword}
              error={errors.password}
            />
            {errors.password && (
              <p className={styles.errorMessage}>{errors.password}</p>
            )}
          </div>
          <div className={styles.inputBox}>
            <label className={styles.inputTitle} htmlFor="confirmPassword" >
              Repeat password
            </label>
            <PasswordInput
            id="confirmPassword"
              placeholder="Repeat your password"
              value={confirmPassword}
              onChange={setConfirmPassword}
              error={errors.confirmPassword}
            />
            {errors.confirmPassword && (
              <p className={styles.errorMessage}>{errors.confirmPassword}</p>
            )}
            {/* {errors.confirmPassword && <p className={styles.errorMessage}>{errors.confirmPassword}</p>} */}
          </div>
          <button className={styles.loginBtn} type="submit">
            Continue
          </button>
        </form>
        <p className={styles.registerText}>
          Already have an account?
          <Link href="/login" className={styles.registedLink}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
