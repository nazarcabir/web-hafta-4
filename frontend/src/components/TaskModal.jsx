import { useState } from 'react';
import { X } from 'lucide-react';
import { useAntigravity } from '../antigravity/store';

const TaskModal = ({ task, onClose }) => {
    const [, store] = useAntigravity();
    const [formData, setFormData] = useState({
        title: task?.title || '',
        priority: task?.priority || 'Orta',
        category: task?.category || 'Genel',
        deadline: task?.deadline ? new Date(task.deadline).toISOString().split('T')[0] : '',
        status: task?.status || 'todo'
    });

    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.title.trim()) {
            setError('Görev başlığı boş olamaz!');
            return;
        }

        if (task) {
            store.updateTask(task._id, formData);
        } else {
            store.addTask(formData);
        }
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={e => e.stopPropagation()}>
                <div className="modal-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2>{task ? 'Görevi Düzenle' : 'Yeni Görev Ekle'}</h2>
                    <button className="btn-icon" onClick={onClose}><X size={24} /></button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Başlık</label>
                        <input
                            type="text"
                            value={formData.title}
                            onChange={e => setFormData({ ...formData, title: e.target.value })}
                            placeholder="Göreviniz nedir?"
                            autoFocus
                        />
                        {error && <span style={{ color: 'var(--neon-red)', fontSize: '0.8rem' }}>{error}</span>}
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Öncelik</label>
                            <select
                                value={formData.priority}
                                onChange={e => setFormData({ ...formData, priority: e.target.value })}
                            >
                                <option>Acil</option>
                                <option>Yüksek</option>
                                <option>Orta</option>
                                <option>Düşük</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Kategori</label>
                            <select
                                value={formData.category}
                                onChange={e => setFormData({ ...formData, category: e.target.value })}
                            >
                                <option>Okul</option>
                                <option>İş</option>
                                <option>Kişisel</option>
                                <option>Genel</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Son Tarih</label>
                        <input
                            type="date"
                            value={formData.deadline}
                            onChange={e => setFormData({ ...formData, deadline: e.target.value })}
                        />
                    </div>

                    <div className="modal-actions">
                        <button type="button" className="secondary" onClick={onClose}>İptal</button>
                        <button type="submit" className="btn-new">
                            {task ? 'Güncelle' : 'Kaydet'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TaskModal;
