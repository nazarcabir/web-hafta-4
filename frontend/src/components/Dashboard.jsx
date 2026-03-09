import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { useAntigravity } from '../antigravity/store';
import TaskModal from './TaskModal';

const Dashboard = () => {
    const [state, store] = useAntigravity((s) => ({
        tasks: s.tasks,
        filters: s.filters
    }));

    const [isModalOpen, setIsModalOpen] = useState(false);

    const stats = {
        total: state.tasks.length,
        completed: state.tasks.filter(t => t.status === 'done').length,
        late: state.tasks.filter(t => t.deadline && new Date(t.deadline) < new Date() && t.status !== 'done').length,
        today: state.tasks.filter(t => t.deadline && new Date(t.deadline).toDateString() === new Date().toDateString()).length
    };

    return (
        <header className="dashboard-header">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1 style={{ letterSpacing: '2px', fontWeight: 800 }}>DASHBOARD</h1>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                    -- Derived State: tasks.filter().length
                </div>
            </div>

            <div className="stats-row">
                <div className="stat-box total">
                    <span className="stat-label">Toplam</span>
                    <span className="stat-value">{stats.total}</span>
                </div>
                <div className="stat-box completed">
                    <span className="stat-label">Tamamlanan</span>
                    <span className="stat-value">{stats.completed}</span>
                </div>
                <div className="stat-box late">
                    <span className="stat-label">Geciken</span>
                    <span className="stat-value">{stats.late}</span>
                </div>
                <div className="stat-box today">
                    <span className="stat-label">Bugün Biten</span>
                    <span className="stat-value">{stats.today}</span>
                </div>
            </div>

            <div className="controls-bar">
                <div className="filter-group">
                    <select
                        value={state.filters.category}
                        onChange={(e) => store.setFilters({ category: e.target.value })}
                        style={{ border: '1.5px solid var(--neon-blue)' }}
                    >
                        <option>Tüm Kategoriler</option>
                        <option>Okul</option>
                        <option>İş</option>
                        <option>Kişisel</option>
                    </select>

                    <select
                        value={state.filters.priority}
                        onChange={(e) => store.setFilters({ priority: e.target.value })}
                        style={{ border: '1.5px solid var(--neon-orange)' }}
                    >
                        <option>Tüm Öncelikler</option>
                        <option>Acil</option>
                        <option>Yüksek</option>
                        <option>Orta</option>
                        <option>Düşük</option>
                    </select>

                    <div style={{ position: 'relative' }}>
                        <Search size={18} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            placeholder="Görev ara..."
                            style={{ paddingLeft: '35px' }}
                            value={state.filters.search}
                            onChange={(e) => store.setFilters({ search: e.target.value })}
                        />
                    </div>
                </div>

                <button className="btn-new" onClick={() => setIsModalOpen(true)}>
                    <Plus size={20} />
                    Yeni
                </button>
            </div>

            {isModalOpen && (
                <TaskModal onClose={() => setIsModalOpen(false)} />
            )}
        </header>
    );
};

export default Dashboard;
