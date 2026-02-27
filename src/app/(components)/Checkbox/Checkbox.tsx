import React from 'react';
import styles from './Checkbox.module.scss'; 

interface CheckboxProps {
  id: string;
  checked: boolean;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ id, checked, onChange, className = '' }) => {
  return (
    <div className={`${styles.checkboxContainer} ${className}`}>
      <input
        id={id}
        type="checkbox"
        className={styles.realCheckbox}
        checked={checked}
        onChange={onChange}
      />
      <div className={styles.customCheckbox}></div>
    </div>
  );
};

export default Checkbox;
