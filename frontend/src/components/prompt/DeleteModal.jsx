import { useState } from 'react';
import { X, AlertTriangle } from 'lucide-react';

export default function DeleteModal({ isOpen, onClose, onConfirm, promptGoal }) {
    const [deleting, setDeleting] = useState(false);

    if (!isOpen) return null;

    const handleConfirm = async () => {
        setDeleting(true);
        await onConfirm();
        setDeleting(false);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm animate-fade-in"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-white/10 shadow-2xl w-full max-w-md p-6 animate-fade-in-up">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-1.5 rounded-xl text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                >
                    <X size={16} />
                </button>

                <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-2xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 flex items-center justify-center shrink-0">
                        <AlertTriangle size={18} className="text-red-500 dark:text-red-400" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-1">Delete Prompt</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                            Are you sure you want to delete{' '}
                            <span className="font-medium text-gray-700 dark:text-gray-300">
                                &ldquo;{promptGoal?.length > 60 ? promptGoal.slice(0, 60) + '…' : promptGoal}&rdquo;
                            </span>
                            ? This action cannot be undone.
                        </p>
                    </div>
                </div>

                <div className="flex justify-end gap-3 mt-6">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 rounded-xl text-sm font-medium
                       text-gray-600 dark:text-gray-400
                       bg-gray-100 dark:bg-white/[0.05]
                       border border-gray-200 dark:border-white/[0.08]
                       hover:bg-gray-200 dark:hover:bg-white/10 transition-all"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleConfirm}
                        disabled={deleting}
                        className="px-4 py-2 rounded-xl text-sm font-medium text-white
                       bg-red-500 hover:bg-red-600 transition-all
                       disabled:opacity-50"
                    >
                        {deleting ? <span className="spinner !w-4 !h-4" /> : 'Delete'}
                    </button>
                </div>
            </div>
        </div>
    );
}
