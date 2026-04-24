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
      <span className={styles.ghost} aria-hidden="true">404</span>
      <span className={styles.tag}>Error 404</span>
      <h3 className={styles.title}>Page not found</h3>
      <p className={styles.text}>Redirecting in {seconds} seconds...</p>
    </div>
  );
};

export default NotFound;
