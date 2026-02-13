"use client";
import React, { useEffect, useState } from "react";
import styles from "../(styles)/container.module.scss";
import { Header, SideBar } from "@/app/(layout)";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import LoginPage from "@/app/login/page";
import { usePathname, useRouter } from "next/navigation";
import Register from "../register/page";
import ForgotPassword from "../forgot/page";
import Code from "../forgot/code/page";
import NewPassword from "../forgot/code/newPassword/page";
import Photo from "../register/photo/page";
import MainContent from "./MainContent";
import dynamic from "next/dynamic";
import { clearUser } from "@/redux/user/user.slice";

const Auth: React.FC<{ children: any }> = ({ children }) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const userInfo = useSelector((state: RootState) => state.user.userInfo);
  const pathname = usePathname();

  useEffect(() => {
    const checkAuthState = async () => {
      const token = localStorage.getItem("token");
      console.log("see token for autn", token);
      if (!token) {
        dispatch(clearUser());
      } else {
      }
    };

    checkAuthState();
  }, [dispatch, pathname, router]);

  if (!userInfo) {
    if (pathname === "/login") {
      return <LoginPage />;
    } else if (pathname === "/register") {
      return <Register />;
    } else if (pathname === "/forgot") {
      return <ForgotPassword />;
    } else if (pathname === "/forgot/code") {
      return <Code />;
    } else if (pathname === "/forgot/code/newPassword") {
      return <NewPassword />;
    } else if (pathname === "/register/photo") {
      return <Photo />;
    } else {
      return <LoginPage />;
    }
  }

  return (
    <>
      <div className={styles.sideBarContainer}>
        <SideBar />
      </div>
      <div className={styles.mainContainer}>
        <Header />
        <MainContent>{children}</MainContent>
      </div>
    </>
  );
};

export default dynamic(() => Promise.resolve(Auth), { ssr: false });