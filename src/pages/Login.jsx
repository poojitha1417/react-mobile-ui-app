import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../components/Input';
import styles from './Auth.module.css';

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const isFormValid = email.trim() !== '' && password.trim() !== '';

    const handleLogin = (e) => {
        e.preventDefault();
        if (isFormValid) {
            navigate('/profile');
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className="heading">Signin to your PopX account</h1>
                <p className="subtext">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
            </div>

            <form className={styles.form} onSubmit={handleLogin}>
                <Input
                    label="Email Address"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <Input
                    label="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button
                    type="submit"
                    className={styles.submitButton}
                    disabled={!isFormValid}
                >
                    Login
                </button>
            </form>
        </div>
    );
};

export default Login;
