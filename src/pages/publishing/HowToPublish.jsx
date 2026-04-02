import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  PenLine,
  BookOpen,
  Layers,
  Eye,
  Rocket,
  ArrowRight,
  ChevronRight,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { useTheme } from "../../utils/ThemeContext";

// ─── Step Data ────────────────────────────────────────────────────────────────
const publishingSteps = [
  {
    num: '01',
    icon: PenLine,
    title: 'Write Your Story',
    desc: 'Use our Writer Pad to capture every idea. Shape your characters, plot, and world with guided prompts designed for young authors.',
    link: '/writer-pad',
    linkLabel: 'Open Writer Pad',
    color: '#6366f1',
    bg: 'from-indigo-50 to-indigo-100/60',
    border: 'border-indigo-200',
    badge: 'bg-indigo-100 text-indigo-700',
    img: 'https://i.pinimg.com/736x/f8/9a/04/f89a043bd9384d722d9668bd11e2046a.jpg',
  },
  {
    num: '02',
    icon: Layers,
    title: 'Organise Chapters',
    desc: 'Split your story into neat chapters with chapter titles and summaries. Drag-and-drop to reorder at any time.',
    link: '/story-creator',
    linkLabel: 'Open Chapter Creator',
    color: '#8b5cf6',
    bg: 'from-violet-50 to-violet-100/60',
    border: 'border-violet-200',
    badge: 'bg-violet-100 text-violet-700',
    img: 'https://i.pinimg.com/736x/8f/15/8f/8f158f908aae7714a1fa14751551a7ee.jpg',
  },
  {
    num: '03',
    icon: BookOpen,
    title: 'Design Your Book',
    desc: 'Pick a cover theme, choose fonts, add illustrations and customise every page inside our Book Builder.',
    link: '/create-book',
    linkLabel: 'Open Book Builder',
    color: '#ec4899',
    bg: 'from-pink-50 to-pink-100/60',
    border: 'border-pink-200',
    badge: 'bg-pink-100 text-pink-700',
    img: 'https://i.pinimg.com/1200x/fd/ca/26/fdca26fb7666a946621470f6c45bb904.jpg',
  },
  {
    num: '04',
    icon: Eye,
    title: 'Preview the Book',
    desc: 'See a real-time flipbook preview of your work. Check every page before you go live with a single click.',
    link: '/create-book',
    linkLabel: 'Preview Book',
    color: '#f59e0b',
    bg: 'from-amber-50 to-amber-100/60',
    border: 'border-amber-200',
    badge: 'bg-amber-100 text-amber-700',
    img: 'https://i.pinimg.com/1200x/56/df/b6/56dfb602a334e0e3cd1bae54ab010b39.jpg',
  },
  {
    num: '05',
    icon: Rocket,
    title: 'Publish the Book',
    desc: 'Hit publish to share your masterpiece with readers around the world. Get your own ISBN and author profile instantly.',
    link: '/publish',
    linkLabel: 'Publish Now',
    color: '#10b981',
    bg: 'from-emerald-50 to-emerald-100/60',
    border: 'border-emerald-200',
    badge: 'bg-emerald-100 text-emerald-700',
    img: 'https://i.pinimg.com/736x/ed/56/0d/ed560d41316311054872c896af0e82ad.jpg',
  },
];

// ─── Publishing Flow ───────────────────────────────────────────────────────────
const flowSteps = [
  { label: 'Writing Space', icon: PenLine, color: '#6366f1' },
  { label: 'Chapter Creator', icon: Layers, color: '#8b5cf6' },
  { label: 'Book Builder', icon: BookOpen, color: '#ec4899' },
  { label: 'Publish Book', icon: Rocket, color: '#10b981' },
  { label: 'Marketplace', icon: Sparkles, color: '#f59e0b' },
];

// ─── Fade-up variant ──────────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
};

// ─── Component ────────────────────────────────────────────────────────────────
const HowToPublish = () => {
  const { theme } = useTheme();
  const [activeStep, setActiveStep] = useState(null);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950" : "bg-white"}`}>
      {/* ── HERO ── */}
      <section className="relative overflow-hidden pt-36 pb-40 px-4 flex items-center justify-center min-h-[500px] md:min-h-[650px] bg-slate-900">
        {/* Background Image with Dark Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://i.pinimg.com/1200x/52/dc/a2/52dca29131529b90c292129b14e0ed46.jpg" 
            alt="Author Publishing Journey" 
            className="w-full h-full object-cover opacity-50 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-transparent to-slate-900/90" />
        </div>

        <div className="max-w-[1100px] mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight tracking-tight mb-6">
              How to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-fuchsia-300 to-pink-300">
                Publish
              </span>{' '}
              Your Book
            </h1>

            <p className="text-white/90 text-base md:text-xl leading-relaxed max-w-2xl mx-auto mb-10 px-4 drop-shadow-md">
              From your very first sentence to the moment it lands in readers' hands — we walk you through every step of the publishing journey.
            </p>

            <div className="flex justify-center items-center">
              <Link
                to="/writer-pad"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-5 bg-indigo-600 text-white rounded-full font-black text-sm md:text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-900/40 hover:scale-[1.02]"
              >
                Start Publishing <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            {/* Quick trust badges */}
            <div className="flex flex-wrap justify-center gap-4 mt-12">
              {['Free to publish', 'Get your own ISBN', 'Earn royalties'].map((b) => (
                <span key={b} className="flex items-center gap-2 text-xs md:text-sm text-white font-bold bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/20 shadow-sm">
                  <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-emerald-400" /> {b}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FOUR IMAGES GRID (MOVED BELOW HERO) ── */}
      <section className={`px-4 pb-16 relative transition-colors duration-300 ${theme === 'dark' ? "bg-slate-900" : "bg-slate-50"}`}>
        <div className="max-w-[1100px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="-mt-20 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 px-2 relative z-20"
          >
            {publishingSteps.slice(0, 4).map((step, i) => (
              <div
                key={i}
                className={`relative rounded-3xl overflow-hidden aspect-[4/5] sm:aspect-square shadow-2xl border-4 hover:-translate-y-2 transition-all duration-300 group cursor-pointer ${theme === 'dark' ? "bg-slate-800 border-slate-700" : "bg-white border-white"}`}
              >
                <img src={step.img} alt={step.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-4 left-4 right-4 text-left">
                  <span className="text-white font-black text-sm md:text-base leading-tight drop-shadow-lg">{step.title}</span>
                </div>
                <div
                  className="absolute top-4 right-4 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center text-white font-black text-xs md:text-sm shadow-xl"
                  style={{ backgroundColor: step.color }}
                >
                  {step.num}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── STEP TIMELINE ── */}
      <section className={`py-20 px-4 relative transition-colors duration-300 ${theme === 'dark' ? "bg-slate-900" : "bg-slate-50"}`}>
        <div className="max-w-[1100px] mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-2xl sm:text-3xl md:text-4xl font-black mb-4 whitespace-nowrap sm:whitespace-normal transition-colors duration-300 ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>
              Your Publishing Steps
            </h2>
            <p className={`max-w-xl mx-auto text-base leading-relaxed px-4 transition-colors duration-300 ${theme === 'dark' ? "text-slate-400" : "text-slate-50"}`}>
              Five simple steps from blank page to published book. Click each step to learn more.
            </p>
          </div>

          {/* Timeline */}
          <div className="space-y-8">
            {publishingSteps.map((step, i) => {
              const Icon = step.icon;
              const isOpen = activeStep === i;
              return (
                <motion.div
                  key={i}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className={`group rounded-3xl border overflow-hidden transition-all duration-500 ${isOpen ? 'shadow-xl scale-[1.01]' : 'shadow-sm hover:shadow-md hover:scale-[1.005]'} ${theme === 'dark' ? (isOpen ? "bg-slate-800 border-white/10" : "bg-slate-800/50 border-white/5") : (isOpen ? "bg-white border-slate-200" : "bg-white border-slate-100")}`}
                  onClick={() => setActiveStep(isOpen ? null : i)}
                >
                  {/* Header row */}
                  <div className={`flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 px-4 sm:px-6 py-4 sm:py-5 transition-colors duration-300 ${theme === 'dark' ? `bg-gradient-to-r from-slate-800 to-slate-900` : `bg-gradient-to-r ${step.bg}`}`}>
                    
                    <div className="flex items-center gap-3 sm:gap-4 flex-1">
                      {/* Number */}
                      <div
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center text-white font-black text-sm sm:text-base shrink-0 shadow-lg"
                        style={{ backgroundColor: step.color }}
                      >
                        {step.num}
                      </div>

                      {/* Icon + Title */}
                      <div className="flex items-center gap-3 sm:gap-4 flex-1">
                        <div className={`p-2 sm:p-2.5 rounded-xl backdrop-blur-sm shadow-sm shrink-0 transition-colors duration-300 ${theme === 'dark' ? "bg-slate-900/60" : "bg-white/60"}`}>
                          <Icon className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: step.color }} />
                        </div>
                        <h3 className={`font-black text-base sm:text-lg md:text-xl whitespace-normal break-words leading-tight transition-colors duration-300 ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>
                          {step.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 mt-1 sm:mt-0 pl-14 sm:pl-0 w-full sm:w-auto">
                      {/* Badge */}
                      <span className={`inline-flex text-[10px] sm:text-xs font-black px-3 py-1 sm:px-4 sm:py-1.5 rounded-full ${step.badge} shadow-sm border border-white/50 shrink-0`}>
                        Step {step.num}
                      </span>
                      {/* Arrow */}
                      <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-white rotate-90 shadow-sm' : 'bg-transparent'}`}>
                        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-slate-400 shrink-0" />
                      </div>
                    </div>
                  </div>

                  {/* Expanded body */}
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className={`border-t transition-colors duration-300 ${theme === 'dark' ? "bg-slate-800/80 border-white/5" : "bg-white border-slate-100"}`}
                      style={{ borderTopColor: theme === 'dark' ? undefined : `${step.color}22` }}
                    >
                      <div className="flex flex-col md:flex-row gap-8 p-6 md:p-8">
                        {/* Interactive Image with Overlay */}
                        <div className="md:w-[320px] shrink-0 rounded-2xl overflow-hidden aspect-[16/10] md:aspect-square relative shadow-lg group-hover:shadow-xl transition-shadow">
                          <img src={step.img} alt={step.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                        </div>

                        <div className="flex-1 flex flex-col justify-center">
                          <h4 className={`text-xl font-black mb-4 flex items-center gap-2 transition-colors duration-300 ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>
                             <div className="w-1.5 h-6 rounded-full" style={{ backgroundColor: step.color }} />
                             Deep Dive: {step.title}
                          </h4>
                          <p className={`text-sm md:text-base leading-relaxed mb-8 transition-colors duration-300 ${theme === 'dark' ? "text-slate-400" : "text-slate-600"}`}>
                            {step.desc}
                          </p>
                          <div className="flex flex-wrap gap-4">
                            <Link
                              to={step.link}
                              className="inline-flex items-center gap-2 text-sm font-black px-8 py-4 rounded-2xl text-white transition-all shadow-lg hover:shadow-xl hover:scale-105"
                              style={{ backgroundColor: step.color }}
                              onClick={(e) => e.stopPropagation()}
                            >
                              {step.linkLabel} <ArrowRight className="w-4 h-4" />
                            </Link>
                            <div className="hidden sm:flex items-center gap-6 px-4">
                               <div className="flex -space-x-3">
                                  {[1,2,3].map(i => (
                                    <div key={i} className={`w-8 h-8 rounded-full border-2 overflow-hidden shadow-sm transition-colors duration-300 ${theme === 'dark' ? "border-slate-800 bg-slate-900" : "border-white bg-slate-200"}`}>
                                      <img src={`https://i.pravatar.cc/100?u=${step.num}${i}`} alt="User" />
                                    </div>
                                  ))}
                               </div>
                               <span className={`text-[10px] font-bold uppercase tracking-tighter transition-colors duration-300 ${theme === 'dark' ? "text-slate-500" : "text-slate-400"}`}>1k+ Authors on this step</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── PUBLISHING FLOW ── */}
      <section className={`py-20 px-4 transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950" : "bg-white"} overflow-hidden`}>
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-2xl sm:text-3xl md:text-4xl font-black mb-4 whitespace-nowrap sm:whitespace-normal transition-colors duration-300 ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>
              Example Publishing Flow
            </h2>
            <p className={`max-w-xl mx-auto text-base leading-relaxed px-4 transition-colors duration-300 ${theme === 'dark' ? "text-slate-400" : "text-slate-500"}`}>
              See how your writing journey moves from tool to tool all the way to the Marketplace.
            </p>
          </div>

          {/* Flow Row - Reverted to Previous Styled Layout */}
          <div className="flex flex-wrap justify-center items-center gap-0">
            {flowSteps.map((fs, i) => {
              const FIcon = fs.icon;
              return (
                <React.Fragment key={i}>
                  <motion.div
                    custom={i}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="flex flex-col items-center gap-2 p-2 sm:p-4"
                  >
                    <div
                      className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center shadow-md hover:scale-105 transition-transform ${theme === 'dark' ? "bg-slate-900 border-white/5" : ""}`}
                      style={{ backgroundColor: theme === 'dark' ? undefined : `${fs.color}18`, border: theme === 'dark' ? '1px solid rgba(255,255,255,0.05)' : `2px solid ${fs.color}33` }}
                    >
                      <FIcon className="w-6 h-6 md:w-7 md:h-7" style={{ color: fs.color }} />
                    </div>
                    <span className={`text-[11px] sm:text-xs md:text-sm font-black text-center max-w-[70px] sm:max-w-[80px] transition-colors duration-300 ${theme === 'dark' ? "text-slate-300" : "text-slate-700"}`}>
                      {fs.label}
                    </span>
                  </motion.div>
                  {i < flowSteps.length - 1 && (
                    <div className="flex items-center pb-8 sm:pb-10">
                      <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-slate-300" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Flow description */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-5 gap-3 text-center">
            {flowSteps.map((fs, i) => (
              <div key={i} className={`rounded-xl p-3 sm:p-4 shadow-sm transition-colors duration-300 ${theme === 'dark' ? "bg-slate-900 text-slate-400" : "bg-slate-50 text-slate-600"}`} style={{ backgroundColor: theme === 'dark' ? undefined : `${fs.color}0d` }}>
                <p className="text-[11px] sm:text-xs font-medium">
                  {i === 0 && 'Write your story using guided prompts & formatting tools.'}
                  {i === 1 && 'Break your story into chapters with titles and summaries.'}
                  {i === 2 && 'Design cover, layout, and illustrations for your book.'}
                  {i === 3 && 'Submit your book and get ISBN, author page, and credits.'}
                  {i === 4 && 'Your book goes live on our Marketplace for readers globally.'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-4 bg-gradient-to-br from-indigo-600 via-violet-600 to-pink-500 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-indigo-900/10 blur-[120px]" />
        </div>
        <div className="max-w-[800px] mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-md rounded-3xl mb-8 shadow-2xl border border-white/30 hover:rotate-12 transition-transform duration-500">
              <Rocket className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white mb-6 whitespace-nowrap sm:whitespace-normal">
              Ready to Publish Your First Book?
            </h2>
            <p className="text-white/90 text-sm md:text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
              Join thousands of young authors who have already published on our platform. Your story deserves to be read.
            </p>
            <Link
              to="/writer-pad"
              className="inline-flex items-center gap-3 px-10 py-5 bg-white text-indigo-700 rounded-3xl font-black text-lg hover:bg-indigo-50 transition-all shadow-2xl hover:scale-105 active:scale-95"
            >
              Start Publishing Now <ArrowRight className="w-6 h-6" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HowToPublish;