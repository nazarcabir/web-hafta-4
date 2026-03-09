import TaskCard from './TaskCard';

const TaskColumn = ({ title, status, tasks, color }) => {
    return (
        <div className="column" style={{ '--border-color': color }}>
            <div className="column-header">
                <div className="column-title">
                    <span>{status === 'todo' ? '📄' : status === 'in-progress' ? '🔄' : '✅'}</span>
                    {title}
                </div>
                <span className="task-count">{tasks.length}</span>
            </div>

            {tasks.map(task => (
                <TaskCard key={task._id} task={task} />
            ))}
        </div>
    );
};

export default TaskColumn;
