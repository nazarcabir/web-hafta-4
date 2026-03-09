import { useState } from 'react';
import { Edit2, Trash2, Calendar, CheckSquare } from 'lucide-react';
import { useAntigravity } from '../antigravity/store';
import TaskModal from './TaskModal';

const TaskCard = ({ task }) => {
    const [, store] = useAntigravity();
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    const getPriorityColor = (p) => {
        switch (p) {
            case 'Acil': return 'var(--neon-red)';
            case 'Yüksek': return 'var(--neon-orange)';
            case 'Orta': return 'var(--neon-blue)';
            default: return 'var(--text-muted)';
        }
    };

    const handleStatusChange = () => {
        const nextStatus = task.status === 'todo' ? 'in-progress' : task.status === 'in-progress' ? 'done' : 'todo';
        store.updateTask(task._id, { status: nextStatus });
    };

    const completedSubtasks = task.subtasks?.filter(s => s.completed).length || 0;
    const totalSubtasks = task.subtasks?.length || 0;

    return (
        <div
            className="task-card"
            style={{ '--border-color': getPriorityColor(task.priority) }}
            onClick={handleStatusChange}
        >
            <div className="task-tags">
                <span className={`tag priority-${task.priority.toLowerCase().replace('ü', 'u')}`}>
                    {task.priority}
                </span>
                <span className="tag category">
                    {task.category}
                </span>
            </div>

            <h3 className="task-title" style={{ textDecoration: task.status === 'done' ? 'line-through' : 'none', opacity: task.status === 'done' ? 0.6 : 1 }}>
                {task.title}
            </h3>

            {totalSubtasks > 0 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    <CheckSquare size={14} />
                    {completedSubtasks}/{totalSubtasks}
                </div>
            )}

            {task.deadline && (
                <div className="task-meta">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: new Date(task.deadline) < new Date() && task.status !== 'done' ? 'var(--neon-red)' : 'inherit' }}>
                        <Calendar size={14} />
                        {new Date(task.deadline) < new Date() && task.status !== 'done' ? 'Gecikmiş' : new Date(task.deadline).toLocaleDateString()}
                    </div>
                </div>
            )}

            <div className="task-actions" onClick={e => e.stopPropagation()}>
                <button className="btn-icon edit" onClick={() => setIsEditModalOpen(true)}>
                    <Edit2 size={16} />
                </button>
                <button className="btn-icon delete" onClick={() => store.deleteTask(task._id)}>
                    <Trash2 size={16} />
                </button>
            </div>

            {isEditModalOpen && (
                <TaskModal
                    task={task}
                    onClose={() => setIsEditModalOpen(false)}
                />
            )}
        </div>
    );
};

export default TaskCard;
