import React from 'react';
import { Link } from 'react-router-dom';
import styles from './registration.module.css';

const Registration: React.FC = () => {
    return (
        <div className={styles.container}>
            <h1 className={styles.logo}>Task Manager</h1>

            <div className={styles.card}>
                <h2 className={styles.title}>Реєстрація</h2>
                <p className={styles.subtitle}>Введіть дані, щоб зареєструватися</p>

                <input
                    type="text"
                    placeholder="Ім'я"
                    className={styles.input}
                />

                <input
                    type="email"
                    placeholder="Електронна адреса"
                    className={styles.input}
                />

                <input
                    type="password"
                    placeholder="Пароль"
                    className={styles.input}
                />

                <button className={styles.button}>Зареєструватися</button>

                <p className={styles.switchText}>
                    Вже є аккаунт?{' '}
                    <Link to="/authorization" className={styles.link}>
                        Увійти
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Registration;
