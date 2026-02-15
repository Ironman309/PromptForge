import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const features = [
    {
        icon: '🎯',
        title: 'Smart Prompt Builder',
        desc: 'Define your goal, target AI, tone, and output format — we craft the perfect prompt.',
    },
    {
        icon: '⚡',
        title: 'AI Enhancement Engine',
        desc: 'Automatically adds role instructions, structure, formatting rules, and examples.',
    },
    {
        icon: '🧠',
        title: 'Advanced Mode',
        desc: 'Enable few-shot examples, chain-of-thought reasoning, and system/user prompt separation.',
    },
    {
        icon: '📜',
        title: 'Prompt History',
        desc: 'Save, edit, delete, and copy previous prompts. Your prompt library, always available.',
    },
    {
        icon: '🌗',
        title: 'Dark Mode',
        desc: 'Beautiful dark and light themes that adapt to your preference.',
    },
    {
        icon: '🔒',
        title: 'Secure & Private',
        desc: 'JWT-based authentication keeps your prompts safe and private.',
    },
];

export default function Landing() {
    const { isAuthenticated, loading } = useAuth();

    if (!loading && isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative overflow-hidden">
                {/* Background decorations */}
                <div className="absolute inset-0 -z-10">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-br from-brand-400/20 via-purple-400/10 to-pink-400/20 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gradient-to-tl from-brand-500/10 to-transparent rounded-full blur-3xl" />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
                    <div className="text-center animate-fade-in">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/50 border border-brand-200 dark:border-brand-800 text-brand-700 dark:text-brand-300 text-sm font-medium mb-8">
                            <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
                            AI-Powered Prompt Engineering
                        </div>

                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6">
                            Craft Perfect Prompts
                            <br />
                            <span className="gradient-text">with PromptForge</span>
                        </h1>

                        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-10 leading-relaxed">
                            Stop guessing. Generate high-quality, structured prompts optimized
                            for ChatGPT, Claude, Gemini, and more — in seconds.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link to="/register" className="btn-primary text-base !px-8 !py-4 animate-pulse-glow">
                                Get Started — It&apos;s Free
                            </Link>
                            <Link to="/login" className="btn-secondary text-base !px-8 !py-4">
                                Log in →
                            </Link>
                        </div>
                    </div>

                    {/* Prompt preview card */}
                    <div className="mt-20 max-w-3xl mx-auto animate-slide-up">
                        <div className="card p-6 sm:p-8 relative overflow-hidden">
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-500 via-purple-500 to-pink-500" />
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-3 h-3 rounded-full bg-red-400" />
                                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                                <div className="w-3 h-3 rounded-full bg-green-400" />
                                <span className="ml-2 text-xs text-gray-400 font-mono">Generated Prompt</span>
                            </div>
                            <pre className="text-sm text-gray-700 dark:text-gray-300 font-mono whitespace-pre-wrap leading-relaxed">
                                {`You are an expert React developer and technical writer.

Goal: Create a comprehensive guide to React hooks.

Instructions:
- Write in a technical yet approachable tone
- Include code examples for each hook
- Explain common pitfalls and best practices
- Structure with clear headings and sections

Output Format: A well-structured technical article
with code blocks, explanations, and practical examples.`}
                            </pre>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-gray-50/50 dark:bg-gray-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                            Everything You Need to <span className="gradient-text">Engineer Better Prompts</span>
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
                            Powerful features designed to help you create prompts that get results.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((f, i) => (
                            <div
                                key={i}
                                className="card p-6 hover:-translate-y-1 transition-transform duration-300"
                            >
                                <div className="text-3xl mb-4">{f.icon}</div>
                                <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                                    {f.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                        Ready to Forge Your First Prompt?
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
                        Join thousands of AI enthusiasts, developers, and writers who use
                        PromptForge to unlock the full potential of AI.
                    </p>
                    <Link to="/register" className="btn-primary text-base !px-10 !py-4">
                        Create Your Account
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-gray-200 dark:border-gray-800 py-8">
                <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500 dark:text-gray-400">
                    <span>© 2026 PromptForge. All rights reserved.</span>
                    <span>Built with ❤️ for the AI community</span>
                </div>
            </footer>
        </div>
    );
}
