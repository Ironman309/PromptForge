import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Restore session on mount
    useEffect(() => {
        const token = localStorage.getItem('pf_token');
        const savedUser = localStorage.getItem('pf_user');
        if (token && savedUser) {
            try {
                setUser(JSON.parse(savedUser));
            } catch {
                localStorage.removeItem('pf_token');
                localStorage.removeItem('pf_user');
            }
        }
        setLoading(false);
    }, []);

    const register = async (name, email, password) => {
        const { data } = await api.post('/auth/register', { name, email, password });
        localStorage.setItem('pf_token', data.token);
        localStorage.setItem('pf_user', JSON.stringify(data.user));
        setUser(data.user);
        return data;
    };

    const login = async (email, password) => {
        const { data } = await api.post('/auth/login', { email, password });
        localStorage.setItem('pf_token', data.token);
        localStorage.setItem('pf_user', JSON.stringify(data.user));
        setUser(data.user);
        return data;
    };

    const googleLogin = async (credential) => {
        const { data } = await api.post('/auth/google', { credential });
        localStorage.setItem('pf_token', data.token);
        localStorage.setItem('pf_user', JSON.stringify(data.user));
        setUser(data.user);
        return data;
    };

    const logout = () => {
        localStorage.removeItem('pf_token');
        localStorage.removeItem('pf_user');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, register, login, googleLogin, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
};
