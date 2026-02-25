'use client'
import React from 'react';
import styles from './AuthButtonWithLoader.module.scss';
import Loader from '../Loader/Loader'; // Make sure the path points directly to the Loader component file


type ButtonWithLoaderProps = {
  isLoading: boolean;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const ButtonWithLoader: React.FC<ButtonWithLoaderProps> = ({ isLoading, children, ...props }) => {
  return (
    <button className={styles.btn} {...props}>
      {isLoading ? (
        <div className={styles.loaderWrapper}>
          <Loader />
        </div>
      ) : (
        children
      )}
    </button>
  );
};

export default ButtonWithLoader;
