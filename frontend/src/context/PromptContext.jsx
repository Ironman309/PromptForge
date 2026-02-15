import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import api from '../services/api';
import { useToast } from './ToastContext';
import { useAuth } from './AuthContext';

const PromptContext = createContext(null);

export function PromptProvider({ children }) {
    const toast = useToast();
    const { isAuthenticated } = useAuth();

    const [prompts, setPrompts] = useState([]);
    const [selectedPrompt, setSelectedPrompt] = useState(null);
    const [editMode, setEditMode] = useState(false);
    const [loading, setLoading] = useState(false);
    const [generating, setGenerating] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    // Fetch all prompts
    const fetchPrompts = useCallback(async () => {
        setLoading(true);
        try {
            const { data } = await api.get('/prompts');
            setPrompts(data.data);
        } catch {
            // silent — prevents toast spam on mount
        } finally {
            setLoading(false);
        }
    }, []);

    // Load prompts on auth
    useEffect(() => {
        if (isAuthenticated) fetchPrompts();
    }, [isAuthenticated, fetchPrompts]);

    // Select a prompt from history → loads into form
    const selectPrompt = useCallback((prompt) => {
        setSelectedPrompt(prompt);
        setEditMode(true);
    }, []);

    // Clear selection → new prompt mode
    const clearSelection = useCallback(() => {
        setSelectedPrompt(null);
        setEditMode(false);
    }, []);

    // Generate a new prompt
    const generatePrompt = useCallback(async (formData) => {
        setGenerating(true);
        try {
            const { data } = await api.post('/prompts/generate', formData);
            const newPrompt = data.data;
            setPrompts((prev) => [newPrompt, ...prev]);
            setSelectedPrompt(newPrompt);
            setEditMode(false);
            toast.success('Prompt generated & saved!');
            return newPrompt;
        } catch (err) {
            toast.error(err.response?.data?.message || 'Generation failed');
            return null;
        } finally {
            setGenerating(false);
        }
    }, [toast]);

    // Update an existing prompt
    const updatePrompt = useCallback(async (id, updates) => {
        try {
            const { data } = await api.put(`/prompts/${id}`, updates);
            const updated = data.data;
            setPrompts((prev) => prev.map((p) => (p._id === id ? updated : p)));
            setSelectedPrompt(updated);
            toast.success('Prompt updated!');
            return updated;
        } catch (err) {
            toast.error(err.response?.data?.message || 'Update failed');
            return null;
        }
    }, [toast]);

    // Delete a prompt
    const deletePrompt = useCallback(async (id) => {
        try {
            await api.delete(`/prompts/${id}`);
            setPrompts((prev) => prev.filter((p) => p._id !== id));
            if (selectedPrompt?._id === id) {
                setSelectedPrompt(null);
                setEditMode(false);
            }
            toast.success('Prompt deleted');
        } catch {
            toast.error('Failed to delete');
        }
    }, [toast, selectedPrompt]);

    // Filtered prompts for sidebar search
    const filteredPrompts = searchQuery
        ? prompts.filter((p) =>
            p.goal.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.targetAI.toLowerCase().includes(searchQuery.toLowerCase())
        )
        : prompts;

    return (
        <PromptContext.Provider
            value={{
                prompts,
                filteredPrompts,
                selectedPrompt,
                editMode,
                loading,
                generating,
                searchQuery,
                setSearchQuery,
                fetchPrompts,
                selectPrompt,
                clearSelection,
                generatePrompt,
                updatePrompt,
                deletePrompt,
            }}
        >
            {children}
        </PromptContext.Provider>
    );
}

export const usePrompt = () => {
    const ctx = useContext(PromptContext);
    if (!ctx) throw new Error('usePrompt must be used within PromptProvider');
    return ctx;
};
