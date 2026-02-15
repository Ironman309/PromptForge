import { useRef, useEffect, useState } from 'react';
import { Copy, Check, Sparkles } from 'lucide-react';
import { usePrompt } from '../../context/PromptContext';
import { useToast } from '../../context/ToastContext';

export default function PromptOutput() {
    const { selectedPrompt, generating } = usePrompt();
    const toast = useToast();
    const outputRef = useRef(null);
    const [copied, setCopied] = useState(false);

    const promptText = selectedPrompt?.generatedPrompt || '';

    // Auto-scroll on new prompt
    useEffect(() => {
        if (promptText && outputRef.current) {
            outputRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, [promptText]);

    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(promptText);
            setCopied(true);
            toast.success('Copied to clipboard!');
            setTimeout(() => setCopied(false), 2000);
        } catch {
            toast.error('Failed to copy');
        }
    };

    return (
        <div ref={outputRef} className="mt-6 animate-fade-in-up" style={{ animationDelay: '0.1s', animationFillMode: 'both' }}>
            <div className="glass-card overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-200 dark:border-white/[0.06]">
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400">
                        <Sparkles size={14} className="text-brand-500 dark:text-brand-400" />
                        Generated Prompt
                    </div>
                    {promptText && (
                        <button
                            onClick={copyToClipboard}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium
                         text-gray-500 dark:text-gray-400
                         hover:text-gray-900 dark:hover:text-white
                         hover:bg-gray-100 dark:hover:bg-white/10
                         transition-all duration-200"
                        >
                            {copied ? (
                                <>
                                    <Check size={13} className="text-emerald-500 dark:text-emerald-400" />
                                    <span className="text-emerald-500 dark:text-emerald-400">Copied</span>
                                </>
                            ) : (
                                <>
                                    <Copy size={13} />
                                    Copy
                                </>
                            )}
                        </button>
                    )}
                </div>

                {/* Body */}
                <div className="p-5 min-h-[180px] flex">
                    {generating ? (
                        <div className="flex-1 flex items-center justify-center">
                            <div className="text-center">
                                <div className="relative w-10 h-10 mx-auto mb-4">
                                    <div className="absolute inset-0 rounded-full bg-brand-500/20 animate-ping" />
                                    <div className="relative w-10 h-10 rounded-full bg-brand-500/10 flex items-center justify-center">
                                        <Sparkles size={18} className="text-brand-500 dark:text-brand-400 animate-pulse" />
                                    </div>
                                </div>
                                <p className="text-sm text-gray-500">Crafting your perfect prompt…</p>
                            </div>
                        </div>
                    ) : (
                        <pre className="flex-1 text-sm text-gray-700 dark:text-gray-300 font-mono whitespace-pre-wrap leading-relaxed">
                            {promptText}
                        </pre>
                    )}
                </div>
            </div>
        </div>
    );
}
