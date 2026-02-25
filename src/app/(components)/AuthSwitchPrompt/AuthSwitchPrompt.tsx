import React from 'react';
import Link from 'next/link'; 
import styles from './AuthSwitchPrompt.module.scss';

type AuthSwitchPromptProps = {
  text: string;
  linkText?: string;
  linkHref?: string;
};

const AuthSwitchPrompt: React.FC<AuthSwitchPromptProps> = ({ text, linkText, linkHref }) => {
  return (
    <p className={styles.promptText}>
      {text}
      {linkText && linkHref && (
        <Link className={styles.promptLink} href={linkHref}>
          {linkText}
        </Link>
      )}
    </p>
  );
};

export default AuthSwitchPrompt;
