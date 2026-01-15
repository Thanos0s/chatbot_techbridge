import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Code, Terminal, Layers } from 'lucide-react';

const QuizForm = () => {
    const navigate = useNavigate();
    const [topic, setTopic] = useState('');
    const [difficulty, setDifficulty] = useState('Beginner');
    const [loading, setLoading] = useState(false);

    const topics = [
        { id: 'react', name: 'React', icon: Code, color: 'text-blue-500' },
        { id: 'python', name: 'Python', icon: Terminal, color: 'text-yellow-500' },
        { id: 'ml', name: 'Machine Learning', icon: Layers, color: 'text-purple-500' },
        { id: 'custom', name: 'Custom Topic', icon: BookOpen, color: 'text-teal-600' },
    ];

    const handleStart = async (e) => {
        e.preventDefault();
        if (!topic) return;

        setLoading(true);
        try {
            navigate(`/quiz?topic=${encodeURIComponent(topic)}&difficulty=${difficulty}`);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8 animate-fade-in-up">
            <div className="text-center space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
                    Master Your Skills
                </h1>
                <p className="text-slate-500 text-lg">
                    Generate AI-powered quizzes tailored to your learning goals.
                </p>
            </div>

            <div className="glass-panel p-8 space-y-8 bg-white border border-slate-200">
                <div className="grid grid-cols-2 gap-4">
                    {topics.map((t) => (
                        <button
                            key={t.id}
                            onClick={() => setTopic(t.name)}
                            className={`p-4 rounded-xl border transition-all duration-200 flex flex-col items-center gap-2
                                ${topic === t.name
                                    ? 'bg-teal-50 border-teal-500 text-teal-900 shadow-sm ring-1 ring-teal-500'
                                    : 'bg-white border-slate-200 hover:border-teal-300 hover:bg-slate-50 text-slate-600'
                                }`}
                        >
                            <t.icon className={`w-8 h-8 ${t.color}`} />
                            <span className="font-medium">{t.name}</span>
                        </button>
                    ))}
                </div>

                <div className="space-y-5 pt-4 border-t border-slate-100">
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Topic</label>
                        <input
                            type="text"
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            placeholder="e.g. Advanced TypeScript Patterns"
                            className="input-field"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Difficulty</label>
                        <div className="flex gap-2">
                            {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
                                <button
                                    key={level}
                                    onClick={() => setDifficulty(level)}
                                    className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium border transition-all
                                        ${difficulty === level
                                            ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                                        }`}
                                >
                                    {level}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={handleStart}
                        disabled={!topic || loading}
                        className={`w-full btn-primary mt-6 flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-wait' : ''}`}
                    >
                        {loading ? 'Generating Quiz...' : 'Start Quiz'}
                        {!loading && <Layers className="w-4 h-4" />}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default QuizForm;
