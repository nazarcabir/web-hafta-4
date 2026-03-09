import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/tasks';

// A simple observable store to prevent unnecessary renders
class AntigravityStore {
    constructor() {
        this.state = {
            tasks: [],
            loading: false,
            error: null,
            toasts: [],
            filters: {
                category: 'Tüm Kategoriler',
                priority: 'Tüm Öncelikler',
                search: ''
            }
        };
        this.listeners = new Set();
    }

    subscribe(listener) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    }

    setState(newState) {
        this.state = { ...this.state, ...newState };
        this.listeners.forEach(listener => listener(this.state));
    }

    // --- Actions ---

    async fetchTasks() {
        this.setState({ loading: true });
        try {
            const response = await axios.get(API_URL);
            this.setState({ tasks: response.data, loading: false });
        } catch (err) {
            this.setState({ error: err.message, loading: false });
            this.addToast('Error fetching tasks', 'error');
        }
    }

    async addTask(taskData) {
        try {
            const response = await axios.post(API_URL, taskData);
            this.setState({ tasks: [...this.state.tasks, response.data] });
            this.addToast('Task added successfully', 'success');
        } catch (err) {
            this.addToast('Failed to add task', 'error');
        }
    }

    async updateTask(id, updates) {
        try {
            const response = await axios.patch(`${API_URL}/${id}`, updates);
            this.setState({
                tasks: this.state.tasks.map(t => t._id === id ? response.data : t)
            });
            this.addToast('Task updated', 'success');
        } catch (err) {
            this.addToast('Failed to update task', 'error');
        }
    }

    async deleteTask(id) {
        try {
            await axios.delete(`${API_URL}/${id}`);
            this.setState({
                tasks: this.state.tasks.filter(t => t._id !== id)
            });
            this.addToast('Task deleted', 'success');
        } catch (err) {
            this.addToast('Failed to delete task', 'error');
        }
    }

    addToast(message, type = 'info') {
        const id = Date.now();
        this.setState({ toasts: [...this.state.toasts, { id, message, type }] });
        setTimeout(() => {
            this.setState({ toasts: this.state.toasts.filter(t => t.id !== id) });
        }, 3000);
    }

    setFilters(filters) {
        this.setState({ filters: { ...this.state.filters, ...filters } });
    }
}

export const store = new AntigravityStore();

export const useAntigravity = (selector = (s) => s) => {
    const [selectedState, setSelectedState] = useState(() => selector(store.state));

    useEffect(() => {
        return store.subscribe((newState) => {
            const nextSelected = selector(newState);
            if (JSON.stringify(nextSelected) !== JSON.stringify(selectedState)) {
                setSelectedState(nextSelected);
            }
        });
    }, [selector, selectedState]);

    return [selectedState, store];
};
