import TaskColumn from './TaskColumn';
import { useAntigravity } from '../antigravity/store';

const TaskBoard = () => {
    const [state] = useAntigravity((s) => ({
        tasks: s.tasks,
        filters: s.filters
    }));

    const filteredTasks = state.tasks.filter(task => {
        const matchesCategory = state.filters.category === 'Tüm Kategoriler' || task.category === state.filters.category;
        const matchesPriority = state.filters.priority === 'Tüm Öncelikler' || task.priority === state.filters.priority;
        const matchesSearch = task.title.toLowerCase().includes(state.filters.search.toLowerCase());
        return matchesCategory && matchesPriority && matchesSearch;
    });

    return (
        <div className="board">
            <TaskColumn
                title="Yapılacak"
                status="todo"
                tasks={filteredTasks.filter(t => t.status === 'todo')}
                color="var(--neon-orange)"
            />
            <TaskColumn
                title="Devam Ediyor"
                status="in-progress"
                tasks={filteredTasks.filter(t => t.status === 'in-progress')}
                color="var(--neon-blue)"
            />
            <TaskColumn
                title="Tamamlandı"
                status="done"
                tasks={filteredTasks.filter(t => t.status === 'done')}
                color="var(--neon-green)"
            />
        </div>
    );
};

export default TaskBoard;
