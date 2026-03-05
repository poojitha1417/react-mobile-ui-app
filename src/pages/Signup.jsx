import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../components/Input';
import styles from './Auth.module.css';

const Signup = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        email: '',
        password: '',
        company: '',
        isAgency: 'yes'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSignup = (e) => {
        e.preventDefault();
        navigate('/profile');
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className="heading">Create your PopX account</h1>
            </div>

            <form className={styles.form} onSubmit={handleSignup}>
                <div className={styles.inputsGroup}>
                    <Input label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} required />
                    <Input label="Phone number" name="phone" value={formData.phone} onChange={handleChange} required />
                    <Input label="Email address" name="email" type="email" value={formData.email} onChange={handleChange} required />
                    <Input label="Password" name="password" type="password" value={formData.password} onChange={handleChange} required />
                    <Input label="Company name" name="company" value={formData.company} onChange={handleChange} />
                </div>

                <div className={styles.radioGroupWrapper}>
                    <label className={styles.radioGroupLabel}>Are you an Agency? <span style={{ color: 'var(--error-red)' }}>*</span></label>
                    <div className={styles.radioOptions}>
                        <label className={styles.radioLabel}>
                            <input
                                type="radio"
                                name="isAgency"
                                value="yes"
                                checked={formData.isAgency === 'yes'}
                                onChange={handleChange}
                                className={styles.radioInput}
                            />
                            <span className={styles.customRadio}></span>
                            Yes
                        </label>
                        <label className={styles.radioLabel}>
                            <input
                                type="radio"
                                name="isAgency"
                                value="no"
                                checked={formData.isAgency === 'no'}
                                onChange={handleChange}
                                className={styles.radioInput}
                            />
                            <span className={styles.customRadio}></span>
                            No
                        </label>
                    </div>
                </div>

                <div className={styles.actionsBottom}>
                    <button type="submit" className={styles.submitButtonPrimary}>
                        Create Account
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Signup;
