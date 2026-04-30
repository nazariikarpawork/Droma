import React from "react";
import styles from "./AuthLogoBanner.module.scss";
import DromaLogo from "../DromaLogo/DromaLogo";

const features = [
  { num: "01", title: "Programs", text: "Build week-by-week sprint and intensity plans." },
  { num: "02", title: "Audio coaching", text: "Record tracks and organise them into collections." },
  { num: "03", title: "Progress", text: "See every client's runs, weeks and results." },
];

/** Brand panel shown beside the signed-out forms on wider screens. */
const AuthLogoBanner: React.FC = () => {
  return (
    <aside className={styles.loginSideLogo}>
      <span className={styles.glowA} aria-hidden="true" />
      <span className={styles.glowB} aria-hidden="true" />
      <span className={styles.ghost} aria-hidden="true">
        DROMA
      </span>

      <div className={styles.top}>
        <DromaLogo />
        <span className={styles.tag}>Coach platform</span>
      </div>

      <div className={styles.hero}>
        <h1 className={styles.headline}>
          <span className={styles.line}>
            <span>Coach</span>
          </span>
          <span className={styles.line}>
            <span className={styles.accent}>every</span>
          </span>
          <span className={styles.line}>
            <span className={styles.outline}>stride.</span>
          </span>
        </h1>
        <p className={styles.desc}>
          Droma is where coaches design programs, record audio guidance and keep track of
          every client in one place.
        </p>
      </div>

      <ul className={styles.features}>
        {features.map((feature) => (
          <li key={feature.num} className={styles.feature}>
            <span className={styles.featureNum}>{feature.num}</span>
            <span className={styles.featureTitle}>{feature.title}</span>
            <span className={styles.featureText}>{feature.text}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default AuthLogoBanner;
