import React from 'react';
import { Link } from 'react-router-dom';
import styles from './authorization.module.css';

const Authorization: React.FC = () => {
    return (
        <div className={styles.container}>
            <h1 className={styles.logo}>Task Manager</h1>

            <div className={styles.card}>
                <h2 className={styles.title}>Авторизація</h2>
                <p className={styles.subtitle}>Введіть дані, щоб авторизуватись</p>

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

                <button className={styles.button}>Увійти</button>

                <p className={styles.switchText}>
                    Ще не маєте аккаунту?{' '}
                    <Link to="/registration" className={styles.link}>
                        Зареєструватися
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Authorization;
