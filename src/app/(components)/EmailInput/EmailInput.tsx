import React, { useState } from 'react';
import styles from './EmailInput.module.scss';

const EmailInput = ({ initialValue, onEmailChange }) => {
    const [email, setEmail] = useState(initialValue);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        setEmail(e.target.value);
        onEmailChange(e.target.value);
    };

    const inputStyle = isSubmitted && !email ? `${styles.emailInput} ${styles.inputError}` : styles.emailInput;

    return (
        <div className={styles.inputBox}>
            <label className={styles.inputTitle} htmlFor="email">Email</label>
            <input
                id="email"
                type="email"
                placeholder="Enter your email address"
                className={inputStyle}
                value={email}
                onChange={handleChange}
                onBlur={() => setIsSubmitted(true)}
            />
        </div>
    );
};

export default EmailInput;