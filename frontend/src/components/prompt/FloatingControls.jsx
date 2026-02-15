import { Sun, Moon, LogOut, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useNavigate } from 'react-router-dom';

export default function FloatingControls() {
    const { user, logout } = useAuth();
    const { dark, toggleTheme } = useTheme();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
            {/* Theme toggle */}
            <button
                onClick={toggleTheme}
                className="p-2.5 rounded-xl
                   bg-white dark:bg-white/[0.05]
                   border border-gray-200 dark:border-white/[0.08]
                   text-gray-500 dark:text-gray-400
                   hover:text-gray-900 dark:hover:text-white
                   hover:bg-gray-100 dark:hover:bg-white/10
                   shadow-sm dark:shadow-none
                   backdrop-blur-xl transition-all duration-200"
                aria-label="Toggle theme"
            >
                {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {/* Account */}
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl
                      bg-white dark:bg-white/[0.05]
                      border border-gray-200 dark:border-white/[0.08]
                      shadow-sm dark:shadow-none
                      backdrop-blur-xl">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-500/20 to-purple-500/20 dark:from-brand-500/30 dark:to-purple-500/30 flex items-center justify-center">
                    <User size={14} className="text-brand-500 dark:text-brand-400" />
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400 font-medium hidden sm:inline">
                    {user?.name}
                </span>
                <button
                    onClick={handleLogout}
                    className="p-1.5 rounded-lg text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400 hover:bg-gray-100 dark:hover:bg-white/10 transition-all"
                    title="Logout"
                >
                    <LogOut size={14} />
                </button>
            </div>
        </div>
    );
}
