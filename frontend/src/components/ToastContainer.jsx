import { useAntigravity } from '../antigravity/store';
import { CheckCircle, AlertCircle, Info } from 'lucide-react';

const ToastContainer = () => {
    const [state] = useAntigravity((s) => ({
        toasts: s.toasts
    }));

    return (
        <div className="toast-container">
            {state.toasts.map(toast => (
                <div key={toast.id} className={`toast ${toast.type}`}>
                    {toast.type === 'success' ? <CheckCircle size={18} color="var(--neon-green)" /> :
                        toast.type === 'error' ? <AlertCircle size={18} color="var(--neon-red)" /> :
                            <Info size={18} color="var(--neon-blue)" />}
                    <span>{toast.message}</span>
                </div>
            ))}
        </div>
    );
};

export default ToastContainer;
