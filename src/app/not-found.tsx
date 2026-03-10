"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./(styles)/not-found.module.scss";

const NotFound = () => {
  const [seconds, setSeconds] = useState(5);
  const router = useRouter();

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prevSeconds) => prevSeconds - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (seconds === 0) {
      if (window.history.length > 1) {
        router.back();
      } else {
        router.push("/");
      }
    }
  }, [seconds, router]);

  return (
    <div className={styles.NotFoundBox}>
      <h3>404</h3>
      <p>Page not found</p>
      <p>Redirecting in {seconds} seconds...</p>
    </div>
  );
};

export default NotFound;
