import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { BrainCircuit, Sparkles } from 'lucide-react';

const Layout = () => {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 relative">
            <nav className="glass-panel rounded-none border-b border-slate-200 sticky top-0 z-20 bg-white/80 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <Link to="/" className="flex items-center space-x-2 group">
                            <div className="p-2 bg-teal-50 rounded-lg group-hover:bg-teal-100 transition-colors">
                                <BrainCircuit className="w-6 h-6 text-teal-600" />
                            </div>
                            <span className="text-xl font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                                Tech-Bridge Quiz
                            </span>
                        </Link>

                        <div className="flex items-center space-x-4">
                            <div className="px-3 py-1 rounded-full bg-teal-50 border border-teal-100 text-xs font-medium text-teal-700 flex items-center gap-1">
                                <Sparkles className="w-3 h-3" />
                                <span>AI Powered</span>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
