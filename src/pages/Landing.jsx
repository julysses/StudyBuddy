import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Brain, Timer, Zap, BookOpen, Mic, BarChart3, ArrowRight, Check } from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: 'AI Study Kits',
    description: 'Upload any PDF, doc, or YouTube video. Get back mnemonics, ELI5 explanations, and color-coded notes — built for your brain.',
    color: 'from-violet-500 to-purple-600',
  },
  {
    icon: Timer,
    title: '25-Min Sprint Timer',
    description: 'Structured focus sessions with attention checks, dopamine break rewards, and hyperfocus protection built in.',
    color: 'from-sky-500 to-blue-600',
  },
  {
    icon: Zap,
    title: 'ADHD Coaching Engine',
    description: 'Daily check-ins, cognitive reframes, and a restart protocol — not guilt, just a gentle nudge to pick up where you left off.',
    color: 'from-amber-500 to-orange-600',
  },
  {
    icon: BookOpen,
    title: 'Smart Scheduler',
    description: 'Auto-builds a spaced-repetition schedule from your exam date backward. Adapts when life happens.',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    icon: Mic,
    title: 'Body Double Podcasts',
    description: 'Your notes, reimagined as a 2-voice podcast. Study during your commute, workout, or when staring at the ceiling.',
    color: 'from-rose-500 to-pink-600',
  },
  {
    icon: BarChart3,
    title: 'Progress + Wins',
    description: 'XP, streaks, badges, and a win log that actually celebrates you. See exactly which concepts need one more pass.',
    color: 'from-indigo-500 to-violet-600',
  },
]

const tones = [
  { emoji: '🔥', label: 'Hype Mode', desc: 'Push me hard, celebrate loudly' },
  { emoji: '🧘', label: 'Steady Mode', desc: 'Calm, no pressure' },
  { emoji: '📊', label: 'Logical Mode', desc: 'Data-driven, just tell me what to do' },
  { emoji: '🤝', label: 'Friend Mode', desc: 'Warm, conversational, a little humor' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: 'easeOut' },
  }),
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-slate-950/80 backdrop-blur border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <span className="font-bold text-lg tracking-tight gradient-text">StudyBuddy</span>
          <Link
            to="/auth"
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            Sign in
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-24 px-4 sm:px-6 text-center max-w-4xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm font-medium mb-8"
        >
          <Zap className="w-3.5 h-3.5" />
          Built for ADHD brains
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]"
        >
          Study smarter.{' '}
          <span className="gradient-text">Actually finish.</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Upload your notes, get an AI-generated study kit, and a personalized schedule that adapts to how your brain works — with a coach that never makes you feel behind.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
        >
          <Link
            to="/auth"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white font-semibold text-lg transition-all shadow-lg shadow-violet-900/40 hover:shadow-violet-700/40 hover:-translate-y-0.5 active:translate-y-0"
          >
            Get started free
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={4}
          className="mt-4 text-slate-500 text-sm"
        >
          No credit card required
        </motion.p>
      </section>

      {/* Social proof strip */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="border-y border-slate-800 py-8 px-4"
      >
        <div className="max-w-3xl mx-auto flex flex-wrap justify-center gap-x-10 gap-y-3">
          {[
            'Upload any PDF or YouTube link',
            'Schedule built to your exam date',
            'Coach that never shames you',
            'Works on mobile',
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 text-slate-400 text-sm">
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
              {item}
            </div>
          ))}
        </div>
      </motion.section>

      {/* Features grid */}
      <section className="py-24 px-4 sm:px-6 max-w-6xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything your ADHD brain needs</h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            No more 47 open tabs. One app, built around how you actually work.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i * 0.05}
              className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors"
            >
              <div className={`inline-flex p-2.5 rounded-xl bg-gradient-to-br ${f.color} mb-4`}>
                <f.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Coaching tones */}
      <section className="py-24 px-4 sm:px-6 bg-slate-900/50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Your coach, your style</h2>
            <p className="text-slate-400 text-lg">
              Pick the coaching tone that fits you. Change it anytime.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {tones.map((t, i) => (
              <motion.div
                key={t.label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i * 0.08}
                className="p-5 rounded-2xl bg-slate-900 border border-slate-800 text-center"
              >
                <div className="text-3xl mb-3">{t.emoji}</div>
                <div className="font-semibold text-sm mb-1">{t.label}</div>
                <div className="text-slate-500 text-xs leading-relaxed">{t.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4 sm:px-6 text-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to actually finish studying?</h2>
          <p className="text-slate-400 text-lg mb-8">
            Upload your first document and have a study kit in under 90 seconds.
          </p>
          <Link
            to="/auth"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white font-semibold text-lg transition-all shadow-lg shadow-violet-900/40"
          >
            Start for free
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 px-4 text-center text-slate-600 text-sm">
        <p>StudyBuddy — built for brains that work differently</p>
      </footer>
    </div>
  )
}
