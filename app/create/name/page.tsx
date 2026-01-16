'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useWorkbookStore } from '@/store/useWorkbookStore';
import { englishToKorean } from '@/lib/hangul';
import { PageTransition } from '@/components/PageTransition';

export default function NameInputPage() {
    const router = useRouter();
    const { inputName, setInputName, setKoreanResult } = useWorkbookStore();
    const [localName, setLocalName] = useState(inputName);
    const [koreanPreview, setKoreanPreview] = useState('');
    const [romanization, setRomanization] = useState('');

    useEffect(() => {
        if (localName.trim()) {
            const result = englishToKorean(localName);
            setKoreanPreview(result.korean);
            setRomanization(result.romanization);
        } else {
            setKoreanPreview('');
            setRomanization('');
        }
    }, [localName]);

    const handleSubmit = () => {
        if (localName.trim() && koreanPreview) {
            setInputName(localName);
            setKoreanResult(koreanPreview, romanization);
            router.push('/preview');
        }
    };

    return (
        <PageTransition>
            <main className="min-h-screen flex flex-col relative overflow-hidden">
                {/* Ambient Background Effects */}
                <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                    <div className="ambient-light ambient-light-purple absolute top-[-10%] left-[-10%]" />
                    <div className="ambient-light ambient-light-pink absolute bottom-[10%] right-[-5%]" />
                </div>

                {/* Header */}
                <header className="relative z-20 flex items-center justify-between px-6 py-5 md:px-12 max-w-[1280px] mx-auto w-full">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="w-8 h-8 flex items-center justify-center text-purple-400">
                            <span className="text-2xl">韓</span>
                        </div>
                        <span className="text-white text-xl font-bold">HangeulMe</span>
                    </Link>
                    {/* Step Indicator */}
                    <div className="flex items-center gap-2 bg-white/5 rounded-full px-4 py-1.5 border border-white/5">
                        <span className="text-xs font-bold text-white uppercase tracking-wider">Step 1</span>
                        <span className="text-xs text-white/40 font-medium">of 2</span>
                    </div>
                    <button className="w-10 h-10 cursor-pointer flex items-center justify-center rounded-full bg-white/5 text-white hover:bg-white/10 transition-colors">
                        <span className="text-lg">?</span>
                    </button>
                </header>

                {/* Main Content */}
                <section className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-8 max-w-[960px] mx-auto w-full">
                    {/* Progress Bar */}
                    <div className="w-full max-w-md flex flex-col gap-2 mb-10">
                        <div className="flex justify-between items-end px-1">
                            <p className="text-white text-sm font-medium opacity-80">Name Entry</p>
                            <p className="text-purple-400 text-xs font-bold md:hidden">1/2</p>
                        </div>
                        <div className="progress-bar">
                            <div className="progress-bar-fill w-1/2"></div>
                        </div>
                    </div>

                    {/* Heading */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-center mb-10 max-w-2xl"
                    >
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-br from-white to-white/60">
                            Let&apos;s start with your name
                        </h1>
                        <p className="text-slate-400 text-lg">
                            Enter your English name below to see it transformed into Hangeul immediately.
                        </p>
                    </motion.div>

                    {/* Main Input Area */}
                    <div className="w-full max-w-[580px] flex flex-col gap-8 relative z-20">
                        {/* Large Input Field */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="relative group decor-corners"
                        >
                            <input
                                type="text"
                                value={localName}
                                onChange={(e) => setLocalName(e.target.value)}
                                placeholder="e.g., Sarah"
                                className="input-large"
                                maxLength={20}
                                autoFocus
                            />
                        </motion.div>

                        {/* Live Preview Card */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={koreanPreview || 'empty'}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.3 }}
                                className="glass-panel rounded-2xl p-1 overflow-hidden"
                            >
                                <div className="relative bg-gradient-to-b from-white/5 to-transparent rounded-xl p-6 md:p-8 flex flex-col items-center justify-center min-h-[180px]">
                                    {/* Live Indicator */}
                                    <div className="absolute top-4 left-4 live-indicator">
                                        <div className="live-indicator-dot"></div>
                                        <span className="text-[10px] uppercase tracking-widest font-bold text-white/40">Live Preview</span>
                                    </div>

                                    {/* Korean Output */}
                                    {koreanPreview ? (
                                        <div className="flex flex-col items-center gap-2 mt-2">
                                            <h2 className="text-6xl md:text-7xl font-bold text-white tracking-tight korean-text-glow">
                                                {koreanPreview}
                                            </h2>
                                            <div className="h-px w-12 bg-white/20 my-2"></div>
                                            <p className="text-xl md:text-2xl text-pink-400 font-medium tracking-wide">
                                                {romanization}
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center gap-2 opacity-30">
                                            <span className="text-4xl text-white/50">한글</span>
                                            <span className="text-sm text-white/30">Your Korean name will appear here</span>
                                        </div>
                                    )}

                                    {/* Audio Button */}
                                    {koreanPreview && (
                                        <button className="absolute bottom-4 right-4 p-2 rounded-full hover:bg-white/10 text-white/50 hover:text-white transition-colors">
                                            <span className="text-xl">🔊</span>
                                        </button>
                                    )}
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Navigation Actions */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="flex items-center justify-between gap-4 mt-4"
                        >
                            <Link
                                href="/create"
                                className="flex items-center gap-2 px-6 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors font-medium"
                            >
                                <span>←</span>
                                <span>Back</span>
                            </Link>
                            <button
                                onClick={handleSubmit}
                                disabled={!koreanPreview}
                                className={`flex-1 flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition-all ${koreanPreview
                                        ? 'neon-gradient text-white shadow-[0_4px_20px_rgba(124,59,237,0.4)] hover:scale-[1.02] active:scale-[0.98]'
                                        : 'bg-white/5 text-white/30 cursor-not-allowed'
                                    }`}
                            >
                                <span>Convert</span>
                                <span>→</span>
                            </button>
                        </motion.div>

                        {/* Tip */}
                        <p className="text-center text-sm text-slate-500 mt-4">
                            💡 Tip: We convert your name phonetically into Korean!
                        </p>
                    </div>
                </section>

                {/* Decorative Grid Footer */}
                <div
                    className="fixed bottom-0 left-0 w-full h-[30vh] pointer-events-none opacity-10 z-0 grid-overlay"
                    style={{ perspective: '500px', transform: 'rotateX(60deg) translateY(100px)' }}
                />
            </main>
        </PageTransition>
    );
}
