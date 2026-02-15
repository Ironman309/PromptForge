import { useState, useEffect } from 'react';
import { Send, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { usePrompt } from '../../context/PromptContext';

const AI_OPTIONS = ['ChatGPT', 'Claude', 'Gemini', 'Copilot', 'Mistral', 'Other'];
const TONE_OPTIONS = ['professional', 'casual', 'technical', 'creative', 'academic', 'friendly'];
const FORMAT_OPTIONS = [
    { value: 'code', label: 'Code' },
    { value: 'article', label: 'Article' },
    { value: 'research_paper', label: 'Research Paper' },
    { value: 'email', label: 'Email' },
    { value: 'summary', label: 'Summary' },
    { value: 'instructions', label: 'Instructions' },
    { value: 'other', label: 'Other' },
];

const EMPTY_FORM = {
    goal: '',
    targetAI: 'ChatGPT',
    tone: 'professional',
    outputFormat: 'code',
    constraints: '',
};

const EMPTY_ADVANCED = {
    enabled: false,
    fewShot: false,
    chainOfThought: false,
    systemUserSeparation: false,
};

export default function PromptForm() {
    const { selectedPrompt, editMode, generating, generatePrompt, updatePrompt, clearSelection } = usePrompt();

    const [form, setForm] = useState(EMPTY_FORM);
    const [advanced, setAdvanced] = useState(EMPTY_ADVANCED);
    const [optionsOpen, setOptionsOpen] = useState(false);

    // Sync form with selected prompt
    useEffect(() => {
        if (selectedPrompt && editMode) {
            setForm({
                goal: selectedPrompt.goal || '',
                targetAI: selectedPrompt.targetAI || 'ChatGPT',
                tone: selectedPrompt.tone || 'professional',
                outputFormat: selectedPrompt.outputFormat || 'code',
                constraints: selectedPrompt.constraints || '',
            });
            const adv = selectedPrompt.advancedOptions || {};
            const hasAdvanced = adv.fewShot || adv.chainOfThought || adv.systemUserSeparation;
            setAdvanced({
                enabled: hasAdvanced,
                fewShot: adv.fewShot || false,
                chainOfThought: adv.chainOfThought || false,
                systemUserSeparation: adv.systemUserSeparation || false,
            });
            setOptionsOpen(true);
        } else if (!selectedPrompt) {
            setForm(EMPTY_FORM);
            setAdvanced(EMPTY_ADVANCED);
        }
    }, [selectedPrompt, editMode]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.goal.trim()) return;

        const payload = {
            ...form,
            advancedOptions: advanced.enabled
                ? {
                    fewShot: advanced.fewShot,
                    chainOfThought: advanced.chainOfThought,
                    systemUserSeparation: advanced.systemUserSeparation,
                }
                : {},
        };

        if (editMode && selectedPrompt) {
            await updatePrompt(selectedPrompt._id, payload);
        } else {
            await generatePrompt(payload);
        }
    };

    const update = (key, val) => setForm((p) => ({ ...p, [key]: val }));

    return (
        <form onSubmit={handleSubmit} className="animate-fade-in-up">
            {/* Edit mode banner */}
            {editMode && selectedPrompt && (
                <div className="flex items-center justify-between px-5 py-3 mb-4 rounded-2xl
                        bg-brand-50 dark:bg-brand-500/10 border border-brand-200 dark:border-brand-500/20">
                    <span className="text-sm text-brand-600 dark:text-brand-300 font-medium flex items-center gap-2">
                        <Sparkles size={14} />
                        Editing prompt
                    </span>
                    <button
                        type="button"
                        onClick={clearSelection}
                        className="text-xs text-brand-500 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 font-semibold hover:underline transition-colors"
                    >
                        Cancel
                    </button>
                </div>
            )}

            {/* Main input card */}
            <div className="glass-card-bright focus-glow p-3 transition-all duration-500">
                <div className="flex items-center gap-3">
                    <textarea
                        id="goal"
                        rows={3}
                        className="flex-1 bg-transparent border-0 px-4 py-3
                                   text-gray-900 dark:text-white text-base
                                   placeholder-gray-400 dark:placeholder-gray-500 resize-none
                                   focus:outline-none leading-relaxed"
                        placeholder="Describe what you need — e.g. Create a React hook guide for intermediate developers…"
                        value={form.goal}
                        onChange={(e) => update('goal', e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSubmit(e);
                            }
                        }}
                    />
                    <button
                        type="submit"
                        disabled={generating || !form.goal.trim()}
                        className="p-4 rounded-2xl bg-gradient-to-r from-brand-500 to-brand-600
                                   hover:from-brand-600 hover:to-brand-700
                                   text-white shadow-lg shadow-brand-500/25
                                   disabled:opacity-40 disabled:cursor-not-allowed
                                   transition-all duration-300 hover:shadow-brand-500/40
                                   hover:scale-105 active:scale-95
                                   shrink-0 self-end"
                    >
                        {generating ? (
                            <div className="spinner !w-5 !h-5" />
                        ) : (
                            <Send size={20} />
                        )}
                    </button>
                </div>
            </div>

            {/* Options toggle */}
            <button
                type="button"
                onClick={() => setOptionsOpen((o) => !o)}
                className="flex items-center gap-1.5 mx-auto mt-4 mb-2 px-4 py-1.5
                   text-xs text-gray-500 hover:text-gray-700 dark:hover:text-gray-300
                   transition-colors duration-200"
            >
                {optionsOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                {optionsOpen ? 'Hide options' : 'More options'}
            </button>

            {/* Options panel */}
            {optionsOpen && (
                <div className="glass-card p-5 mt-2 space-y-4 animate-fade-in-up">
                    {/* Row 1: AI + Tone */}
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label htmlFor="targetAI" className="ws-label">Target AI</label>
                            <select id="targetAI" className="ws-select" value={form.targetAI} onChange={(e) => update('targetAI', e.target.value)}>
                                {AI_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="tone" className="ws-label">Tone</label>
                            <select id="tone" className="ws-select" value={form.tone} onChange={(e) => update('tone', e.target.value)}>
                                {TONE_OPTIONS.map((o) => <option key={o} value={o}>{o.charAt(0).toUpperCase() + o.slice(1)}</option>)}
                            </select>
                        </div>
                    </div>

                    {/* Row 2: Format + Constraints */}
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label htmlFor="outputFormat" className="ws-label">Format</label>
                            <select id="outputFormat" className="ws-select" value={form.outputFormat} onChange={(e) => update('outputFormat', e.target.value)}>
                                {FORMAT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="constraints" className="ws-label">Constraints</label>
                            <input
                                id="constraints"
                                type="text"
                                className="ws-input"
                                placeholder="e.g. Max 500 words"
                                value={form.constraints}
                                onChange={(e) => update('constraints', e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Advanced mode */}
                    <div className="border-t border-gray-200 dark:border-white/[0.06] pt-4">
                        <button
                            type="button"
                            onClick={() => setAdvanced((p) => ({ ...p, enabled: !p.enabled }))}
                            className="w-full flex items-center justify-between"
                        >
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Advanced</span>
                                <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400 font-semibold">
                                    PRO
                                </span>
                            </div>
                            <div className={`w-9 h-5 rounded-full transition-colors duration-300 flex items-center px-0.5 ${advanced.enabled ? 'bg-brand-500' : 'bg-gray-300 dark:bg-white/10'
                                }`}>
                                <div className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-300 ${advanced.enabled ? 'translate-x-4' : 'translate-x-0'
                                    }`} />
                            </div>
                        </button>

                        {advanced.enabled && (
                            <div className="mt-3 space-y-2.5 pt-3 border-t border-gray-200 dark:border-white/[0.06] animate-fade-in">
                                {[
                                    { key: 'fewShot', label: 'Few-Shot Examples', desc: 'Include 2-3 examples' },
                                    { key: 'chainOfThought', label: 'Chain-of-Thought', desc: 'Step-by-step reasoning' },
                                    { key: 'systemUserSeparation', label: 'System / User Split', desc: 'Separate prompts' },
                                ].map(({ key, label, desc }) => (
                                    <label key={key} className="flex items-center gap-3 cursor-pointer group">
                                        <input
                                            type="checkbox"
                                            checked={advanced[key]}
                                            onChange={(e) => setAdvanced((p) => ({ ...p, [key]: e.target.checked }))}
                                            className="w-4 h-4 rounded border-gray-300 dark:border-white/20 bg-white dark:bg-white/5 text-brand-500 focus:ring-brand-500/50"
                                        />
                                        <div>
                                            <div className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">{label}</div>
                                            <div className="text-[11px] text-gray-400 dark:text-gray-500">{desc}</div>
                                        </div>
                                    </label>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </form>
    );
}
