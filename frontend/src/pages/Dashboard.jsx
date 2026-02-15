import { useEffect } from 'react';
import MainLayout from '../components/layout/MainLayout';
import PromptForm from '../components/prompt/PromptForm';
import PromptOutput from '../components/prompt/PromptOutput';
import FloatingControls from '../components/prompt/FloatingControls';
import { usePrompt } from '../context/PromptContext';

export default function Dashboard() {
    const { clearSelection, selectedPrompt, generating } = usePrompt();

    const hasOutput = generating || !!selectedPrompt?.generatedPrompt;

    // Ctrl+N → new prompt
    useEffect(() => {
        const handler = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
                e.preventDefault();
                clearSelection();
            }
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [clearSelection]);

    return (
        <MainLayout>
            {/* Floating controls — top right */}
            <FloatingControls />

            {/* Main content — vertically centered when no output, top-aligned when output exists */}
            <div className={`relative z-10 flex flex-col items-center h-full transition-all duration-500 ease-in-out ${hasOutput ? 'justify-start overflow-y-auto' : 'justify-center'
                }`}>
                <div className={`w-full px-4 sm:px-6 transition-all duration-500 ease-in-out ${hasOutput ? 'max-w-3xl pt-8 pb-12' : 'max-w-2xl'
                    }`}>
                    {/* Welcome text — only when no output */}
                    {!hasOutput && (
                        <div className="text-center mb-8 animate-fade-in">
                            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight mb-3">
                                What can I help you build?
                            </h2>
                            <p className="text-sm text-gray-500 max-w-md mx-auto">
                                Describe your goal and I&apos;ll craft a perfectly optimized prompt for any AI.
                            </p>
                        </div>
                    )}

                    <PromptForm />

                    {/* Output — only rendered when generating or has content */}
                    {hasOutput && <PromptOutput />}

                    {/* Keyboard hint */}
                    <div className="text-center mt-6 animate-fade-in" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
                        <p className="text-[11px] text-gray-400 dark:text-gray-600">
                            <kbd className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-white/[0.06] border border-gray-200 dark:border-white/[0.08] font-mono text-gray-500">Ctrl</kbd>
                            {' + '}
                            <kbd className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-white/[0.06] border border-gray-200 dark:border-white/[0.08] font-mono text-gray-500">N</kbd>
                            {' '}for new prompt · {' '}
                            <kbd className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-white/[0.06] border border-gray-200 dark:border-white/[0.08] font-mono text-gray-500">Enter</kbd>
                            {' '}to generate
                        </p>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
