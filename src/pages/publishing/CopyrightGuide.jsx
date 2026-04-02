import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Copyright,
  AlertCircle,
  BadgeCheck,
  BookLock,
  Scale,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useTheme } from "../../utils/ThemeContext";

// ─── Why Copyright Matters Cards ─────────────────────────────────────────────
const whyCards = [
  {
    img: 'https://i.pinimg.com/736x/f6/0e/13/f60e13cc66126ca1a1f3607b255e58e4.jpg',
    title: 'Ownership Protection',
    desc: 'Your book belongs to you. Copyright law means no one can copy, sell, or claim your work without your permission.',
    color: '#6366f1',
    bg: 'bg-indigo-50',
    border: 'border-indigo-200',
  },
  {
    img: 'https://i.pinimg.com/736x/d1/f2/a4/d1f2a4fe2b5f9e54ee05d6912a3a7bd2.jpg',
    title: 'Prevent Copying',
    desc: 'Copyright stops others from reproducing your stories, illustrations, or characters without giving you credit or payment.',
    color: '#8b5cf6',
    bg: 'bg-violet-50',
    border: 'border-violet-200',
  },
  {
    img: 'https://i.pinimg.com/736x/b7/3e/ed/b73eed24c32526af9915d15d1b0d3992.jpg',
    title: 'Legal Recognition',
    desc: 'As a published author on our platform you receive an official digital record that proves you created the work on a specific date.',
    color: '#ec4899',
    bg: 'bg-pink-50',
    border: 'border-pink-200',
  },
  {
    img: 'https://i.pinimg.com/736x/f0/01/cf/f001cf41743d290b04bbfc4f2044d568.jpg',
    title: 'Build Your Reputation',
    desc: 'Original, copyright-protected books build a trustworthy author brand that readers, teachers, and publishers respect.',
    color: '#10b981',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
  },
];

// ─── Platform Rules ───────────────────────────────────────────────────────────
const rules = [
  {
    icon: CheckCircle2,
    text: 'Only publish stories and illustrations that you created yourself.',
    ok: true,
  },
  {
    icon: CheckCircle2,
    text: 'You may include real events or history, but your writing must be your own original words.',
    ok: true,
  },
  {
    icon: CheckCircle2,
    text: 'Use original characters, names, and worlds — not ones from copyrighted books or movies.',
    ok: true,
  },
  {
    icon: XCircle,
    text: 'Do not copy text, images, or illustrations from the internet, books, or other authors.',
    ok: false,
  },
  {
    icon: XCircle,
    text: 'Do not submit AI-generated content as your own original work without disclosure.',
    ok: false,
  },
  {
    icon: XCircle,
    text: 'Plagiarised books will be removed and the account may be suspended.',
    ok: false,
  },
];

// ─── FAQ entries ──────────────────────────────────────────────────────────────
const faqs = [
  {
    q: 'Do I lose copyright when I publish on this platform?',
    a: 'No. You always own 100 % of your work. Publishing on our platform only gives us a licence to display your book to readers — you remain the author and copyright holder.',
  },
  {
    q: 'Can I publish a book I wrote with a friend?',
    a: 'Yes! Co-authored books are welcome. Both authors share copyright and must confirm the book is original work at the time of publishing.',
  },
  {
    q: 'What happens if someone copies my book?',
    a: 'Report it to our support team. We take copyright violations seriously and will remove infringing content and, if necessary, escalate to legal action.',
  },
  {
    q: 'Can I use famous characters like Harry Potter in my story?',
    a: 'No. Famous characters are protected by intellectual property law. Create your own unique characters — that\'s what makes your story special!',
  },
];

// ─── Motion helpers ───────────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.1 },
  }),
};

// ─── Component ────────────────────────────────────────────────────────────────
const CopyrightGuide = () => {
  const { theme } = useTheme();
  const [agreed, setAgreed] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950 text-slate-100" : "bg-white text-slate-900"}`}>
      {/* ── HERO ── */}
      <section className="relative overflow-hidden pt-36 pb-28 px-4 flex items-center justify-center min-h-[500px]">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://i.pinimg.com/1200x/62/64/cf/6264cf9fc4d0f1f4253eb48f6b703d2b.jpg" 
            alt="Creative Workspace" 
            className="w-full h-full object-cover opacity-80 scale-105"
          />
          {/* Subtle gradient to keep text readable without hiding the art */}
          <div className={`absolute inset-0 transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950/80" : "bg-gradient-to-b from-white/40 via-transparent to-white/70"}`} />
          <div className={`absolute inset-0 transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950/10" : "bg-gradient-to-r from-white/10 via-transparent to-white/10"}`} />
        </div>

        {/* Decorative blobs - positioned behind text but above image */}
        <div className={`absolute -top-20 -right-20 w-80 h-80 rounded-full blur-3xl pointer-events-none z-1 transition-colors duration-300 ${theme === 'dark' ? "bg-violet-900/30" : "bg-violet-100/50"}`} />
        <div className={`absolute bottom-0 -left-10 w-64 h-64 rounded-full blur-3xl pointer-events-none z-1 transition-colors duration-300 ${theme === 'dark' ? "bg-pink-900/20" : "bg-pink-100/40"}`} />

        <div className="max-w-[1100px] mx-auto relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            {/* Icon badge */}
            {/* <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-violet-500 to-pink-500 rounded-2xl shadow-lg shadow-violet-200 mb-6 mx-auto">
              <Copyright className="w-8 h-8 text-white" />
            </div>

            <span className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
              <Sparkles className="w-3.5 h-3.5" /> Author Rights
            </span> */}

            <h1 className={`text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-5 mt-2 whitespace-nowrap sm:whitespace-normal ${theme === 'dark' ? "text-white" : "text-slate-900"}`}>
              Protect Your{' '}
              <span
                style={{
                  backgroundImage: 'linear-gradient(to right, #7c3aed, #c026d3, #ec4899)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Creative Work
              </span>
            </h1>

            <p className={`text-base md:text-lg leading-relaxed max-w-2xl mx-auto ${theme === 'dark' ? "text-slate-300/80" : "text-slate-500"}`}>
              Every story you write is uniquely yours. Learn about copyright — what it means, why it matters, and how our platform protects you as a young author.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── WHAT IS COPYRIGHT ── */}
      <section className={`py-14 px-4 transition-colors duration-300 ${theme === 'dark' ? "bg-slate-900" : "bg-gradient-to-b from-slate-50 to-white"}`}>
        <div className="max-w-[1100px] mx-auto">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className={`text-2xl sm:text-3xl md:text-4xl font-black mb-4 whitespace-nowrap sm:whitespace-normal ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>
                What is Copyright?
              </h2>
              <p className={`text-sm md:text-base leading-relaxed mb-4 ${theme === 'dark' ? "text-slate-400" : "text-slate-600"}`}>
                <strong className={theme === 'dark' ? "text-white" : "text-slate-800"}>Copyright</strong> is a legal right that gives the creator of an original work — like a book, story, poem, or drawing — exclusive ownership over it.
              </p>
              <p className={`text-sm md:text-base leading-relaxed mb-4 ${theme === 'dark' ? "text-slate-400" : "text-slate-600"}`}>
                When you write a story, <strong className="text-violet-500 font-bold">you automatically own it</strong>. No one else can copy, publish, or sell your work without your permission — that is the power of copyright!
              </p>
              <p className={`text-sm md:text-base leading-relaxed ${theme === 'dark' ? "text-slate-400" : "text-slate-600"}`}>
                Copyright protection begins the moment you create and save your work. On our platform, publishing your book creates a <strong className={theme === 'dark' ? "text-white" : "text-slate-800"}>timestamped record</strong> that proves you are the original author.
              </p>
            </motion.div>

            {/* Visual illustration card */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className={`rounded-3xl p-8 text-center shadow-sm border transition-colors duration-300 ${theme === 'dark' ? "bg-slate-800 border-slate-700" : "bg-gradient-to-br from-violet-50 to-pink-50 border-violet-100"}`}>
                {/* © symbol */}
                <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full shadow-md border mb-5 mx-auto transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950 border-slate-700" : "bg-white border-violet-100"}`}>
                  <Copyright className="w-12 h-12 text-violet-500" />
                </div>

                <h3 className={`font-black text-lg mb-2 ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>Your Work. Your Rights.</h3>
                <p className={`text-sm ${theme === 'dark' ? "text-slate-400" : "text-slate-500"}`}>
                  The moment your pen moves — or your keyboard clicks — copyright is yours.
                </p>

                {/* Three pillars */}
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {[
                    { label: 'Create', img: 'https://i.pinimg.com/736x/22/f2/79/22f2795d34e33c9a1f920b167de54828.jpg' },
                    { label: 'Own', img: 'https://i.pinimg.com/1200x/b1/e1/20/b1e120551fb959c7c484fc0dd6c23f30.jpg' },
                    { label: 'Protect', img: 'https://i.pinimg.com/736x/65/35/d9/6535d989c49990d6683a16ca25453a1a.jpg' }
                  ].map((item, i) => (
                    <div key={i} className={`rounded-xl overflow-hidden shadow-sm border transition-colors duration-300 flex flex-col ${theme === 'dark' ? "bg-slate-950 border-slate-800" : "bg-white border-violet-50"}`}>
                      <div className="aspect-square w-full">
                        <img src={item.img} alt={item.label} className="w-full h-full object-cover" />
                      </div>
                      <div className={`py-2 text-[10px] font-bold ${theme === 'dark' ? "text-slate-400" : "text-slate-700"}`}>{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Your Work. Your Rights Section ── */}
      <section className={`w-full py-16 px-6 transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950" : "bg-gradient-to-b from-indigo-50 to-white"}`}>
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className={`text-2xl sm:text-3xl md:text-4xl font-black mb-4 whitespace-nowrap sm:whitespace-normal ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>
              Your Work. Your Rights.
            </h2>
            <p className={`text-base md:text-lg max-w-3xl mx-auto leading-relaxed px-2 ${theme === 'dark' ? "text-slate-400" : "text-slate-600"}`}>
              Every story begins with an idea, and every idea becomes valuable when you turn it into words. 
              The moment you start writing — whether with a pen on paper or typing on a keyboard — 
              your creative work becomes yours.
            </p>
          </motion.div>
        </div>

        <div className={`max-w-5xl mx-auto mt-10 text-center leading-relaxed space-y-4 px-4 ${theme === 'dark' ? "text-slate-400" : "text-slate-600"}`}>
          <p className="text-sm md:text-base">
            When you write a story, poem, or book, you are the creator and owner of that work. 
            This means your ideas, characters, plots, and words belong to you. No one else has the 
            right to copy, publish, or use your work without your permission.
          </p>
          <p className="text-sm md:text-base">
            Copyright protects your creativity. It ensures that your effort, imagination, and time 
            are respected. It also helps recognize you as the original author of your work.
          </p>
          <p className="text-sm md:text-base">
            On our platform, we believe every young writer deserves to feel confident that their 
            stories are safe. When you create a book here, you remain the true owner of your writing, 
            and the platform simply helps you publish and share it with readers.
          </p>
        </div>

        <div className="max-w-6xl mx-auto mt-14 grid md:grid-cols-3 gap-8">
          {[
            { 
              emoji: '✍️', 
              title: 'Create', 
              desc: 'Let your imagination flow freely. Write stories, poems, and ideas without fear. Every word you write is a step toward becoming an author.' 
            },
            { 
              emoji: '📚', 
              title: 'Own', 
              desc: 'Your story belongs to you. You are the author, and your creativity is uniquely yours. Your ideas and imagination make your book special.' 
            },
            { 
              emoji: '🛡️', 
              title: 'Protect', 
              desc: 'Copyright ensures that your work cannot be copied or used without your permission. It protects your ideas and recognizes your authorship.' 
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`rounded-2xl shadow-md p-8 text-center transition-all border ${
                theme === 'dark' ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100 hover:shadow-xl"
              }`}
            >
              <div className="text-indigo-600 text-5xl mb-4">{item.emoji}</div>
              <h3 className={`text-xl font-black mb-2 ${theme === 'dark' ? "text-white" : "text-slate-900"}`}>{item.title}</h3>
                <p className={`text-sm leading-relaxed ${theme === 'dark' ? "text-slate-400" : "text-slate-600"}`}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── WHY COPYRIGHT MATTERS ── */}
      <section className={`py-14 px-4 transition-colors duration-300 ${theme === 'dark' ? "bg-slate-900" : "bg-white"}`}>
        <div className="max-w-[1100px] mx-auto">
          <div className="text-center mb-12">
            <h2 className={`text-2xl sm:text-3xl md:text-4xl font-black mb-3 whitespace-nowrap sm:whitespace-normal ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>Why Copyright Matters</h2>
            <p className={`max-w-xl mx-auto text-sm md:text-base ${theme === 'dark' ? "text-slate-400" : "text-slate-500"}`}>
              Understanding copyright empowers you to share your stories with confidence.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyCards.map((card, i) => {
              return (
                <motion.div
                  key={i}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  whileHover={{ y: -6 }}
                  className={`rounded-2xl border overflow-hidden flex flex-col shadow-sm transition-all ${
                    theme === 'dark' ? "bg-slate-800 border-slate-700 hover:bg-slate-750" : `${card.border} ${card.bg} hover:shadow-md`
                  }`}
                >
                  <div className="aspect-[4/3] w-full">
                    <img src={card.img} alt={card.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6 pt-4 flex flex-col gap-2">
                    <h3 className={`font-black text-base ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>{card.title}</h3>
                    <p className={`text-[11px] leading-relaxed line-clamp-3 ${theme === 'dark' ? "text-slate-400" : "text-slate-500"}`}>{card.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── PLATFORM COPYRIGHT POLICY ── */}
      <section className={`py-14 px-4 transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950" : "bg-slate-50/80"}`}>
        <div className="max-w-[900px] mx-auto">
          <div className="text-center mb-10">
            <AlertCircle className="w-8 h-8 text-amber-500 mx-auto mb-3" />
            <h2 className={`text-2xl sm:text-3xl md:text-4xl font-black mb-3 whitespace-nowrap sm:whitespace-normal ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>
              Platform Copyright Policy
            </h2>
            <p className={`max-w-xl mx-auto text-sm md:text-base ${theme === 'dark' ? "text-slate-400" : "text-slate-500"}`}>
              To keep our platform safe and fair for all young authors, we have clear rules about original content.
            </p>
          </div>

          <div className="space-y-3">
            {rules.map((rule, i) => {
              const Icon = rule.icon;
              return (
                <motion.div
                  key={i}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className={`flex items-start gap-4 p-4 rounded-2xl border transition-colors duration-300 ${
                    rule.ok
                      ? (theme === 'dark' ? 'bg-emerald-950/20 border-emerald-900/50' : 'bg-emerald-50 border-emerald-200')
                      : (theme === 'dark' ? 'bg-rose-950/20 border-rose-900/50' : 'bg-rose-50 border-rose-200')
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 shrink-0 mt-0.5 ${rule.ok ? (theme === 'dark' ? 'text-emerald-500' : 'text-emerald-600') : 'text-rose-500'}`}
                  />
                  <p className={`text-sm font-semibold ${rule.ok ? (theme === 'dark' ? 'text-emerald-400' : 'text-emerald-800') : (theme === 'dark' ? 'text-rose-400' : 'text-rose-800')}`}>
                    {rule.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className={`py-14 px-4 transition-colors duration-300 ${theme === 'dark' ? "bg-slate-900" : "bg-white"}`}>
        <div className="max-w-[900px] mx-auto">
          <div className="text-center mb-10">
            <h2 className={`text-2xl sm:text-3xl md:text-4xl font-black mb-3 whitespace-nowrap sm:whitespace-normal ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>
              Common Questions
            </h2>
            <p className={`text-sm md:text-base ${theme === 'dark' ? "text-slate-400" : "text-slate-500"}`}>
              Quick answers to questions young authors ask about copyright.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={i}
                  className={`border rounded-2xl overflow-hidden cursor-pointer transition-all ${
                    theme === 'dark' ? "border-slate-800 bg-slate-950 hover:bg-slate-900" : "border-slate-200 bg-white hover:shadow-sm"
                  }`}
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                >
                  <div className={`flex items-center justify-between gap-4 px-5 py-4 transition-colors ${theme === 'dark' ? "bg-slate-950" : "bg-white"}`}>
                    <h3 className={`font-bold text-sm md:text-base ${theme === 'dark' ? "text-slate-200" : "text-slate-800"}`}>{faq.q}</h3>
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center bg-violet-100 text-violet-600 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    >
                      <span className="text-lg font-black leading-none">+</span>
                    </div>
                  </div>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      transition={{ duration: 0.3 }}
                      className={`px-5 pb-5 border-t transition-colors ${theme === 'dark' ? "bg-slate-900 border-slate-800" : "bg-violet-50/60 border-violet-100"}`}
                    >
                      <p className={`text-sm leading-relaxed pt-4 ${theme === 'dark' ? "text-slate-400" : "text-slate-600"}`}>{faq.a}</p>
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── COPYRIGHT AGREEMENT ── */}
      <section className={`py-14 px-4 transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950" : "bg-gradient-to-br from-violet-50 via-white to-pink-50"}`}>
        <div className="max-w-[700px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`rounded-3xl border shadow-lg p-8 md:p-10 text-center transition-all ${
              theme === 'dark' ? "bg-slate-900 border-slate-800 shadow-slate-950/50" : "bg-white border-violet-200 shadow-violet-900/5"
            }`}
          >
            {/* Icon */}
            <div className={`w-20 h-20 rounded-3xl overflow-hidden shadow-md mb-6 mx-auto border-4 transition-colors duration-300 ${theme === 'dark' ? "bg-slate-800 border-slate-700" : "bg-gradient-to-br from-violet-100 to-pink-100 border-white"}`}>
              <img 
                src="https://i.pinimg.com/1200x/23/10/6c/23106cb9b6f1888a3b5ffe604ec81359.jpg" 
                alt="Agreement" 
                className="w-full h-full object-cover"
              />
            </div>

            <h2 className={`text-xl sm:text-2xl md:text-3xl font-black mb-3 whitespace-nowrap sm:whitespace-normal ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>
              Copyright Agreement
            </h2>
            <p className={`text-sm md:text-base mb-8 max-w-md mx-auto ${theme === 'dark' ? "text-slate-400" : "text-slate-500"}`}>
              Before you publish your book, please confirm that your work is completely original. This protects you and every author on our platform.
            </p>

            {/* Checkbox */}
            <label
              className={`flex items-start gap-4 cursor-pointer p-5 rounded-2xl border-2 transition-all mb-8 text-left ${
                agreed
                  ? (theme === 'dark' ? 'border-violet-500 bg-violet-900/20' : 'border-violet-500 bg-violet-50')
                  : (theme === 'dark' ? 'border-slate-800 bg-slate-950 hover:border-violet-700' : 'border-slate-200 bg-slate-50 hover:border-violet-300')
              }`}
            >
              <input
                type="checkbox"
                id="copyright-agreement"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="sr-only"
              />
              {/* Custom checkbox */}
              <span
                className={`w-6 h-6 rounded-md border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                  agreed ? 'bg-violet-600 border-violet-600' : (theme === 'dark' ? 'border-slate-700 bg-slate-900' : 'border-slate-300 bg-white')
                }`}
              >
                {agreed && (
                  <svg viewBox="0 0 12 10" className="w-3.5 h-3.5">
                    <path d="M1 5l3.5 3.5L11 1" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              <span className={`text-sm font-semibold leading-relaxed ${theme === 'dark' ? "text-slate-300" : "text-slate-700"}`}>
                I confirm that this book is my <strong className={`font-bold ${theme === 'dark' ? "text-violet-400" : "text-violet-700"}`}>original, self-created work</strong>. I have not copied text, illustrations, or ideas from any other source, and I understand that publishing copied content violates our platform policy.
              </span>
            </label>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/publish-your-book"
                className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl font-black text-sm transition-all ${
                  agreed
                    ? (theme === 'dark' ? 'bg-gradient-to-r from-violet-600 to-pink-600 text-white shadow-lg shadow-violet-900/20 hover:shadow-violet-900/40 hover:scale-[1.02]' : 'bg-gradient-to-r from-violet-600 to-pink-500 text-white shadow-lg shadow-violet-200 hover:shadow-violet-300 hover:scale-[1.02]')
                    : (theme === 'dark' ? 'bg-slate-800 text-slate-600 cursor-not-allowed pointer-events-none' : 'bg-slate-100 text-slate-400 cursor-not-allowed pointer-events-none')
                }`}
                onClick={(e) => !agreed && e.preventDefault()}
              >
                Continue to Publish <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/how-to-publish"
                className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-sm transition-all ${
                  theme === 'dark' ? "bg-slate-800 text-slate-200 hover:bg-slate-700" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                Review Publishing Steps
              </Link>
            </div>

            {!agreed && (
              <p className={`mt-4 text-xs transition-colors duration-300 ${theme === 'dark' ? "text-slate-600" : "text-slate-400"}`}>
                Please tick the box above to enable the Continue to Publish button.
              </p>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default CopyrightGuide;