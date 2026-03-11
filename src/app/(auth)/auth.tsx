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
import { refreshToken } from "@/redux/program/program.slice";
import { jwtDecode } from "jwt-decode";
import { clearCoachData, fetchCoachData } from "@/redux/coach/coach.slice";
import { clearUser } from "@/redux/user/user.slice";
import { clearClients } from "@/redux/client/client.slice";
import { PageContentLoader } from "../(components)";

const Auth: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const userInfo = useSelector((state: RootState) => state.user.userInfo);
  const pathname = usePathname();
  const [isTokenValid, setIsTokenValid] = useState(false);


  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");

    // Cookie.remove('token');
    // Cookie.remove('refreshToken');

    // Очищення Redux стану
    dispatch(clearUser());
    dispatch(clearClients());
    dispatch(clearCoachData());

  };

  useEffect(() => {
    if (userInfo?.token) {
      const currentTime = Date.now() / 1000;
      try {
        const decodedToken = jwtDecode(userInfo.token);
        if (decodedToken.exp < currentTime) {
          dispatch(refreshToken()).then(() => {
            router.refresh();
            dispatch(fetchCoachData());
            setIsTokenValid(true);
          }).catch((error) => {
            console.error("ERROR: Token refresh failed", error);
            setIsTokenValid(false);
          });
        } else {
          setIsTokenValid(true);
        }
      } catch (error) {
        console.error("Error decoding token:", error);
        dispatch(refreshToken()).then(() => {
          router.refresh();
          dispatch(fetchCoachData());
          setIsTokenValid(true);
        }).catch((error) => {
          console.error("ERROR: Token refresh failed", error);
          handleLogout()
          setIsTokenValid(false);
        });
      }
    } else {
      setIsTokenValid(false);
    }
  }, [dispatch, userInfo?.token, router]);
  if (!userInfo) {
    switch (pathname) {
      case "/login":
        return <LoginPage />;
      case "/register":
        return <Register />;
      case "/forgot":
        return <ForgotPassword />;
      case "/forgot/code":
        return <Code />;
      case "/forgot/code/newPassword":
        return <NewPassword />;
      case "/register/photo":
        return <Photo />;
      default:
        return <LoginPage />;
    }
  }

  return (
    <>
      <div className={styles.sideBarContainer}>
        <SideBar />
      </div>
      <MainContent>
        <Header />
        {isTokenValid ? children : <PageContentLoader/>}
      </MainContent>
    </>
  );
};

export default dynamic(() => Promise.resolve(Auth), { ssr: false });