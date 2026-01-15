import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Trophy, RefreshCw, Home } from 'lucide-react';

const Results = () => {
    const { state } = useLocation();
    const { score = 0, total = 5, topic = 'Quiz' } = state || {};

    const percentage = Math.round((score / total) * 100);

    let message = "Good effort!";
    let color = "text-yellow-600";

    if (percentage >= 80) {
        message = "Outstanding!";
        color = "text-teal-600";
    } else if (percentage < 50) {
        message = "Keep practicing!";
        color = "text-slate-500";
    }

    return (
        <div className="max-w-2xl mx-auto text-center space-y-8 animate-fade-in-up">
            <div className="glass-panel p-10 rounded-3xl space-y-8 relative overflow-hidden bg-white border border-slate-200">
                <div className="mx-auto w-24 h-24 bg-teal-50 rounded-full flex items-center justify-center shadow-sm">
                    <Trophy className="w-12 h-12 text-teal-600" />
                </div>

                <div className="space-y-2">
                    <h2 className={`text-4xl font-bold ${color}`}>{message}</h2>
                    <p className="text-slate-500">You completed the <span className="text-slate-900 font-medium">{topic}</span> quiz</p>
                </div>

                <div className="grid grid-cols-3 gap-4 border-t border-slate-100 pt-8">
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                        <div className="text-sm text-slate-500 font-medium">Score</div>
                        <div className="text-2xl font-bold text-slate-900">{score} / {total}</div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                        <div className="text-sm text-slate-500 font-medium">Accuracy</div>
                        <div className="text-2xl font-bold text-slate-900">{percentage}%</div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                        <div className="text-sm text-slate-500 font-medium">XP Earned</div>
                        <div className="text-2xl font-bold text-teal-600">+{score * 50}</div>
                    </div>
                </div>

                <div className="flex items-center justify-center gap-4 pt-4">
                    <Link to="/" className="btn-secondary flex items-center gap-2">
                        <Home className="w-4 h-4" />
                        Home
                    </Link>
                    <Link to="/" className="btn-primary flex items-center gap-2">
                        <RefreshCw className="w-4 h-4" />
                        Try Another
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Results;
