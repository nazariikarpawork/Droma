import React from 'react';
import styles from './Checkbox.module.scss'; // You'll need to create this file for your styles

const Checkbox = ({ id, checked, onChange, className, style }) => {
  return (
    <div className={`${styles.checkboxContainer} ${className}`} style={style}>
      <input
        id={id}
        type="checkbox"
        className={styles.realCheckbox}
        checked={checked || false}
        onChange={onChange}
      />
      <div className={styles.customCheckbox}></div>
    </div>
  );
};

export default Checkbox;