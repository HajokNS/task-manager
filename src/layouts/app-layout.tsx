import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar/sidebar';
import Topbar from '../components/Topbar/topbar';
import styles from './app-layout.module.css';

const AppLayout: React.FC = () => {
    return (
        <div className={styles.appContainer}>
            
            <div className={styles.sidebarArea}>
                <Sidebar />
            </div>

            <div className={styles.mainContentArea}>

                <div className={styles.topbarArea}>
                    <Topbar />
                </div>

                <main className={styles.pageContent}>
                    <Outlet />
                </main>

            </div>

        </div>
    );
};

export default AppLayout;
