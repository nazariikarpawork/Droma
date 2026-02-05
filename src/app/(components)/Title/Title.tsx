import React from 'react';
import styles from './Title.module.scss'
type TitleProps = {
  text: string; 
  number?: number; 
};

const Title: React.FC<TitleProps> = ({ text, number }) => {
  return (
    <h2 className={styles.title}>
      {text} {number !== undefined && `(${number})`}
    </h2>
  );
};

export default Title;
