'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useWorkbookStore } from '@/store/useWorkbookStore';
import { PageTransition } from '@/components/PageTransition';

export default function CreatePage() {
    const router = useRouter();
    const { setMode } = useWorkbookStore();

    const handleModeSelect = (mode: 'name' | 'lyrics' | 'custom') => {
        setMode(mode);
        if (mode === 'name') {
            router.push('/create/name');
        } else if (mode === 'lyrics') {
            router.push('/create/lyrics');
        } else {
            router.push('/create/custom');
        }
    };

    const modes = [
        {
            id: 'name' as const,
            icon: '✍️',
            title: 'Your Name',
            desc: 'Write your English name in beautiful Korean characters',
            badge: 'FREE',
            badgeColor: 'bg-green-500/20 text-green-400',
            gradient: 'from-purple-500/10 to-indigo-500/10',
        },
        {
            id: 'lyrics' as const,
            icon: '🎤',
            title: 'K-Pop Lyrics',
            desc: 'Practice with BTS, BLACKPINK, NewJeans & more',
            badge: 'FREE',
            badgeColor: 'bg-green-500/20 text-green-400',
            gradient: 'from-pink-500/10 to-rose-500/10',
        },
        {
            id: 'custom' as const,
            icon: '⭐',
            title: 'Custom Text',
            desc: 'Type anything you want in Korean',
            badge: 'PREMIUM',
            badgeColor: 'bg-purple-500/20 text-purple-400',
            gradient: 'from-fuchsia-500/10 to-purple-500/10',
        },
    ];

    return (
        <PageTransition>
            <main className="min-h-screen flex flex-col relative overflow-hidden">
                {/* Ambient Background Effects */}
                <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                    <div className="ambient-light ambient-light-purple absolute top-[20%] right-[-15%]" />
                    <div className="ambient-light ambient-light-pink absolute bottom-[-10%] left-[-10%]" />
                </div>

                {/* Header */}
                <header className="relative z-20 flex items-center justify-between px-6 py-5 md:px-12">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="w-8 h-8 flex items-center justify-center text-purple-400">
                            <span className="text-2xl">韓</span>
                        </div>
                        <span className="text-white text-xl font-bold">HangeulMe</span>
                    </Link>
                </header>

                {/* Content */}
                <section className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="max-w-xl mx-auto w-full"
                    >
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-center mb-4 bg-clip-text text-transparent bg-gradient-to-br from-white to-white/70">
                            What would you like to write in Korean?
                        </h1>
                        <p className="text-slate-400 text-center mb-12 text-lg">
                            Choose a mode to get started
                        </p>

                        {/* Mode Selection Cards */}
                        <div className="flex flex-col gap-4">
                            {modes.map((mode, idx) => (
                                <motion.button
                                    key={mode.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                                    onClick={() => handleModeSelect(mode.id)}
                                    className="selection-card flex items-start gap-4 text-left w-full group"
                                >
                                    {/* Icon */}
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl bg-gradient-to-br ${mode.gradient} border border-white/10 group-hover:scale-110 transition-transform`}>
                                        {mode.icon}
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-1">
                                            <h3 className="font-bold text-lg text-white">{mode.title}</h3>
                                            <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${mode.badgeColor}`}>
                                                {mode.badge}
                                            </span>
                                        </div>
                                        <p className="text-sm text-slate-400">
                                            {mode.desc}
                                        </p>
                                    </div>

                                    {/* Arrow */}
                                    <div className="text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all text-xl">
                                        →
                                    </div>
                                </motion.button>
                            ))}
                        </div>

                        {/* Back Link */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="mt-8 text-center"
                        >
                            <Link
                                href="/"
                                className="text-slate-500 hover:text-white transition-colors text-sm"
                            >
                                ← Back to home
                            </Link>
                        </motion.div>
                    </motion.div>
                </section>
            </main>
        </PageTransition>
    );
}
