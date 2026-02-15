import { useState } from 'react';
import Sidebar from './Sidebar';

export default function MainLayout({ children }) {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <div className="flex h-screen overflow-hidden">
            <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />

            {/* Main workspace area — dark gradient */}
            <div className="flex-1 workspace-bg relative h-full overflow-hidden">
                {/* Ambient glow orbs */}
                <div className="ambient-orb w-[500px] h-[500px] bg-brand-500 -top-40 -right-40" />
                <div className="ambient-orb w-[400px] h-[400px] bg-purple-600 bottom-0 left-1/4" />

                {/* Content */}
                <div className="relative z-10 h-full">
                    {children}
                </div>
            </div>
        </div>
    );
}
