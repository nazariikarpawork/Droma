import React from "react";
import styles from "./Title.module.scss";

type TitleProps = {
  text: string;
  number?: number;
  black?: boolean;
};

const Title: React.FC<TitleProps> = ({ text, number, black }) => {
  const titleClass = black ? styles.blackTitle : styles.title;

  return (
    <h2 className={titleClass}>
      {text} {number !== undefined && `(${number})`}
    </h2>
  );
};

export default Title;
