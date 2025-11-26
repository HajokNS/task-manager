import React from 'react';
import styles from './topbar.module.css';
import { useNavigate } from 'react-router-dom';

const Topbar: React.FC = () => {
    const currentDate = 'Четвер 25/09/2025';
const navigate = useNavigate();

    return (
        <div className={styles.topbar}>
            
            <div className={styles.topbarLeft}>
                <span className={styles.logoRed}>Task</span>
                <span className={styles.logoBlack}>Manager</span>
            </div>
 
            <div className={styles.topbarCenter}>
                <div className={styles.searchBox}>
                    <input
                        type="text"
                        placeholder="Шукайте своє завдання тут..."
                        className={styles.searchInput}
                    />
                    
                </div>
            </div>

            <div className={styles.topbarRight}>
                
                <span className={styles.dateDisplay}>{currentDate}</span>

                <div className={styles.iconButton}>
                    <i className={styles.redIcon}>🔔</i>
                </div>

                <div className={styles.iconButton}>
                    <i className={styles.redIcon}>📅</i>
                </div>

                <button
                    className={styles.loginButton}
                    onClick={() => navigate('/authorization')}
                >
                    Увійти
                </button>
            </div>
        </div>
    );
};

export default Topbar;
