import React from 'react';
import styles from './Profile.module.css';

const Profile = () => {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.heading}>Account Settings</h1>
            </header>

            <div className={styles.profileSection}>
                <div className={styles.avatarContainer}>
                    {/* Placeholder for avatar image */}
                    <div className={styles.avatar}>
                        <img src="https://i.pravatar.cc/150?img=47" alt="Profile" className={styles.avatarImage} />
                    </div>
                    <div className={styles.cameraIcon}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M23 19C23 19.5304 22.7893 20.0391 22.4142 20.4142C22.0391 20.7893 21.5304 21 21 21H3C2.46957 21 1.96086 20.7893 1.58579 20.4142C1.21071 20.0391 1 19.5304 1 19V8C1 7.46957 1.21071 6.96086 1.58579 6.58579C1.96086 6.21071 2.46957 6 3 6H7L9 3H15L17 6H21C21.5304 6 22.0391 6.21071 22.4142 6.58579C22.7893 6.96086 23 7.46957 23 8V19Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M12 17C14.7614 17 17 14.7614 17 12C17 9.23858 14.7614 7 12 7C9.23858 7 7 9.23858 7 12C7 14.7614 9.23858 17 12 17Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                </div>

                <div className={styles.userInfo}>
                    <h2 className={styles.userName}>Selena Gomez</h2>
                    <p className={styles.userEmail}>selena.gomez@example.com</p>
                </div>
            </div>

            <div className={styles.content}>
                <p>
                    Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
                </p>
            </div>
        </div>
    );
};

export default Profile;
