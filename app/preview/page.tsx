'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { useWorkbookStore } from '@/store/useWorkbookStore';
import { splitToSyllables, decomposeBySyllable } from '@/lib/hangul';
import { PageTransition } from '@/components/PageTransition';

export default function PreviewPage() {
    const router = useRouter();
    const { koreanText, romanization, inputName } = useWorkbookStore();
    const printRef = useRef<HTMLDivElement>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    // If no Korean text, redirect back
    if (!koreanText) {
        return (
            <main className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
                <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                    <div className="ambient-light ambient-light-purple absolute top-[20%] right-[-15%]" />
                </div>
                <div className="text-center relative z-10">
                    <h1 className="text-2xl font-bold mb-4">No content to preview</h1>
                    <Link href="/create" className="btn-primary inline-block">
                        Start Over
                    </Link>
                </div>
            </main>
        );
    }

    const syllables = splitToSyllables(koreanText);
    const jamoGroups = decomposeBySyllable(koreanText);

    // Grid Configuration
    const columnsPerRow = 6;

    // Generate practice rows: More rows for a full page
    const practiceRows = [
        { type: 'trace', opacity: 0.2, label: 'Trace' },
        { type: 'trace', opacity: 0.1, label: 'Trace' },
        { type: 'empty', opacity: 0, label: 'Practice' },
        { type: 'empty', opacity: 0, label: 'Practice' },
        { type: 'empty', opacity: 0, label: 'Practice' },
        { type: 'empty', opacity: 0, label: 'Practice' },
        { type: 'empty', opacity: 0, label: 'Practice' },
        { type: 'empty', opacity: 0, label: 'Practice' },
    ];

    const handleDownloadFree = async () => {
        if (!printRef.current) return;

        try {
            setIsGenerating(true);
            const element = printRef.current;

            // Wait a moment for layout to stabilize if needed
            await new Promise(resolve => setTimeout(resolve, 500));

            const canvas = await html2canvas(element, {
                scale: 2,
                useCORS: true,
                logging: true,
                backgroundColor: '#ffffff',
                windowWidth: 210 * 3.7795275591, // A4 width in pixels approx
                windowHeight: 297 * 3.7795275591 // A4 height in pixels approx
            });

            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });

            const imgWidth = 210;
            const pageHeight = 297;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;

            pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
            pdf.save(`HangeulMe_${inputName || 'Workbook'}.pdf`);

        } catch (error) {
            console.error('PDF Generation failed', error);
            alert(`Failed to generate PDF. Error: ${(error as Error).message}`);
        } finally {
            setIsGenerating(false);
        }
    };

    const handleUpgrade = () => {
        router.push('/pricing');
    };

    return (
        <PageTransition>
            <main className="min-h-screen flex flex-col relative overflow-hidden">
                {/* Ambient Background Effects */}
                <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                    <div className="ambient-light ambient-light-purple absolute top-[-10%] right-[-10%]" />
                    <div className="ambient-light ambient-light-pink absolute bottom-[20%] left-[-10%]" />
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
                        <span className="text-xs font-bold text-white uppercase tracking-wider">Preview</span>
                    </div>
                </header>

                {/* Preview Content (Screen) */}
                <section className="relative z-10 flex-1 flex flex-col items-center px-6 py-8 md:px-12">
                    <div className="max-w-2xl mx-auto w-full">
                        {/* Interactive Workbook Preview */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="glass-card p-8 mb-6 relative overflow-hidden"
                        >
                            <div className="text-center mb-8">
                                <h1 className="text-4xl md:text-5xl font-bold mb-2 neon-gradient-text korean-text-glow">
                                    {koreanText}
                                </h1>
                                <p className="text-xl text-slate-400 font-medium">{romanization}</p>
                            </div>

                            {/* Enhanced Grid Preview (Screen Version) */}
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Practice Grid Preview</span>
                                </div>

                                {/* Syllable Row */}
                                <div className="grid grid-cols-6 gap-2">
                                    {syllables.map((char, i) => (
                                        <div key={`s-${i}`} className="writing-grid-cell rounded-lg border border-slate-600 bg-white/5 relative">
                                            {/* Note: writing-grid-cell guidelines are red, might clash with dark mode. 
                                                Overriding for screen preview to be subtle */}
                                            <style jsx>{`
                                                .writing-grid-cell::before, .writing-grid-cell::after {
                                                    border-color: rgba(255, 255, 255, 0.1) !important;
                                                }
                                            `}</style>
                                            <span className="grid-char text-3xl md:text-4xl text-white">{char}</span>
                                        </div>
                                    ))}
                                    {/* Empty fillers */}
                                    {Array(Math.max(0, columnsPerRow - syllables.length)).fill(null).map((_, i) => (
                                        <div key={`e-${i}`} className="writing-grid-cell rounded-lg border border-slate-700 bg-white/5 opacity-30"></div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* Action Buttons */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <button
                                onClick={handleDownloadFree}
                                disabled={isGenerating}
                                className="group relative overflow-hidden py-4 px-6 rounded-xl font-bold border border-slate-600 text-slate-300 hover:bg-white/5 hover:border-slate-500 transition-all"
                            >
                                <span className={`flex items-center justify-center gap-2 ${isGenerating ? 'opacity-0' : 'opacity-100'}`}>
                                    <span>📥</span>
                                    Download PDF
                                </span>
                                {isGenerating && (
                                    <div className="absolute inset-0 flex items-center justify-center gap-2 bg-slate-800">
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        <span>Generating...</span>
                                    </div>
                                )}
                            </button>
                            <button
                                onClick={handleUpgrade}
                                className="neon-gradient py-4 px-6 rounded-xl font-bold text-white shadow-[0_4px_20px_rgba(124,59,237,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all"
                            >
                                ⭐ Upgrade to Premium
                            </button>
                        </div>
                    </div>
                </section>

                {/* HIDDEN PRINT CONTAINER (A4 Layout) - Using strict HEX colors for html2canvas compatibility */}
                <div
                    ref={printRef}
                    className="print-container"
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: '-1000vw',
                        zIndex: -50,
                        backgroundColor: '#ffffff', // Explicit HEX
                        color: '#000000', // Explicit HEX
                        fontFamily: 'sans-serif',
                        width: '210mm',
                        minHeight: '297mm',
                        padding: '20mm'
                    }}
                >
                    {/* Header */}
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-end',
                        borderBottom: '2px solid #1e293b',
                        paddingBottom: '16px',
                        marginBottom: '32px'
                    }}>
                        <div>
                            <h1 style={{ fontSize: '36px', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0' }}>한글 쓰기 연습</h1>
                            <p style={{ color: '#64748b', fontSize: '16px', margin: 0 }}>Korean Writing Practice</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <p style={{ fontSize: '20px', fontWeight: 700, color: '#7c3aed', margin: 0 }}>{inputName}</p>
                            <p style={{ fontSize: '14px', color: '#94a3b8', margin: 0 }}>{new Date().toLocaleDateString()}</p>
                        </div>
                    </div>

                    {/* Main Character Showcase */}
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '16px',
                        marginBottom: '40px',
                        padding: '24px',
                        backgroundColor: '#f8fafc',
                        borderRadius: '16px',
                        border: '1px solid #e2e8f0'
                    }}>
                        {syllables.map((char, i) => (
                            <div key={i} style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '60px', fontWeight: 900, marginBottom: '8px', color: '#0f172a' }}>{char}</div>
                                <div style={{ fontSize: '14px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{jamoGroups[i]?.join('+')}</div>
                            </div>
                        ))}
                    </div>

                    {/* Writing Grid */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {/* 1. Header Row (Original) */}
                        <div style={{ display: 'flex', width: 'fit-content', margin: '0 auto', borderLeft: '1px solid #0f172a', borderTop: '1px solid #0f172a' }}>
                            {/* Label */}
                            <div style={{
                                width: '24mm', height: '24mm',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                backgroundColor: '#f1f5f9',
                                borderRight: '1px solid #0f172a', borderBottom: '1px solid #0f172a',
                                fontWeight: 700, color: '#0f172a'
                            }}>
                                Original
                            </div>
                            {/* Cells */}
                            {syllables.map((char, i) => (
                                <div key={i} style={{
                                    position: 'relative',
                                    width: '24mm', height: '24mm',
                                    backgroundColor: '#ffffff',
                                    borderRight: '1px solid #0f172a', borderBottom: '1px solid #0f172a',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                                }}>
                                    <span style={{ fontSize: '48px', fontWeight: 700, color: '#0f172a', zIndex: 10 }}>{char}</span>
                                    {/* Guidelines */}
                                    <div style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', borderLeft: '1px dashed rgba(239, 68, 68, 0.3)' }}></div>
                                    <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', borderTop: '1px dashed rgba(239, 68, 68, 0.3)' }}></div>
                                </div>
                            ))}
                        </div>

                        {/* 2. Practice Rows */}
                        {practiceRows.map((row, rowIndex) => (
                            <div key={rowIndex} style={{ display: 'flex', width: 'fit-content', margin: '0 auto', borderLeft: '1px solid #cbd5e1', borderTop: '1px solid #cbd5e1' }}>
                                {/* Label */}
                                <div style={{
                                    width: '24mm', height: '24mm',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    backgroundColor: '#ffffff',
                                    borderRight: '1px solid #cbd5e1', borderBottom: '1px solid #cbd5e1',
                                    fontSize: '14px', fontWeight: 500, color: '#94a3b8'
                                }}>
                                    {row.label}
                                </div>
                                {/* Cells */}
                                {syllables.map((char, colIndex) => (
                                    <div key={colIndex} style={{
                                        position: 'relative',
                                        width: '24mm', height: '24mm',
                                        backgroundColor: '#ffffff',
                                        borderRight: '1px solid #cbd5e1', borderBottom: '1px solid #cbd5e1',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                                    }}>
                                        {/* Guidelines: Explicit inline styles for safety */}
                                        <div style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', borderLeft: '1px dashed rgba(239, 68, 68, 0.3)' }}></div>
                                        <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', borderTop: '1px dashed rgba(239, 68, 68, 0.3)' }}></div>

                                        {row.type === 'trace' && (
                                            <span style={{
                                                fontSize: '48px',
                                                color: '#cbd5e1',
                                                zIndex: 10,
                                                opacity: row.opacity + 0.4
                                            }}>
                                                {char}
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>

                    {/* Footer */}
                    <div style={{ position: 'absolute', bottom: '40px', left: 0, right: 0, textAlign: 'center', color: '#94a3b8', fontSize: '14px' }}>
                        <p style={{ margin: 0 }}>Generated by <strong>HangeulMe.com</strong> | Your Name in Korean</p>
                    </div>
                </div>
            </main>
        </PageTransition>
    );
}
