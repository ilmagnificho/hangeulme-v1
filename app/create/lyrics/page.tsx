'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useWorkbookStore, type Artist } from '@/store/useWorkbookStore';
import artistsData from '@/data/artists.json';
import { PageTransition } from '@/components/PageTransition';

export default function LyricsPage() {
    const router = useRouter();
    const {
        selectedArtist,
        selectedSong,
        selectedPhrases,
        setSelectedArtist,
        setSelectedSong,
        togglePhrase,
        setKoreanResult,
        tier,
    } = useWorkbookStore();

    const [artists] = useState<Artist[]>(artistsData.artists as Artist[]);

    const handleArtistChange = (artistId: string) => {
        const artist = artists.find(a => a.id === artistId) || null;
        setSelectedArtist(artist);
    };

    const handleSongChange = (songId: string) => {
        if (!selectedArtist) return;
        const song = selectedArtist.songs.find(s => s.id === songId) || null;
        setSelectedSong(song);
    };

    const handleSubmit = () => {
        if (selectedPhrases.length > 0) {
            const korean = selectedPhrases.map(p => p.korean).join(' ');
            const romanization = selectedPhrases.map(p => p.romanization).join(' ');
            setKoreanResult(korean, romanization);
            router.push('/preview');
        }
    };

    const maxPhrases = tier === 'free' ? 3 : 10;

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
                    <div className="flex items-center gap-2 bg-white/5 rounded-full px-4 py-1.5 border border-white/5">
                        <span className="text-xs font-bold text-white uppercase tracking-wider">Step 1</span>
                        <span className="text-xs text-white/40 font-medium">of 2</span>
                    </div>
                    <div className="w-10" />
                </header>

                {/* Back Button */}
                <div className="relative z-10 px-6 md:px-12 max-w-[1280px] mx-auto w-full">
                    <Link href="/create" className="text-slate-400 hover:text-white transition text-sm flex items-center gap-1">
                        <span>←</span> Back
                    </Link>
                </div>

                {/* Content */}
                <section className="relative z-10 flex-1 flex flex-col px-6 py-8 md:px-12">
                    <div className="max-w-xl mx-auto w-full">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <h1 className="text-3xl md:text-4xl font-black text-center mb-2 bg-clip-text text-transparent bg-gradient-to-br from-white to-white/70">
                                Choose your favorite artist & song
                            </h1>
                            <p className="text-slate-400 text-center mb-8">
                                Select phrases to practice writing
                            </p>
                        </motion.div>

                        {/* Artist Selector */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="mb-4"
                        >
                            <label className="block text-sm text-slate-400 mb-2">🎤 Artist</label>
                            <select
                                value={selectedArtist?.id || ''}
                                onChange={(e) => handleArtistChange(e.target.value)}
                                className="input-field"
                            >
                                <option value="">Select an artist...</option>
                                {artists.map((artist) => (
                                    <option key={artist.id} value={artist.id}>
                                        {artist.name} ({artist.nameKr})
                                    </option>
                                ))}
                            </select>
                        </motion.div>

                        {/* Song Selector */}
                        <AnimatePresence>
                            {selectedArtist && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="mb-6 overflow-hidden"
                                >
                                    <label className="block text-sm text-slate-400 mb-2">🎵 Song</label>
                                    <select
                                        value={selectedSong?.id || ''}
                                        onChange={(e) => handleSongChange(e.target.value)}
                                        className="input-field"
                                    >
                                        <option value="">Select a song...</option>
                                        {selectedArtist.songs.map((song) => (
                                            <option key={song.id} value={song.id}>
                                                {song.title} ({song.titleKr})
                                            </option>
                                        ))}
                                    </select>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Phrase Selector */}
                        <AnimatePresence>
                            {selectedSong && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="mb-6 overflow-hidden"
                                >
                                    <label className="block text-sm text-slate-400 mb-3">
                                        📝 Select phrases to practice (max {maxPhrases})
                                    </label>
                                    <div className="flex flex-col gap-2">
                                        {selectedSong.phrases.map((phrase, idx) => {
                                            const isSelected = selectedPhrases.some(p => p.korean === phrase.korean);
                                            return (
                                                <motion.button
                                                    key={phrase.korean}
                                                    initial={{ opacity: 0, x: -20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                                                    onClick={() => togglePhrase(phrase)}
                                                    className={`phrase-item ${isSelected ? 'selected' : ''}`}
                                                >
                                                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${isSelected
                                                        ? 'bg-purple-500 border-purple-500'
                                                        : 'border-slate-500'
                                                        }`}>
                                                        {isSelected && <span className="text-white text-xs">✓</span>}
                                                    </div>
                                                    <div className="flex-1 text-left">
                                                        <span className="font-medium text-lg text-white">{phrase.korean}</span>
                                                        <span className="text-slate-400 text-sm ml-2">
                                                            ({phrase.romanization})
                                                        </span>
                                                    </div>
                                                    <span className="text-xs text-slate-500">{phrase.meaning}</span>
                                                </motion.button>
                                            );
                                        })}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Selected Count */}
                        {selectedPhrases.length > 0 && (
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-center text-sm text-slate-400 mb-4"
                            >
                                📌 Selected: {selectedPhrases.length} phrase{selectedPhrases.length > 1 ? 's' : ''}
                                {tier === 'free' && ` (Max ${maxPhrases} for free tier)`}
                            </motion.p>
                        )}

                        {/* Submit Button */}
                        <motion.button
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.2 }}
                            onClick={handleSubmit}
                            disabled={selectedPhrases.length === 0}
                            className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${selectedPhrases.length > 0
                                ? 'neon-gradient text-white shadow-[0_4px_20px_rgba(124,59,237,0.4)] hover:scale-[1.02] active:scale-[0.98]'
                                : 'bg-white/5 text-white/30 cursor-not-allowed'
                                }`}
                        >
                            Generate Workbook →
                        </motion.button>
                    </div>
                </section>
            </main>
        </PageTransition>
    );
}
