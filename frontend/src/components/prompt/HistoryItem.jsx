import { Trash2, Zap } from 'lucide-react';

export default function HistoryItem({ prompt, isActive, onSelect, onDelete }) {
    const timeAgo = (date) => {
        const seconds = Math.floor((Date.now() - new Date(date)) / 1000);
        if (seconds < 60) return 'now';
        const minutes = Math.floor(seconds / 60);
        if (minutes < 60) return `${minutes}m`;
        const hours = Math.floor(minutes / 60);
        if (hours < 24) return `${hours}h`;
        const days = Math.floor(hours / 24);
        return `${days}d`;
    };

    return (
        <button
            onClick={() => onSelect(prompt)}
            className={`group w-full text-left px-3 py-2.5 rounded-xl transition-all duration-200 relative ${isActive
                    ? 'bg-brand-50 dark:bg-brand-500/15 text-brand-700 dark:text-brand-300 shadow-sm dark:shadow-none'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100/80 dark:hover:bg-white/[0.06]'
                }`}
        >
            <div className="flex items-center gap-2.5">
                {/* Icon */}
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${isActive
                        ? 'bg-brand-100 dark:bg-brand-500/20 text-brand-600 dark:text-brand-400'
                        : 'bg-gray-100 dark:bg-white/[0.06] text-gray-400 group-hover:bg-gray-200 dark:group-hover:bg-white/10 group-hover:text-gray-500 dark:group-hover:text-gray-300'
                    }`}>
                    <Zap size={13} />
                </div>

                <div className="flex-1 min-w-0">
                    <div className={`text-[13px] font-medium truncate leading-tight ${isActive
                            ? 'text-brand-700 dark:text-brand-300'
                            : 'text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white'
                        }`}>
                        {prompt.goal}
                    </div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                        <span className={`text-[10px] font-medium ${isActive ? 'text-brand-500 dark:text-brand-400' : 'text-gray-400 dark:text-gray-500'
                            }`}>
                            {prompt.targetAI}
                        </span>
                        <span className="text-[10px] text-gray-300 dark:text-gray-600">·</span>
                        <span className="text-[10px] text-gray-400 dark:text-gray-500">
                            {timeAgo(prompt.createdAt)}
                        </span>
                    </div>
                </div>

                {/* Delete */}
                <div
                    role="button"
                    tabIndex={0}
                    onClick={(e) => { e.stopPropagation(); onDelete(prompt); }}
                    onKeyDown={(e) => { if (e.key === 'Enter') { e.stopPropagation(); onDelete(prompt); } }}
                    className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-gray-400
                     hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all shrink-0"
                >
                    <Trash2 size={13} />
                </div>
            </div>
        </button>
    );
}
