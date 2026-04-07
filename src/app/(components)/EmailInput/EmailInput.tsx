import React, { useState } from 'react';
import styles from './EmailInput.module.scss';

interface EmailInputProps {
    initialValue: string;
    onEmailChange: (email: string) => void;
}

const EmailInput = ({ initialValue, onEmailChange }: EmailInputProps) => {
    const [email, setEmail] = useState(initialValue);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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