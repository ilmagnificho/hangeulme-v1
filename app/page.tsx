'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { PageTransition } from '@/components/PageTransition';

export default function Home() {
  return (
    <PageTransition>
      <main className="min-h-screen flex flex-col relative overflow-hidden">
        {/* Ambient Background Effects */}
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
          {/* Large Korean Watermark */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[40vw] font-black leading-none select-none opacity-[0.02] transform -rotate-12 translate-y-20 blur-sm text-white">
              한글
            </span>
          </div>
          {/* Ambient Lights */}
          <div className="ambient-light ambient-light-purple absolute top-[-10%] right-[-10%]" />
          <div className="ambient-light ambient-light-pink absolute bottom-[10%] left-[-10%]" />
        </div>

        {/* Floating Header */}
        <header className="sticky top-0 z-50 w-full px-4 py-4 flex justify-center">
          <div className="floating-header px-6 py-3 max-w-5xl w-full flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full neon-gradient flex items-center justify-center text-white shadow-[0_0_15px_rgba(236,72,153,0.5)]">
                <span className="text-lg">韓</span>
              </div>
              <h2 className="text-white text-lg font-bold tracking-tight">HangeulMe</h2>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/pricing" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                Pricing
              </Link>
              <Link href="/about" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                About
              </Link>
            </nav>
            <div className="flex items-center gap-4">
              <Link
                href="/create"
                className="neon-gradient hover:opacity-90 transition-opacity text-white text-sm font-bold px-6 py-2.5 rounded-full shadow-[0_0_20px_rgba(236,72,153,0.4)]"
              >
                Get Started
              </Link>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 pt-8 pb-20 lg:pt-16 lg:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full badge-pink mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-400"></span>
              </span>
              <span className="text-xs font-bold tracking-wide uppercase">K-Pop Ready</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[1.05] tracking-tight mb-6">
              <span className="text-white">Your Name in </span>
              <br />
              <span className="neon-gradient-text text-glow">Korean</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Create personalized Korean writing workbooks with your name or favorite K-Pop lyrics.
              <span className="text-slate-300"> Printable, beautiful, instant.</span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                href="/create"
                className="btn-primary inline-flex items-center justify-center gap-2 text-lg h-14 px-8"
              >
                <span>🎯 Try It Free</span>
                <span>→</span>
              </Link>
              <button className="btn-secondary inline-flex items-center justify-center gap-2 text-lg h-14 px-8">
                <span>▶</span>
                <span>Watch Demo</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <span className="text-green-400">✓</span>
                <span>Personalized Workbook</span>
              </span>
              <span className="flex items-center gap-2">
                <span className="text-green-400">✓</span>
                <span>Print-Ready PDF</span>
              </span>
              <span className="flex items-center gap-2">
                <span className="text-green-400">✓</span>
                <span>Instant Download</span>
              </span>
            </div>
          </motion.div>
        </section>

        {/* How It Works Section */}
        <section className="relative z-10 px-4 py-20">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-black mb-4">How It Works</h2>
              <p className="text-slate-400 text-lg">From your name to Korean in 4 simple steps.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { step: '01', icon: '✍️', title: 'Choose Mode', desc: 'Name, K-Pop lyrics, or custom text', color: 'from-indigo-500/20 to-purple-500/20', textColor: 'text-indigo-400' },
                { step: '02', icon: '⌨️', title: 'Enter Text', desc: 'Type or select what to practice', color: 'from-pink-500/20 to-rose-500/20', textColor: 'text-pink-400' },
                { step: '03', icon: '👀', title: 'Preview', desc: 'See your Korean workbook live', color: 'from-cyan-500/20 to-blue-500/20', textColor: 'text-cyan-400' },
                { step: '04', icon: '📥', title: 'Download', desc: 'Get your printable PDF instantly', color: 'from-purple-500/20 to-fuchsia-500/20', textColor: 'text-fuchsia-400' },
              ].map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-panel glass-panel-hover rounded-[2rem] p-8 flex flex-col gap-4 step-card"
                >
                  <span className="step-number">{item.step}</span>
                  <div className={`icon-container bg-gradient-to-br ${item.color}`}>
                    <span className="text-2xl">{item.icon}</span>
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="relative z-10 px-4 py-20">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4"
            >
              <div>
                <h2 className="text-3xl md:text-5xl font-black mb-4">Premium Features</h2>
                <p className="text-slate-400 text-lg">Everything you need for K-Culture learning.</p>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: '✍️', title: 'Your Name Mode', desc: 'Convert your English name to Korean phonetically', tag: 'Core', tagColor: 'text-purple-400' },
                { icon: '🎤', title: 'K-Pop Lyrics', desc: 'Practice with BTS, BLACKPINK, NewJeans & more', tag: 'Popular', tagColor: 'text-pink-400' },
                { icon: '📄', title: 'Print-Ready PDF', desc: 'High quality 300 DPI workbooks for printing', tag: 'Export', tagColor: 'text-blue-400' },
                { icon: '🎨', title: 'Stroke Order', desc: 'Learn proper Korean character writing technique', tag: 'Learning', tagColor: 'text-cyan-400' },
                { icon: '💜', title: 'Fan Friendly', desc: 'Perfect for K-Pop fan studies and gifts', tag: 'Social', tagColor: 'text-green-400' },
                { icon: '⚡', title: 'Instant', desc: 'No signup, no waiting - start immediately', tag: 'Fast', tagColor: 'text-orange-400' },
              ].map((feature, idx) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="feature-card group"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="p-3 bg-white/5 rounded-2xl group-hover:bg-purple-500/20 transition-colors">
                      <span className="text-2xl">{feature.icon}</span>
                    </div>
                    <span className={`text-xs font-medium ${feature.tagColor} bg-white/5 px-3 py-1 rounded-full`}>
                      {feature.tag}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative z-10 px-4 py-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto glass-panel rounded-[3rem] p-10 md:p-16 text-center relative overflow-hidden border border-white/20"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 blur-xl"></div>
            <div className="relative z-10 flex flex-col items-center gap-6">
              <h2 className="text-3xl md:text-5xl font-black text-white">Ready to write in Korean?</h2>
              <p className="text-slate-300 text-lg max-w-xl">
                Create your personalized Hangul workbook in seconds. No signup required.
              </p>
              <Link
                href="/create"
                className="mt-4 h-14 px-10 rounded-full neon-gradient text-white font-bold text-lg shadow-[0_0_30px_rgba(236,72,153,0.5)] hover:scale-105 transition-transform duration-300 flex items-center justify-center"
              >
                Try It Free →
              </Link>
            </div>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="relative z-10 border-t border-white/5 bg-[#0a0f1c] pt-12 pb-8 px-4 mt-auto">
          <div className="max-w-6xl mx-auto flex flex-col items-center">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white">
                <span>韓</span>
              </div>
              <h2 className="text-white text-xl font-bold">HangeulMe</h2>
            </div>
            <div className="flex flex-wrap justify-center gap-8 mb-8 text-slate-400">
              <Link href="/pricing" className="hover:text-pink-400 transition-colors">Pricing</Link>
              <Link href="/about" className="hover:text-pink-400 transition-colors">About</Link>
              <a href="#" className="hover:text-pink-400 transition-colors">Instagram</a>
              <a href="#" className="hover:text-pink-400 transition-colors">Twitter</a>
            </div>
            <p className="text-slate-600 text-sm text-center">
              © 2025 HangeulMe. Made with 💜 for K-Culture fans.
            </p>
          </div>
        </footer>
      </main>
    </PageTransition>
  );
}
