import React from 'react';
import { Link } from 'react-router-dom';
import styles from './profile.module.css'; 

const Profile: React.FC = () => {
    const user = {
        avatar: 'https://cdn.pixabay.com/photo/2017/09/25/13/12/cocker-spaniel-2785074_1280.jpg', 
        name: 'Денис',
        email: 'Denys@gmail.com',
        firstName: 'Денис',
        lastName: 'Чорнопиский',
        contactNumber: '+380 12 123 4567',
        position: 'Frontend Developer',
    };

    const handleSaveChanges = () => {
        console.log('Зберегти зміни натиснуто');
        alert('Зміни збережено!');
    };

    const handleCancel = () => {
        console.log('Скасувати натиснуто');
        alert('Зміни скасовано!');
    };

    return (
        <div className={styles.profilePage}>
            <div className={styles.header}>
                <h1 className={styles.pageTitle}>Профіль</h1>
                <Link to="/tasks" className={styles.backButton}> 
                    Назад
                </Link>
            </div>

            <div className={styles.profileSummaryCard}>
                <img src={user.avatar} alt="Аватар користувача" className={styles.profileAvatar} />
                <div className={styles.profileInfo}>
                    <h2 className={styles.profileName}>{user.name}</h2>
                    <p className={styles.profileEmail}>{user.email}</p>
                </div>
            </div>

            <div className={styles.editProfileCard}>
                <div className={styles.formGroup}>
                    <label htmlFor="firstName" className={styles.label}>Ім'я</label>
                    <input
                        type="text"
                        id="firstName"
                        className={styles.input}
                        defaultValue={user.firstName}
                        placeholder="Введіть ваше ім'я"
                    />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="lastName" className={styles.label}>Прізвище</label>
                    <input
                        type="text"
                        id="lastName"
                        className={styles.input}
                        defaultValue={user.lastName}
                        placeholder="Введіть ваше прізвище"
                    />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="emailAddress" className={styles.label}>Адреса електронної пошти</label>
                    <input
                        type="email"
                        id="emailAddress"
                        className={styles.input}
                        defaultValue={user.email}
                        placeholder="Введіть вашу електронну адресу"
                    />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="contactNumber" className={styles.label}>Контактний номер</label>
                    <input
                        type="tel"
                        id="contactNumber"
                        className={styles.input}
                        defaultValue={user.contactNumber}
                        placeholder="Введіть контактний номер"
                    />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="position" className={styles.label}>Позиція</label>
                    <input
                        type="text"
                        id="position"
                        className={styles.input}
                        defaultValue={user.position}
                        placeholder="Введіть вашу позицію"
                    />
                </div>

                <div className={styles.buttonGroup}>
                    <button onClick={handleSaveChanges} className={styles.saveButton}>
                        Зберегти зміни
                    </button>
                    <button onClick={handleCancel} className={styles.cancelButton}>
                        Скасувати
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Profile;