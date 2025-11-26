import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './sidebar.module.css';

const navItems = [
    { name: 'Панель керування', icon: '▦', path: '/' },
    { name: 'Завдання', icon: '✓', path: '/tasks' },
    { name: 'Календар', icon: '🔔', path: '/calendar' },
    { name: 'Налаштування', icon: '⚙️', path: '/settings' },
    { name: 'Профіль', icon: '👤', path: '/profile' },
    { name: 'FAQ', icon: '❓', path: '/faq' },
];

const Sidebar: React.FC = () => {
    return (
        <nav className={styles.sidebar}>
            
            <div className={styles.userProfile}>
                <img
                    src="https://cdn.pixabay.com/photo/2017/09/25/13/12/cocker-spaniel-2785074_1280.jpg"
                    alt="User Avatar"
                    className={styles.userAvatar}
                />
                <p className={styles.userName}>Денис</p>
                <p className={styles.userEmail}>Denys@gmail.com</p>
            </div>

            <div className={styles.navigationMenu}>
                {navItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) =>
                            `${styles.navItem} ${isActive ? styles.active : ''}`
                        }
                    >
                        <span className={styles.navIcon}>{item.icon}</span>
                        {item.name}
                    </NavLink>
                ))}
            </div>

            <div className={styles.sidebarFooter}>
                <div className={`${styles.navItem} ${styles.logoutLink}`}>
                    <span className={styles.navIcon}>⎋</span>
                    Вийти
                </div>
            </div>

        </nav>
    );
};

export default Sidebar;
