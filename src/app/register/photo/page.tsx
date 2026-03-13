"use client";
import { useState, useRef, useEffect } from "react";
import styles from "./photo.module.scss";
import { AuthLogoBanner, Loader } from "../../(components)/";
import { Camera } from "../../(svg)/AllSvg";
import { uploadAvatar } from "@/redux/user/user.slice";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "@/redux/user/user.slice";
import { useRouter } from "next/navigation";
import { unwrapResult } from "@reduxjs/toolkit";
import ButtonWithLoader from "@/app/(components)/ButtonWithLoader/ButtonWithLoader";
import AuthHeader from "@/app/(components)/AuthHeader/AuthHeader";
import { RootState } from "@/redux/store";

const Photo = () => {
  const [avatar, setAvatar] = useState(null);
  const [error, setError] = useState("");
  const [email, setEmail] = useState(localStorage.getItem("userEmail") || "");
  const [password, setPassword] = useState(
    localStorage.getItem("userPassword") || ""
  );
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef(null);
  const dispatch = useDispatch();
  const router = useRouter();

  const userInfo = useSelector((state: RootState) => state.user);

  useEffect(() => {
    if (userInfo) {
      router.push("/");
    }
  }, [userInfo, router]);

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      setAvatar(file);
      setError(""); 
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!avatar) {
      setError("Please download your avatar");
      return;
    }
    setIsLoading(true);
    const formData = new FormData();
    formData.append("avatar", avatar);
    formData.append("email", email);

    try {
      await dispatch(uploadAvatar(formData));
      const loginResult = await dispatch(loginUser({ email, password }));
      const result = unwrapResult(loginResult);

      if (result) {
        localStorage.removeItem("userEmail");
        localStorage.removeItem("userPassword");
        setEmail("");
        setPassword("");

        router.push("/");
      } else {
        console.error("Login failed");
      }
    } catch (error) {
      console.error("Error loading photo:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const triggerFileInput = () => fileInputRef.current.click();

  return (
    <div className={styles.loginContainer}>
      <AuthLogoBanner />
      <div className={styles.login}>
        <AuthHeader
          titleText="Upload Photo"
          suptitleText="Upload photo for your avatar"
        />
        <form onSubmit={handleSubmit} className={styles.loginForm}>
          <div onClick={triggerFileInput} className={styles.imgInput}>
            {avatar ? (
              <img
                src={URL.createObjectURL(avatar)}
                alt="Avatar"
                className={styles.avatar}
              />
            ) : (
              <div className={styles.camera}>
                <Camera />
              </div>
            )}
          </div>
          <input
            ref={fileInputRef}
            id="fileInput"
            type="file"
            onChange={handleImageChange}
            className={styles.inputField}
            accept="image/*"
            style={{ display: "none" }}
          />
          <p className={`${styles.error} ${error ? styles.visible : ""}`}>
            {error || " "}
          </p>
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

export default Photo;
