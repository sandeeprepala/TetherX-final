import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, CheckCircle2, Stethoscope } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../services/api';

const QUICK_PROMPTS = [
    "Suggest a workflow for a 45yo male with acute appendicitis symptoms",
    "Chest pain differential diagnosis and investigation protocol",
    "Pediatric fever — when to escalate to ICU?",
    "Surgical clearance checklist for elective procedure",
];

const AIAssistant = () => {
    const [input, setInput] = useState('');
    const [responses, setResponses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [responses, loading]);

    const sendMessage = async (msg) => {
        const query = msg || input.trim();
        if (!query) return;
        setInput('');
        setLoading(true);
        setError('');
        try {
            const res = await api.post('/ai/chat', { message: query });
            setResponses(prev => [...prev, { query, suggestion: res.data.reply, timestamp: new Date().toLocaleTimeString() }]);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to get AI response. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleGenerate = (e) => {
        e.preventDefault();
        sendMessage();
    };

    return (
    <div className="min-h-screen flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-4xl h-[80vh] flex flex-col glass-card border-slate-700/50 rounded-2xl overflow-hidden relative shadow-2xl">
            
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 blur-[80px] rounded-full pointer-events-none z-0" />

            {/* Header */}
            <div className="h-20 border-b border-slate-700/50 bg-slate-900/60 p-6 flex justify-between items-center z-10 shrink-0">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center">
                        <Bot className="w-5 h-5 text-teal-400" />
                    </div>

                    <div>
                        <h2 className="font-bold text-lg text-slate-100">
                            MedFlow Copilot
                        </h2>

                        <p className="text-xs text-teal-400/70 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse inline-block" />
                            Powered by Gemini AI · Medical Queries Only
                        </p>
                    </div>
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 z-10 relative">

                {responses.length === 0 && !loading && (
                    <div className="h-full flex flex-col items-center justify-center text-center opacity-60">
                        <Stethoscope className="w-16 h-16 text-teal-500 mb-4" />

                        <p className="text-lg font-medium text-slate-300">
                            MedFlow Copilot Ready
                        </p>

                        <p className="text-sm text-slate-500 max-w-sm mt-2">
                            Ask a clinical question, request a workflow suggestion, or describe a patient case.
                        </p>
                    </div>
                )}

                {responses.map((res, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4 pb-4"
                    >
                        {/* User Query */}
                        <div className="flex justify-end">
                            <div className="max-w-[70%] bg-blue-600 font-light text-slate-100 p-4 rounded-[20px] rounded-tr-[4px] shadow-md text-sm">
                                {res.query}
                            </div>
                        </div>

                        {/* AI Response */}
                        <div className="flex justify-start items-end gap-3">
                            <div className="w-8 h-8 rounded-full bg-teal-500 flex justify-center items-center shrink-0 mb-1">
                                <Bot className="w-4 h-4 text-white" />
                            </div>

                            <div className="max-w-[80%] bg-slate-800/80 border border-teal-500/30 font-light text-teal-50 p-5 rounded-[20px] rounded-tl-[4px] shadow-[0_0_15px_rgba(20,184,166,0.1)] text-sm leading-relaxed whitespace-pre-wrap relative group">
                                {res.suggestion}

                                <div className="absolute -bottom-10 right-0 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-teal-500 hover:bg-teal-400 transition-colors rounded shadow-lg shadow-teal-500/20">
                                        <CheckCircle2 className="w-3.5 h-3.5" />
                                        Noted
                                    </button>
                                </div>
                            </div>
                        </div>

                        <p className="text-[10px] text-slate-600 pl-11">
                            {res.timestamp}
                        </p>
                    </motion.div>
                ))}

                {loading && (
                    <div className="flex justify-start items-center gap-3 mt-4">
                        <div className="w-8 h-8 rounded-full bg-teal-500/50 flex justify-center items-center shrink-0 animate-pulse">
                            <Bot className="w-4 h-4 text-white" />
                        </div>

                        <div className="px-4 py-3 bg-slate-800/50 rounded-2xl rounded-tl-sm w-24">
                            <div className="flex space-x-1.5">
                                <div className="h-2 w-2 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                                <div className="h-2 w-2 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                                <div className="h-2 w-2 bg-slate-500 rounded-full animate-bounce" />
                            </div>
                        </div>
                    </div>
                )}

                {error && (
                    <div className="p-3 rounded-xl text-sm bg-red-500/10 text-red-400 border border-red-500/20">
                        {error}
                    </div>
                )}

                <div ref={bottomRef} />
            </div>

            {/* Input Area */}
            <div className="p-6 bg-slate-900/80 border-t border-slate-700/50 z-10 shrink-0">
                <form onSubmit={handleGenerate} className="relative flex items-center mb-3">

                    <input
                        type="text"
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        placeholder="Describe a clinical scenario or ask a medical question..."
                        className="w-full bg-slate-800/80 border border-slate-700/80 focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/50 rounded-xl py-4 pl-5 pr-14 transition-all text-sm font-light text-slate-200 outline-none shadow-inner"
                    />

                    <button
                        type="submit"
                        disabled={!input || loading}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-gradient-to-r from-teal-500 to-blue-600 rounded-lg text-white hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_4px_10px_rgba(20,184,166,0.3)]"
                    >
                        <Send className="w-4 h-4" />
                    </button>
                </form>

                <div className="flex gap-2 flex-wrap">
                    {QUICK_PROMPTS.map((p, i) => (
                        <button
                            key={i}
                            onClick={() => sendMessage(p)}
                            disabled={loading}
                            className="cursor-pointer hover:text-teal-400 hover:border-teal-500/40 transition-colors border border-slate-700/60 px-3 py-1 rounded-full bg-slate-800/40 text-xs text-slate-500 font-medium disabled:opacity-40"
                        >
                            {p.length > 40 ? p.slice(0, 40) + '…' : p}
                        </button>
                    ))}
                </div>
            </div>

        </div>
    </div>
);
};

export default AIAssistant;
