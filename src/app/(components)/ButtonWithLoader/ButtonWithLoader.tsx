'use client'
import React from 'react';
import styles from './ButtonWithLoader.module.scss';
import Loader from '../Loader/Loader'; // Make sure the path points directly to the Loader component file

type ButtonWithLoaderProps = {
  isLoading: boolean;
  children: React.ReactNode;
  zeroMargins?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const ButtonWithLoader: React.FC<ButtonWithLoaderProps> = ({ isLoading, children, zeroMargins, ...props }) => {
  const buttonStyle = zeroMargins ? { margin: '0' } : {};

  return (
    <button style={buttonStyle} className={styles.btn} {...props}>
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
