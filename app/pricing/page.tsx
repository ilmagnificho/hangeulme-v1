'use client';

import Link from 'next/link';

export default function PricingPage() {
    const handleSelectPlan = (plan: string) => {
        // TODO: Integrate Stripe payment
        alert(`Selected plan: ${plan} - Stripe integration coming soon!`);
    };

    return (
        <main className="min-h-screen flex flex-col">
            {/* Header */}
            <header className="flex items-center justify-between px-6 py-4 md:px-12">
                <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">
                    HangeulMe
                </Link>
            </header>

            {/* Content */}
            <section className="flex-1 flex flex-col items-center px-6 py-12">
                <div className="max-w-4xl mx-auto w-full">
                    <h1 className="text-3xl md:text-4xl font-bold text-center mb-4">
                        Upgrade to Premium
                    </h1>
                    <p className="text-gray-400 text-center mb-12">
                        Get the full Korean writing experience
                    </p>

                    {/* Pricing Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Starter Pack */}
                        <div className="glass-card p-6">
                            <div className="text-center mb-6">
                                <span className="text-3xl">⭐</span>
                                <h3 className="text-xl font-bold mt-2">Starter Pack</h3>
                                <div className="mt-4">
                                    <span className="text-4xl font-bold">$2.99</span>
                                    <span className="text-gray-400 text-sm ml-1">one-time</span>
                                </div>
                            </div>
                            <ul className="space-y-3 mb-6 text-sm">
                                <li className="flex items-center gap-2">
                                    <span className="text-green-400">✓</span>
                                    <span>5-page workbook</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-green-400">✓</span>
                                    <span>High resolution (300 DPI)</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-green-400">✓</span>
                                    <span>No watermark</span>
                                </li>
                                <li className="flex items-center gap-2 text-gray-500">
                                    <span>✗</span>
                                    <span>Stroke order guides</span>
                                </li>
                            </ul>
                            <button
                                onClick={() => handleSelectPlan('starter')}
                                className="w-full py-3 rounded-xl font-semibold border border-primary-500 text-primary-400 hover:bg-primary-500/10 transition"
                            >
                                Select
                            </button>
                        </div>

                        {/* K-Pop Bundle - Featured */}
                        <div className="glass-card p-6 border-2 border-primary-500 relative">
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary-500 text-white text-xs font-bold rounded-full">
                                POPULAR
                            </div>
                            <div className="text-center mb-6">
                                <span className="text-3xl">🎤</span>
                                <h3 className="text-xl font-bold mt-2">K-Pop Bundle</h3>
                                <div className="mt-4">
                                    <span className="text-4xl font-bold">$4.99</span>
                                    <span className="text-gray-400 text-sm ml-1">one-time</span>
                                </div>
                            </div>
                            <ul className="space-y-3 mb-6 text-sm">
                                <li className="flex items-center gap-2">
                                    <span className="text-green-400">✓</span>
                                    <span>10-page lyrics workbook</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-green-400">✓</span>
                                    <span>Stroke order guides</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-green-400">✓</span>
                                    <span>3 songs included</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-green-400">✓</span>
                                    <span>High resolution (300 DPI)</span>
                                </li>
                            </ul>
                            <button
                                onClick={() => handleSelectPlan('kpop')}
                                className="w-full btn-primary py-3"
                            >
                                Select
                            </button>
                        </div>

                        {/* Ultimate */}
                        <div className="glass-card p-6">
                            <div className="text-center mb-6">
                                <span className="text-3xl">💎</span>
                                <h3 className="text-xl font-bold mt-2">Ultimate</h3>
                                <div className="mt-4">
                                    <span className="text-4xl font-bold">$9.99</span>
                                    <span className="text-gray-400 text-sm ml-1">one-time</span>
                                </div>
                            </div>
                            <ul className="space-y-3 mb-6 text-sm">
                                <li className="flex items-center gap-2">
                                    <span className="text-green-400">✓</span>
                                    <span>Unlimited generations</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-green-400">✓</span>
                                    <span>SVG vector files</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-green-400">✓</span>
                                    <span>All premium fonts</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-green-400">✓</span>
                                    <span>5 premium templates</span>
                                </li>
                            </ul>
                            <button
                                onClick={() => handleSelectPlan('ultimate')}
                                className="w-full py-3 rounded-xl font-semibold border border-primary-500 text-primary-400 hover:bg-primary-500/10 transition"
                            >
                                Select
                            </button>
                        </div>
                    </div>

                    {/* Trust */}
                    <div className="text-center mt-12 text-sm text-gray-500">
                        <p>💳 Secure payment via Stripe</p>
                        <p className="mt-1">🔒 Instant download after payment</p>
                    </div>
                </div>
            </section>
        </main>
    );
}
