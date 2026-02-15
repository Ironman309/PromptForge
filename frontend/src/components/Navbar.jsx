import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Menu, X, LogOut } from 'lucide-react';

export default function Navbar() {
    const { isAuthenticated, user, logout } = useAuth();
    const { dark, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileOpen, setMobileOpen] = useState(false);

    // Hide the global Navbar on the dashboard — it has its own floating controls
    if (location.pathname === '/dashboard') return null;

    const handleLogout = () => {
        logout();
        navigate('/');
        setMobileOpen(false);
    };

    return (
        <nav className="sticky top-0 z-50 glass border-b border-gray-200/50 dark:border-gray-800/50 h-16 shrink-0">
            <div className="h-full px-4 sm:px-6 flex items-center justify-between max-w-7xl mx-auto">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 group">
                    <img src="/logo-pf.png" alt="PromptForge" className="w-8 h-8 object-contain" />
                    <span className="text-lg font-bold text-gray-900 dark:text-white">
                        Prompt<span className="gradient-text">Forge</span>
                    </span>
                </Link>

                {/* Right side */}
                <div className="hidden md:flex items-center gap-3">
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        aria-label="Toggle theme"
                    >
                        {dark ? <Sun size={18} /> : <Moon size={18} />}
                    </button>

                    {isAuthenticated ? (
                        <div className="flex items-center gap-3">
                            <span className="text-sm text-gray-500 dark:text-gray-400">{user?.name}</span>
                            <button onClick={handleLogout} className="btn-secondary text-sm !px-4 !py-2 flex items-center gap-1.5">
                                <LogOut size={14} />
                                Logout
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Link to="/login" className="btn-secondary text-sm !px-4 !py-2">Log in</Link>
                            <Link to="/register" className="btn-primary text-sm !px-4 !py-2">Sign up</Link>
                        </div>
                    )}
                </div>

                {/* Mobile hamburger */}
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                    {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {/* Mobile menu */}
            {mobileOpen && (
                <div className="md:hidden border-t border-gray-200 dark:border-gray-800 animate-slide-down bg-white/90 dark:bg-gray-950/90 backdrop-blur-xl">
                    <div className="px-4 py-4 flex flex-col gap-2">
                        {isAuthenticated ? (
                            <>
                                <Link
                                    to="/dashboard"
                                    onClick={() => setMobileOpen(false)}
                                    className="px-3 py-2 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                                >
                                    Dashboard
                                </Link>
                                <hr className="border-gray-200 dark:border-gray-800 my-2" />
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-500">{user?.name}</span>
                                    <button onClick={toggleTheme} className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800">
                                        {dark ? <Sun size={16} /> : <Moon size={16} />}
                                    </button>
                                </div>
                                <button onClick={handleLogout} className="btn-secondary text-sm mt-1 flex items-center justify-center gap-1.5">
                                    <LogOut size={14} />
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <div className="flex items-center justify-end mb-2">
                                    <button onClick={toggleTheme} className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800">
                                        {dark ? <Sun size={16} /> : <Moon size={16} />}
                                    </button>
                                </div>
                                <Link to="/login" onClick={() => setMobileOpen(false)} className="btn-secondary text-sm">Log in</Link>
                                <Link to="/register" onClick={() => setMobileOpen(false)} className="btn-primary text-sm">Sign up</Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}
