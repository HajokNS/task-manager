import React from 'react';
import styles from './Dashboard.module.css';

interface Task {
    id: number;
    title: string;
    description: string; 
    meta: string;       
    priority: 'Високий' | 'Середній' | 'Складний' | 'Низький';
    status: 'Не розпочато' | 'У Процесі' | 'Завершено';
    date: string;
    imagePath: string;
    detailImage?: string; 
}

const plannedTasks: Task[] = [
    {
        id: 101,
        title: 'Прийти на день народження',
        date: '25 Листопада',
        priority: 'Високий',
        status: 'Не розпочато',
        description: 'Прийти на день народження Івана, купити подарунки та торт.',
        meta: 'Купуйте подарунки по дорозі та беріть торт у пекарні.',
        imagePath: 'https://placehold.co/96x56/fecaca/dc2626?text=Party',
    },
    {
        id: 102,
        title: 'Дизайн цільової сторінки для TravelDays',
        date: 'Сьогодні',
        priority: 'Складний',
        status: 'У Процесі',
        description: 'Розробити цільову сторінку згідно з новими вимогами бренду TravelDays.',
        meta: 'Доручити виконання EOD та обговорити з клієнтом.',
        imagePath: 'https://placehold.co/96x56/dbeafe/2563eb?text=Design',
    },
    {
        id: 103,
        title: 'Презентація кінцевого продукту',
        date: '24/11/2025',
        priority: 'Середній',
        status: 'У Процесі',
        description: 'Підготовка та проведення фінальної презентації проекту.',
        meta: 'Переконайтеся, що все функціонує перед презентацією.',
        imagePath: 'https://placehold.co/96x56/fef9c3/ca8a04?text=Demo',
    },
    {
        id: 104,
        title: 'Перевірити оновлення ПЗ',
        date: 'Вчора',
        priority: 'Низький',
        status: 'Не розпочато',
        description: 'Переглянути та встановити останні оновлення операційної системи.',
        meta: 'Запланувати оновлення на нічний час, щоб не переривати роботу.',
        imagePath: 'https://placehold.co/96x56/e5e7eb/4b5563?text=Update',
    },
];

const completedTasks: Task[] = [
    {
        id: 201,
        title: 'Вигуляти собаку',
        date: 'Вчора',
        priority: 'Низький',
        status: 'Завершено',
        description: 'Вигуляти собаку в парку та дати ласощі.',
        meta: 'Візьміть собаку в парк і також принесіть ласощі.',
        imagePath: 'https://placehold.co/96x56/d1fae5/047857?text=Dog',
    },
    {
        id: 202,
        title: 'Провести зустріч',
        date: '23/11/2025',
        priority: 'Середній',
        status: 'Завершено',
        description: 'Зустріч з клієнтом щодо вимог до нового проекту.',
        meta: 'Зустрітися з клієнтом та остаточно узгодити вимоги.',
        imagePath: 'https://placehold.co/96x56/d1fae5/047857?text=Met',
    },
];

const getPriorityClass = (priority: Task['priority']) => {
    const cleanedPriority = priority.replace(/\s/g, '');
    return {
        priorityTag: styles[`priority${cleanedPriority}`],
        priorityBorder: styles[`priorityBorder${cleanedPriority}`],
    };
};

const TaskCard: React.FC<{ task: Task }> = ({ task }) => {
    const { priorityTag, priorityBorder } = getPriorityClass(task.priority);

    return (
        <div className={`${styles.taskCard} ${priorityBorder}`} key={task.id}>
            <div className={styles.taskCardGrow}>
                <h4 className={styles.taskTitle}>{task.title}</h4>
                <p className={styles.taskDescription}>{task.meta}</p>

                <div className={styles.taskMeta}>
                    <span
                        className={`${styles.taskPriority} ${priorityTag}`}
                    >
                        {task.priority}
                    </span>

                    <span className={styles.taskStatus}>
                        <span>{task.status}</span>
                    </span>

                    <span className={styles.taskCreatedDate}>
                        Створено: {task.date}
                    </span>
                </div>
            </div>

            <img
                src={task.imagePath}
                alt={task.title}
                className={styles.taskThumbnail}
                onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://placehold.co/96x56/d1d5db/4b5563?text=Img'; }}
            />
        </div>
    );
};

const CompletedTaskCard: React.FC<{ task: Task }> = ({ task }) => (
    <div className={`${styles.taskCard} ${styles.completed}`} key={task.id}>
        <div className={styles.taskCardGrow}>
            <h4 className={styles.taskTitle}>{task.title}</h4>
            <p className={styles.taskDescription}>{task.meta}</p>

            <div className={styles.taskMeta}>
                <span className={styles.taskStatus}>
                    <span>{task.status}</span>
                </span>
                 <span className={styles.taskCreatedDate}>
                    Завершено: {task.date}
                </span>
            </div>
        </div>

        <img
            src={task.imagePath}
            alt={task.title}
            className={styles.taskThumbnail}
             onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://placehold.co/96x56/d1d5db/4b5563?text=Img'; }}
        />
    </div>
);

const Dashboard: React.FC = () => {
    const totalTasks = plannedTasks.length + completedTasks.length;
    const inProgressCount = plannedTasks.filter(t => t.status === 'У Процесі').length;
    const notStartedCount = plannedTasks.filter(t => t.status === 'Не розпочато').length;
    const completedCount = completedTasks.length;

    const calculatePercentage = (count: number) => 
        totalTasks > 0 ? Math.round((count / totalTasks) * 100) : 0;

    const completedPercent = calculatePercentage(completedCount);
    const inProgressPercent = calculatePercentage(inProgressCount);
    const notStartedPercent = calculatePercentage(notStartedCount);
    
    return (
        <div className={styles.dashboard}>
            <h2 className={styles.title}>Ласкаво просимо, Denys!</h2>

            <div className={styles.dashboardContentGrid}>

                
                <div className={styles.taskListContainer}> 
                    <div className={styles.sectionHeader}>
                        <h3>🗓️ Заплановано ({plannedTasks.length})</h3>
                        <span className={styles.dateRange}>25 Листопада</span>
                        <button className={styles.addTaskBtn}>
                            <span>+</span> Додати завдання
                        </button>
                    </div>

                    <div className={styles.tasksList}>
                        {plannedTasks.map((task) => (
                            <TaskCard key={task.id} task={task} />
                        ))}
                    </div>
                </div>

               
                <div>
                   
                    <div className={styles.taskStatusBlock}>
                        <h3>📊 Статус завдань</h3>

                        <div className={styles.pieChartsContainer}>
                            <div className={`${styles.chartItem} ${styles.completedDot}`}>
                                <div className={styles.chartPercent}>{completedPercent}%</div>
                                <span className={styles.chartLabel}><span></span>Завершено</span>
                            </div>

                            <div className={`${styles.chartItem} ${styles.inProgressDot}`}>
                                <div className={styles.chartPercent}>{inProgressPercent}%</div>
                                <span className={styles.chartLabel}><span></span>У процесі</span>
                            </div>

                            <div className={`${styles.chartItem} ${styles.notStartedDot}`}>
                                <div className={styles.chartPercent}>{notStartedPercent}%</div>
                                <span className={styles.chartLabel}><span></span>Не розпочато</span>
                            </div>
                        </div>
                    </div>

                   
                    <div className={styles.taskListContainer}> 
                        <div className={styles.sectionHeader}>
                            <h3>✅ Виконані завдання ({completedTasks.length})</h3>
                        </div>

                        <div className={styles.tasksList}> 
                            {completedTasks.map((task) => (
                                <CompletedTaskCard key={task.id} task={task} />
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;