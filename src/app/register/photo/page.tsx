"use client";
import { useState, useRef, useEffect } from "react";
import styles from "./photo.module.scss";
import { AuthLogoBanner, Loader } from "../../(components)/";
import Image from "next/image";
import Logo from "../../../../public/images/logo/TFLogo.png";
import { Camera } from "../../(svg)/AllSvg";
import { uploadAvatar } from "@/redux/user/user.slice";
import { useDispatch } from "react-redux";
import { loginUser } from "@/redux/user/user.slice";
import { useRouter } from "next/navigation";
import { unwrapResult } from "@reduxjs/toolkit";

const Photo = () => {
  const [avatar, setAvatar] = useState(null);
  const [email, setEmail] = useState(localStorage.getItem("userEmail") || "");
  const [password, setPassword] = useState(
    localStorage.getItem("userPassword") || ""
  );
  const [isLoading, setIsLoading] = useState(false); // Додайте стан isLoading
  const fileInputRef = useRef(null);
  const dispatch = useDispatch();
  const router = useRouter();

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      setAvatar(file);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (avatar) {
      setIsLoading(true); // Встановіть isLoading в true перед відправкою запиту
      const formData = new FormData();
      formData.append("avatar", avatar);
      formData.append("email", email);

      try {
        await dispatch(uploadAvatar(formData));
        const loginResult = await dispatch(loginUser({ email, password }));
        const result = unwrapResult(loginResult);

        if (result) {
          router.push("/");
        } else {
          console.error("Login failed");
        }
      } catch (error) {
        console.error("Error loading photo:", error);
      } finally {
        setIsLoading(false); // Після завершення запиту встановіть isLoading в false
      }
    }
  };

  useEffect(() => {
    return () => {
      if (avatar) {
        // URL.revokeObjectURL(avatar);
      }
    };
  }, [avatar]);

  const triggerFileInput = () => fileInputRef.current.click();
  
  return (
    <div className={styles.loginContainer}>
      <AuthLogoBanner />
      <div className={styles.login}>
        <Image src={Logo} alt="Logo" className={styles.logo} />
        <p className={styles.title}>Upload Photo</p>
        <p className={styles.suptitle}>Upload photo for your avatar</p>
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
          <button type="submit" className={styles.loginBtn} disabled={isLoading}>
          <div className={styles.loaderWrapper}>
            {isLoading ? (
       
               <Loader/>
            
            ) : (
              "Continue"
            )}
              </div>
          </button>
        </form>
      </div>
    </div>
  );
};

export default Photo;
