import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { generateQuiz } from '../services/quizGenerator';
import { CheckCircle2, XCircle, ChevronRight, Clock } from 'lucide-react';

const QuizCard = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const topic = searchParams.get('topic') || 'General';
    const difficulty = searchParams.get('difficulty') || 'Beginner';

    const [questions, setQuestions] = useState([]);
    const [currentQIndex, setCurrentQIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const [selectedOption, setSelectedOption] = useState(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [score, setScore] = useState(0);

    useEffect(() => {
        const fetchQuiz = async () => {
            try {
                // Get API Key from Env or you could add a fallback/input in UI
                const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
                if (!apiKey) {
                    console.error("No API Key found");
                    // In a real app, handle this gracefully
                }
                const data = await generateQuiz(topic, difficulty, apiKey);
                setQuestions(data);
            } catch (err) {
                console.error("Failed to load quiz", err);
            } finally {
                setLoading(false);
            }
        };
        fetchQuiz();
    }, [topic, difficulty]);

    const handleOptionClick = (index) => {
        if (isAnswered) return;
        setSelectedOption(index);
        setIsAnswered(true);

        if (index === questions[currentQIndex].correctIndex) {
            setScore(s => s + 1);
        }
    };

    const handleNext = () => {
        if (currentQIndex < questions.length - 1) {
            setCurrentQIndex(prev => prev + 1);
            setSelectedOption(null);
            setIsAnswered(false);
        } else {
            // Finish
            navigate('/results', { state: { score, total: questions.length, topic } });
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
                <div className="w-12 h-12 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-teal-600 animate-pulse font-medium">Generating your {topic} quiz...</p>
            </div>
        );
    }

    const currentQ = questions[currentQIndex];

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            {/* Header / Progress */}
            <div className="glass-panel p-4 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-slate-500 text-sm font-medium">Question</span>
                    <span className="text-xl font-bold text-slate-900">{currentQIndex + 1}<span className="text-slate-400 text-base">/{questions.length}</span></span>
                </div>
                <div className="flex items-center gap-2 text-teal-700 bg-teal-50 px-3 py-1 rounded-lg border border-teal-100">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm font-mono font-medium">Mock Timer</span>
                </div>
            </div>

            {/* Question Card */}
            <div className="glass-panel p-6 md:p-8 rounded-2xl space-y-8 bg-white">
                <h2 className="text-2xl font-bold text-slate-900 leading-tight">{currentQ.question}</h2>

                <div className="space-y-3">
                    {currentQ.options.map((option, idx) => {
                        let statusClass = "border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-slate-700";

                        if (isAnswered) {
                            if (idx === currentQ.correctIndex) {
                                statusClass = "border-teal-500 bg-teal-50 text-teal-900 font-medium";
                            } else if (idx === selectedOption) {
                                statusClass = "border-red-500 bg-red-50 text-red-900";
                            } else {
                                statusClass = "opacity-50 border-slate-200";
                            }
                        } else if (selectedOption === idx) {
                            statusClass = "border-teal-500 bg-teal-50";
                        }

                        return (
                            <button
                                key={idx}
                                onClick={() => handleOptionClick(idx)}
                                disabled={isAnswered}
                                className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between group ${statusClass}`}
                            >
                                <span>{option}</span>
                                {isAnswered && idx === currentQ.correctIndex && <CheckCircle2 className="w-5 h-5 text-teal-600" />}
                                {isAnswered && idx === selectedOption && idx !== currentQ.correctIndex && <XCircle className="w-5 h-5 text-red-500" />}
                            </button>
                        );
                    })}
                </div>

                {isAnswered && (
                    <div className="bg-slate-50 rounded-xl p-4 border-l-4 border-teal-500 animate-fade-in">
                        <p className="text-sm text-slate-500 mb-1 font-semibold">Explanation:</p>
                        <p className="text-slate-800">{currentQ.explanation}</p>
                    </div>
                )}

                <div className="flex justify-end pt-4">
                    <button
                        onClick={handleNext}
                        disabled={!isAnswered}
                        className={`btn-primary flex items-center gap-2 ${!isAnswered ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        {currentQIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default QuizCard;
