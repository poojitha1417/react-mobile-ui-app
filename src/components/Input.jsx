import React, { useState } from 'react';
import styles from './Input.module.css';

const Input = ({ label, type = 'text', required = false, ...props }) => {
    const [focused, setFocused] = useState(false);

    return (
        <div className={styles.inputContainer}>
            <input
                type={type}
                className={styles.inputField}
                onFocus={() => setFocused(true)}
                onBlur={(e) => setFocused(e.target.value !== '')}
                required={required}
                {...props}
            />
            <label className={`${styles.inputLabel} ${focused || props.value ? styles.focused : ''}`}>
                {label} {required && <span className={styles.asterisk}>*</span>}
            </label>
        </div>
    );
};

export default Input;
