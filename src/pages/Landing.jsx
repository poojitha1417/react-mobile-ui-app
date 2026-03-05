import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Landing.module.css';

const Landing = () => {
    const navigate = useNavigate();

    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <h1 className="heading">Welcome to PopX</h1>
                <p className="subtext">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
            </div>
            <div className={styles.actions}>
                <button
                    className={styles.primaryButton}
                    onClick={() => navigate('/signup')}
                >
                    Create Account
                </button>
                <button
                    className={styles.secondaryButton}
                    onClick={() => navigate('/login')}
                >
                    Already Registered? Login
                </button>
            </div>
        </div>
    );
};

export default Landing;
