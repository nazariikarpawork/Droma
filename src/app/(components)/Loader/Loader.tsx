import React from 'react';
import styles from './Loader.module.scss';
import { ThreeDots } from 'react-loader-spinner';

const Loader = () => {
  return <ThreeDots
  visible={true}
  height="30"
  width="30"
  color="#fff"
  radius="9"
  ariaLabel="three-dots-loading"
  wrapperStyle={{}}
  wrapperClass=""
/>
;
};

export default Loader;
