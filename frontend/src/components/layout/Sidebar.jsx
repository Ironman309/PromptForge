import { useState } from 'react';
import {
    Plus,
    Search,
    PanelLeftClose,
    PanelLeft,
    Zap,
    X,
    MessageSquare,
} from 'lucide-react';
import { usePrompt } from '../../context/PromptContext';
import HistoryItem from '../prompt/HistoryItem';
import DeleteModal from '../prompt/DeleteModal';

export default function Sidebar({ collapsed, onToggle }) {
    const {
        filteredPrompts,
        selectedPrompt,
        loading,
        searchQuery,
        setSearchQuery,
        selectPrompt,
        clearSelection,
        deletePrompt,
    } = usePrompt();

    const [deleteTarget, setDeleteTarget] = useState(null);
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleNewPrompt = () => {
        clearSelection();
        setMobileOpen(false);
    };

    const handleSelect = (prompt) => {
        selectPrompt(prompt);
        setMobileOpen(false);
    };

    const handleDeleteConfirm = async () => {
        if (deleteTarget) {
            await deletePrompt(deleteTarget._id);
            setDeleteTarget(null);
        }
    };

    /* ── Sidebar inner content ── */
    const sidebarContent = (
        <div className="flex flex-col h-full">
            {/* Logo + collapse */}
            <div className="p-4 flex items-center gap-3 shrink-0">
                {!collapsed && (
                    <div className="flex items-center gap-2.5 flex-1 min-w-0">
                        <img src="/logo-pf.png" alt="PromptForge" className="w-8 h-8 shrink-0 object-contain" />
                        <span className="text-sm font-bold text-gray-800 dark:text-gray-200 tracking-tight truncate">
                            PromptForge
                        </span>
                    </div>
                )}
                <button
                    onClick={onToggle}
                    className="p-2 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/10 transition-all duration-200 shrink-0"
                    title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                >
                    {collapsed ? <PanelLeft size={18} /> : <PanelLeftClose size={18} />}
                </button>
            </div>

            {/* New Prompt */}
            <div className="px-3 pb-3 shrink-0">
                {!collapsed ? (
                    <button
                        onClick={handleNewPrompt}
                        className="w-full flex items-center gap-2.5 px-4 py-3 rounded-2xl
                       bg-gradient-to-r from-brand-500 to-brand-600
                       hover:from-brand-600 hover:to-brand-700
                       text-white text-sm font-semibold
                       shadow-lg shadow-brand-500/20 hover:shadow-brand-500/35
                       transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
                    >
                        <Plus size={16} strokeWidth={2.5} />
                        New Prompt
                    </button>
                ) : (
                    <button
                        onClick={handleNewPrompt}
                        className="w-full flex items-center justify-center p-3 rounded-2xl
                       bg-gradient-to-br from-brand-500 to-brand-600 text-white
                       shadow-lg shadow-brand-500/20 hover:shadow-brand-500/35
                       transition-all duration-200"
                        title="New Prompt"
                    >
                        <Plus size={18} strokeWidth={2.5} />
                    </button>
                )}
            </div>

            {/* Search */}
            {!collapsed && (
                <div className="px-3 pb-3 shrink-0">
                    <div className="relative">
                        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search prompts…"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-9 pr-8 py-2.5
                         bg-gray-100/80 dark:bg-white/[0.06]
                         border-0 rounded-xl
                         text-sm text-gray-700 dark:text-gray-300
                         placeholder-gray-400 dark:placeholder-gray-500
                         focus:outline-none focus:ring-2 focus:ring-brand-500/30
                         focus:bg-white dark:focus:bg-white/10
                         transition-all duration-200"
                        />
                        {searchQuery && (
                            <button
                                onClick={() => setSearchQuery('')}
                                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                            >
                                <X size={12} />
                            </button>
                        )}
                    </div>
                </div>
            )}

            {/* Section label */}
            {!collapsed && (
                <div className="px-4 pb-1.5 shrink-0">
                    <span className="text-[10px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                        History
                    </span>
                </div>
            )}

            {/* History list */}
            <div className="flex-1 overflow-y-auto px-2 pb-3 sidebar-scroll">
                {loading ? (
                    <div className="flex justify-center py-8">
                        <div className="spinner !w-5 !h-5 !border-brand-500/30 !border-t-brand-500" />
                    </div>
                ) : filteredPrompts.length === 0 ? (
                    <div className="text-center py-10 px-3">
                        {collapsed ? (
                            <MessageSquare size={18} className="mx-auto text-gray-300 dark:text-gray-600" />
                        ) : (
                            <>
                                <div className="w-10 h-10 rounded-2xl bg-gray-100 dark:bg-white/[0.06] flex items-center justify-center mx-auto mb-3">
                                    <MessageSquare size={18} className="text-gray-400 dark:text-gray-500" />
                                </div>
                                <p className="text-xs text-gray-400 dark:text-gray-500">
                                    {searchQuery ? 'No matches found' : 'Your prompts will appear here'}
                                </p>
                            </>
                        )}
                    </div>
                ) : collapsed ? (
                    <div className="space-y-1.5">
                        {filteredPrompts.map((p) => (
                            <button
                                key={p._id}
                                onClick={() => handleSelect(p)}
                                title={p.goal}
                                className={`w-full p-2.5 rounded-xl transition-all duration-200 ${selectedPrompt?._id === p._id
                                    ? 'bg-brand-100 dark:bg-brand-500/20 text-brand-600 dark:text-brand-400'
                                    : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-white/[0.06]'
                                    }`}
                            >
                                <Zap size={15} className="mx-auto" />
                            </button>
                        ))}
                    </div>
                ) : (
                    <div className="space-y-0.5">
                        {filteredPrompts.map((p) => (
                            <HistoryItem
                                key={p._id}
                                prompt={p}
                                isActive={selectedPrompt?._id === p._id}
                                onSelect={handleSelect}
                                onDelete={setDeleteTarget}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );

    return (
        <>
            {/* Desktop sidebar — light in light mode, dark in dark mode */}
            <aside
                className={`hidden md:flex flex-col h-full shrink-0 transition-all duration-300 ease-in-out
                     bg-[#f8f9ff] dark:bg-gray-900
                     border-r border-black/[0.06] dark:border-white/[0.06]
                     shadow-sidebar dark:shadow-none
                     ${collapsed ? 'w-[72px]' : 'w-[280px]'}`}
            >
                {sidebarContent}
            </aside>

            {/* Mobile FAB */}
            <button
                onClick={() => setMobileOpen(true)}
                className="md:hidden fixed bottom-5 left-5 z-40 p-3.5 rounded-2xl
                   bg-gradient-to-br from-brand-500 to-purple-600 text-white
                   shadow-xl shadow-brand-500/30 hover:shadow-brand-500/50
                   transition-all duration-300 hover:scale-105 active:scale-95"
            >
                <PanelLeft size={20} />
            </button>

            {/* Mobile drawer */}
            {mobileOpen && (
                <div className="md:hidden fixed inset-0 z-50">
                    <div
                        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in"
                        onClick={() => setMobileOpen(false)}
                    />
                    <aside className="absolute left-0 top-0 bottom-0 w-[300px] bg-[#f8f9ff] dark:bg-gray-900 shadow-2xl animate-slide-right">
                        <div className="flex items-center justify-between p-4 border-b border-black/[0.06] dark:border-white/[0.06]">
                            <div className="flex items-center gap-2">
                                <img src="/logo-pf.png" alt="PromptForge" className="w-7 h-7 object-contain" />
                                <span className="text-sm font-bold text-gray-800 dark:text-gray-200">PromptForge</span>
                            </div>
                            <button
                                onClick={() => setMobileOpen(false)}
                                className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10"
                            >
                                <X size={18} />
                            </button>
                        </div>
                        {sidebarContent}
                    </aside>
                </div>
            )}

            {/* Delete modal */}
            <DeleteModal
                isOpen={!!deleteTarget}
                onClose={() => setDeleteTarget(null)}
                onConfirm={handleDeleteConfirm}
                promptGoal={deleteTarget?.goal}
            />
        </>
    );
}
