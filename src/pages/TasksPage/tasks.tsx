import React, { useState } from 'react';
import styles from './tasks.module.css';

interface TaskDetail {
    name: string;
    meta: string;
    summary: string;
    notes: string;
    deadline: string;
}

interface Task {
    id: number;
    title: string;
    description: string;
    meta: string;
    priority: 'Високий' | 'Середній' | 'Складний' | 'Низький';
    status: 'Не розпочато' | 'У Процесі' | 'Завершено';
    date: string;
    imagePath: string;
    detailImage: string;
    fullDescription: TaskDetail;
}

const allTasks: Task[] = [
    {
        id: 1,
        title: 'Надіслати документи',
        description: 'Переконайтеся, що всі необхідні документи подано...',
        meta: 'Make sure to submit all the necessary docum...',
        priority: 'Високий',
        status: 'Не розпочато',
        date: '20.06.2025',
        imagePath: 'https://placehold.co/80x60/fecaca/dc2626?text=Doc',
        detailImage: 'https://placehold.co/800x400/f3f4f6/374151?text=Detail+Image+Placeholder',
        fullDescription: {
            name: 'Подання документів.',
            meta: 'Подати необхідні документи для важливої справи.',
            summary: 'Опис: Перегляньте список документів, необхідних для подання, та переконайтеся, що всі необхідні документи готові. Упорядкуйте документи відповідно та відскануйте їх, якщо потрібно подати фізичні копії в цифровому вигляді. Перейменуйте відскановані файли належним чином для легкої ідентифікації та перевірте прийнятні формати файлів. Безпечно завантажте документи на призначену платформу, перевірте їх точність та отримайте підтвердження успішного подання. За потреби здійснити подальші дії для забезпечення належної обробки.',
            notes: 'Переконайтеся, що документи є автентичними та актуальними. Зберігайте конфіденційність та безпеку конфіденційної інформації під час процесу подання. Якщо є конкретні правила або терміни подання, ретельно їх дотримуйтесь.',
            deadline: 'Кінець дня'
        }
    },
    {
        id: 2,
        title: 'Виконайте завдання',
        description: 'Для успішного складання іспитів на останній рік...',
        meta: 'Для успішного складання іспитів...',
        priority: 'Середній',
        status: 'У Процесі',
        date: '20.06.2025',
        imagePath: 'https://placehold.co/80x60/bfdbfe/2563eb?text=Task',
        detailImage: 'https://placehold.co/800x400/e0f2f1/0d9488?text=Exam+Prep',
        fullDescription: {
            name: 'Підготовка до іспитів.',
            meta: 'Повторення матеріалу та виконання практичних завдань.',
            summary: 'Детально перегляньте конспекти та підручники. Створіть стислі картки для швидкого повторення. Розв\'яжіть якомога більше минулих екзаменаційних робіт, щоб ознайомитися з форматом та часовими обмеженнями. Не забувайте про регулярні перерви та збалансоване харчування.',
            notes: 'Особливу увагу приділіть темі "Статистичний аналіз", оскільки вона викликає найбільші труднощі.',
            deadline: '01.07.2025'
        }
    },
];



const TaskPagePriorityTag: React.FC<{ priority: Task['priority'] }> = ({ priority }) => {
    let className = styles.taskItemPriority;
    
    if (priority === 'Високий') className += ` ${styles.priorityHigh}`;
    else if (priority === 'Середній') className += ` ${styles.priorityMedium}`;
    else if (priority === 'Складний') className += ` ${styles.priorityInProgress}`; 
    else if (priority === 'Низький') className += ` ${styles.priorityNotStarted}`; 

    return <span className={className}>{priority}</span>;
};

const TaskItem: React.FC<{ task: Task; isSelected: boolean; onClick: (task: Task) => void }> = ({ task, isSelected, onClick }) => {
    return (
        <div
            className={`${styles.taskItem} ${isSelected ? styles.taskItemActive : ''}`}
            onClick={() => onClick(task)}
        >
            <div className={styles.taskItemContent}>
                <div className={styles.taskItemHeader}>
                    <h4 className={styles.taskItemTitle}>{task.title}</h4>
                </div>
                <p className={styles.taskItemDescription}>{task.meta}</p>
                <div className={styles.taskItemMeta}>
                     <TaskPagePriorityTag priority={task.priority} />
                     <span className={styles.taskItemStatus}>Статус: <span className={styles.taskItemStatusText}>{task.status}</span></span>
                     <span className={styles.taskItemDate}>Створено: {task.date}</span>
                </div>
            </div>

            <img
                src={task.imagePath}
                alt={task.title}
                className={styles.taskItemImage}
                onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://placehold.co/80x60/d1d5db/374151?text=Img'; }}
            />
        </div>
    );
};

const TaskDetail: React.FC<{ task: Task | null }> = ({ task }) => {
    if (!task) {
        return (
            <div className={`${styles.taskDetailContainer} ${styles.taskDetailPlaceholder}`}>
                <p>Оберіть завдання зі списку, щоб переглянути деталі.</p>
            </div>
        );
    }

    let statusClass = styles.taskDetailStatus;
    if (task.status === 'У Процесі') statusClass += ` ${styles.statusInProgress}`;
    else if (task.status === 'Не розпочато') statusClass += ` ${styles.statusNotStarted}`;

    return (
        <div className={styles.taskDetailContainer}>
            <div>
                <div className={styles.taskDetailHeader}>
                    <div className={styles.taskDetailHeaderContent}>
                        <h1 className={styles.taskDetailTitle}>{task.title}</h1>
                        <div className={styles.taskDetailSubheader}>
                            <TaskPagePriorityTag priority={task.priority} />
                            <span className={statusClass}>{task.status}</span>
                            <span className={styles.taskDetailDate}>Створено: {task.date}</span>
                        </div>
                    </div>
                
                </div>

                <img
                    src={task.detailImage}
                    alt={task.title}
                    className={styles.taskDetailImage}
                    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://placehold.co/800x400/cccccc/333333?text=Image+Unavailable'; }}
                />

                <div className={styles.taskDetailContent}>
                    <h2 className={styles.contentSectionTitle}>
                        Назва завдання: {task.fullDescription.name}
                    </h2>

                    <p className={styles.metaParagraph}>
                        <span className={styles.metaLabel}>Мета:</span>
                        {task.fullDescription.meta}
                    </p>

                    <p className={styles.metaParagraph}>
                        <span className={styles.metaLabel}>Опис:</span>
                        {task.fullDescription.summary}
                    </p>

                    <div className={styles.additionalNotes}>
                        <h3 className={styles.notesTitle}>Додаткові примітки:</h3>
                        <p className={styles.notesText}>{task.fullDescription.notes}</p>
                    </div>

                    <p className={styles.metaParagraph}>
                        <span className={styles.metaLabel}>Кінцевий термін подання:</span>
                        <span className={styles.deadlineText}>{task.fullDescription.deadline}</span>
                    </p>
                </div>
            </div>
            
            <div className={styles.taskDetailActions}>
                <button className={`${styles.actionButton} ${styles.deleteButton}`}>
                    🗑️
                </button>
                <button className={`${styles.actionButton} ${styles.completeButton}`}>
                    ✓
                </button>
            </div>
        </div>
    );
};

const TasksPage: React.FC = () => {
    const [selectedTask, setSelectedTask] = useState<Task | null>(allTasks[0]);

    return (
        <div className={styles.tasksPage}>
            <div className={styles.taskListContainer}>
                <div className={styles.taskListHeader}>
                    <span className={styles.listIcon}>📝</span>
                    <h2 className={styles.taskListTitle}>Мої завдання</h2>
                    <button className={styles.addTaskButton}>+ Додати</button>
                </div>

                <div className={styles.tasksList}>
                    {allTasks.map((task) => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            isSelected={selectedTask?.id === task.id}
                            onClick={setSelectedTask}
                        />
                    ))}
                </div>
            </div>

            <TaskDetail task={selectedTask} />
        </div>
    );
};

export default TasksPage;