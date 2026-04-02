import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Star, MapPin, Users, Heart, BookOpen, UserPlus, Share2,
    TrendingUp, Award, PenTool, MessageSquare, ShoppingCart, Activity,
    Eye, Sparkles, Clock, Globe, Twitter, Instagram, Navigation, Layout,
    ChevronRight, Zap, Target, Coffee, ShieldCheck, Trophy, Sparkle, IndianRupee
} from "lucide-react";
import { Link } from "react-router-dom";
import { useTheme } from "../../utils/ThemeContext";

const AuthorProfile = () => {
    const { theme } = useTheme();
    const [activeTab, setActiveTab] = useState("bookshelf");

    const author = {
        name: "Ananya Sharma",
        username: "@ananya_writes",
        level: 82,
        rank: "#4 in Mumbai Writers",
        bio: "Bestselling teen author & poet. I weave tales of magical realism set in modern Indian cities, finding the extraordinary in the extraordinary, one chapter at a time. Bridge local folklore with futuristic tech.",
        location: "New Delhi, India",
        school: "Delhi Public School, R.K. Puram",
        joined: "Aug 2023",
        mantra: "The ordinary is a canvas for the extraordinary.",
        achievements: [
            { id: 1, name: "Diamond Author", icon: <Award />, color: "text-cyan-400", bg: "bg-cyan-500/10" },
            { id: 2, name: "Prolific Creator", icon: <PenTool />, color: "text-fuchsia-400", bg: "bg-fuchsia-500/10" },
            { id: 3, name: "Master Storyteller", icon: <Sparkles />, color: "text-amber-400", bg: "bg-amber-500/10" }
        ],
        stats: [
            { label: "PUBLISHED", value: "18", icon: <BookOpen className="w-6 h-6" />, color: "text-amber-500", bg: "bg-amber-50" },
            { label: "FOLLOWERS", value: "12.5K", icon: <Users className="w-6 h-6" />, color: "text-cyan-500", bg: "bg-cyan-50" },
            { label: "TOTAL READS", value: "120K", icon: <Eye className="w-6 h-6" />, color: "text-fuchsia-500", bg: "bg-fuchsia-50" },
            { label: "EARNINGS", value: "₹45,200", icon: <IndianRupee className="w-6 h-6" />, color: "text-emerald-500", bg: "bg-emerald-50" }
        ],
        genes: [
            { name: "Magical Realism", level: 95 },
            { name: "Character Depth", level: 88 },
            { name: "World Building", level: 92 },
            { name: "Plot Twists", level: 85 }
        ]
    };

    const bookshelf = [
        { id: 1, title: "Echoes of Connaught Place", genre: "Magical Realism", rating: 4.9, reads: "45K", price: "₹299", img: "https://i.pinimg.com/736x/2b/75/57/2b7557ecc9cd686c63b45271f827d3fa.jpg" },
        { id: 2, title: "The Metro Paradox", genre: "Sci-Fi Thriller", rating: 4.8, reads: "32K", price: "₹250", img: "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?auto=format&fit=crop&q=80&w=600" },
        { id: 3, title: "Cyber Chai", genre: "Cyberpunk", rating: 4.6, reads: "15K", price: "₹299", img: "https://i.pinimg.com/736x/54/a4/77/54a477f8d1943d6dbfcaca47eabd1fb4.jpg" }
    ];

    return (
        <div className={`min-h-screen font-['Outfit',_sans-serif] selection:bg-indigo-500 selection:text-white transition-colors duration-500 ${theme === 'dark' ? 'bg-[#0b0f1a] text-slate-100' : 'bg-slate-50 text-slate-900'}`}>

            {/* HERO SECTION - BRANDED */}
            <section className="relative h-[45vh] md:h-[55vh] flex items-end justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://i.pinimg.com/1200x/99/fe/d1/99fed122b945ab9a597e2371389ebece.jpg"
                        className="w-full h-full object-cover opacity-60 scale-105"
                        alt="Author Branding"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-b ${theme === 'dark' ? 'from-slate-950/20 via-slate-950/60 to-slate-950' : 'from-indigo-900/10 via-white/40 to-white'}`} />
                    <div className="absolute inset-0 backdrop-blur-[2px]" />
                </div>

                <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-12">
                    <div className="flex flex-col md:flex-row items-center md:items-end gap-8 text-center md:text-left">
                        {/* THE AVATAR GLASS */}
                        <div className="shrink-0 relative">
                            <div className="w-40 h-40 md:w-48 md:h-48 rounded-[32px] p-1.5 bg-gradient-to-br from-indigo-500 to-purple-600 shadow-2xl relative group">
                                <img src="https://i.pinimg.com/736x/d2/69/3f/d2693ffdc95b2e0cbd6109cf938264e3.jpg" className={`w-full h-full object-cover rounded-[26px] border-4 ${theme === 'dark' ? 'border-[#0b0f1a]' : 'border-white'}`} alt={author.name} />
                                <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-white text-indigo-600 rounded-2xl flex items-center justify-center border-4 border-slate-50 shadow-xl font-black text-xs">
                                    P{author.rank.split(' ')[0]}
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 space-y-6 pb-2">
                            <div className="space-y-2">
                                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                                    <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none">{author.name}</h1>
                                    <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${theme === 'dark' ? 'bg-indigo-500/20 text-indigo-400' : 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'}`}>
                                        Level {author.level} Author
                                    </div>
                                </div>
                                <p className="text-lg md:text-xl font-bold text-slate-500 tracking-tight">{author.username} • {author.rank}</p>
                            </div>

                            <div className="flex flex-wrap justify-center md:justify-start gap-3">
                                <button className="px-8 py-3 bg-indigo-600 text-white font-black rounded-2xl hover:bg-slate-900 transition-all shadow-xl shadow-indigo-600/20 flex items-center gap-2">
                                    <UserPlus className="w-5 h-5" /> Follow Author
                                </button>
                                <button className={`px-8 py-3 rounded-2xl border transition-all flex items-center gap-2 ${theme === 'dark' ? 'bg-slate-800 border-slate-700 hover:bg-slate-700' : 'bg-white border-slate-200 hover:bg-slate-50 shadow-sm'}`}>
                                    <MessageSquare className="w-5 h-5" /> Message
                                </button>
                                <button className={`p-3 rounded-2xl border transition-all ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
                                    <Share2 className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <main className="max-w-7xl mx-auto px-6 py-12 grid lg:grid-cols-12 gap-12">

                {/* LEFT COLUMN - THE IDENTITY */}
                <div className="lg:col-span-4 space-y-10">

                    {/* CORE BIO */}
                    <div className={`p-8 rounded-[32px] border ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-white shadow-xl shadow-slate-200/50'}`}>
                        <h3 className="text-xl font-black mb-6 tracking-tight">Author Identity</h3>
                        <p className="text-lg leading-relaxed text-slate-500 mb-8 font-light italic">"{author.bio}"</p>

                        <div className="space-y-4">
                            <div className="flex items-center gap-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
                                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-rose-500"><MapPin /></div>
                                {author.location}
                            </div>
                            <div className="flex items-center gap-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
                                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-blue-500"><Users /></div>
                                {author.school}
                            </div>
                            <div className="flex items-center gap-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
                                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-amber-500"><Clock /></div>
                                Joined {author.joined}
                            </div>
                        </div>

                        <div className="mt-10 pt-10 border-t border-slate-100 dark:border-slate-800 flex justify-center gap-6">
                            <a href="#" className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all"><Twitter className="w-5 h-5" /></a>
                            <a href="#" className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all"><Instagram className="w-5 h-5" /></a>
                            <a href="#" className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all"><Globe className="w-5 h-5" /></a>
                        </div>
                    </div>

                    {/* LITERARY TRAITS */}
                    <div className={`p-8 rounded-[32px] border ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-white shadow-xl shadow-slate-200/50'}`}>
                        <h3 className="text-xl font-black mb-8 flex items-center gap-3">
                            <Activity className="w-6 h-6 text-rose-500" /> Literary Traits
                        </h3>
                        <div className="space-y-8">
                            {[
                                { name: "World Building", level: 98, color: "bg-cyan-400" },
                                { name: "Character Arc", level: 92, color: "bg-fuchsia-500" },
                                { name: "Plot Twists", level: 88, color: "bg-orange-500" },
                                { name: "Emotional Depth", level: 95, color: "bg-rose-500" }
                            ].map(trait => (
                                <div key={trait.name} className="space-y-2">
                                    <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                                        <span>{trait.name}</span>
                                        <span>{trait.level}%</span>
                                    </div>
                                    <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${trait.level}%` }}
                                            transition={{ duration: 1.5, ease: "easeOut" }}
                                            className={`h-full ${trait.color} rounded-full`}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ACHIEVEMENTS */}
                    <div className={`p-8 rounded-[32px] border ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-white shadow-xl shadow-slate-200/50'}`}>
                        <h3 className="text-xl font-black mb-8 flex items-center gap-3">
                            <Trophy className="w-6 h-6 text-amber-500" /> Achievements
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { id: 1, name: "Diamond Author", icon: <Award className="w-6 h-6" />, color: "bg-cyan-500", glow: "shadow-cyan-500/50" },
                                { id: 2, name: "Prolific Creator", icon: <PenTool className="w-6 h-6" />, color: "bg-fuchsia-500", glow: "shadow-fuchsia-500/50" },
                                { id: 3, name: "Top Rated", icon: <Star className="w-6 h-6" />, color: "bg-amber-500", glow: "shadow-amber-500/50" },
                                { id: 4, name: "Trendsetter", icon: <TrendingUp className="w-6 h-6" />, color: "bg-emerald-500", glow: "shadow-emerald-500/50" }
                            ].map(a => (
                                <div key={a.id} className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 flex flex-col items-center gap-4 group hover:scale-105 transition-all cursor-pointer">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg ${a.color} ${a.glow} transition-transform group-hover:scale-110`}>
                                        {a.icon}
                                    </div>
                                    <span className="font-bold text-[10px] text-slate-800 dark:text-slate-200 text-center uppercase tracking-widest">{a.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN - THE CONTENT */}
                <div className="lg:col-span-8 space-y-12">

                    {/* PERFORMANCE STRIP */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {author.stats.map((s, i) => (
                            <div key={i} className={`p-6 rounded-2xl border flex items-center gap-5 transition-all hover:shadow-lg ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-sm shadow-slate-200/50'}`}>
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${theme === 'dark' ? 'bg-white/5' : s.bg} ${s.color}`}>
                                    {s.icon}
                                </div>
                                <div className="space-y-0.5">
                                    <div className={`text-2xl font-black tracking-tight tabular-nums ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{s.value}</div>
                                    <div className="text-[10px] font-black uppercase text-slate-400 tracking-[0.1em]">{s.label}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* TABS COMPONENT */}
                    <div className="space-y-8">
                        <div className={`p-2 rounded-[24px] border flex gap-2 overflow-x-auto ${theme === 'dark' ? 'bg-slate-900 border-slate-800 shadow-none' : 'bg-white border-white shadow-xl shadow-slate-200/50'}`}>
                            {[
                                { id: "bookshelf", label: "Bookshelf", i: <BookOpen className="w-4 h-4" /> },
                                { id: "drafts", label: "Current Drafts", i: <PenTool className="w-4 h-4" /> },
                                { id: "logs", label: "Activity Logs", i: <Activity className="w-4 h-4" /> },
                                { id: "reviews", label: "Reader Reviews", i: <MessageSquare className="w-4 h-4" /> }
                            ].map(t => (
                                <button
                                    key={t.id}
                                    onClick={() => setActiveTab(t.id)}
                                    className={`flex items-center gap-2 px-6 py-3.5 rounded-[18px] text-sm font-bold transition-all whitespace-nowrap ${activeTab === t.id
                                            ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
                                            : "text-slate-400 hover:text-slate-800 dark:hover:text-white"
                                        }`}
                                >
                                    {t.i} {t.label}
                                </button>
                            ))}
                        </div>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="min-h-[400px]"
                            >
                                {activeTab === "bookshelf" && (
                                    <div className="grid md:grid-cols-2 gap-8">
                                        {bookshelf.map(book => (
                                            <div key={book.id} className={`group rounded-[40px] overflow-hidden border transition-all hover:shadow-2xl ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-white'}`}>
                                                <div className="h-72 overflow-hidden relative">
                                                    <img src={book.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={book.title} />
                                                    <div className="absolute top-6 left-6 bg-black/60 backdrop-blur-md px-4 py-2 rounded-xl text-[10px] font-black text-white uppercase tracking-widest">{book.genre}</div>
                                                    <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-black text-indigo-600 shadow-md flex items-center gap-1">
                                                        <Star className="w-4 h-4 fill-current" /> {book.rating}
                                                    </div>
                                                </div>
                                                <div className="p-8 space-y-6">
                                                    <h3 className="text-2xl font-black leading-tight">{book.title}</h3>
                                                    <div className="flex justify-between items-center text-sm font-bold text-slate-500">
                                                        <span className="flex items-center gap-2"><Eye className="w-4 h-4" /> {book.reads} views</span>
                                                        <span className="text-emerald-500">Available Now</span>
                                                    </div>
                                                    <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                                                        <span className="text-3xl font-black tabular-nums">{book.price}</span>
                                                        <button className="px-8 py-3 bg-indigo-600 text-white font-black rounded-2xl hover:scale-105 transition-all shadow-lg shadow-indigo-600/20">Read Clip</button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                        <Link to="/marketplace" className={`rounded-[40px] border-4 border-dashed border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center p-12 group transition-all hover:bg-indigo-50 dark:hover:bg-slate-900/50 hover:border-indigo-500/50`}>
                                            <div className="w-20 h-20 rounded-[30px] bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                                                <ShoppingCart className="w-10 h-10" />
                                            </div>
                                            <h4 className="text-2xl font-black mb-2">Visit Marketplace</h4>
                                            <p className="text-slate-500 font-bold">Discover more works by Ananya</p>
                                        </Link>
                                    </div>
                                )}

                                {activeTab === "drafts" && (
                                    <div className="grid md:grid-cols-2 gap-8">
                                        {[
                                            { t: "Neon Nights in Old Delhi", p: 85, g: "Cyberpunk", w: "45K Words", ch: 14 },
                                            { t: "The Monsoon Protocol", p: 42, g: "Thriller", w: "12K Words", ch: 5 },
                                            { t: "Echoes of Silence (Poetry)", p: 92, g: "Poetry", w: "8K Words", ch: 28 }
                                        ].map((draft, i) => (
                                            <div key={i} className={`p-10 rounded-[40px] border transition-all hover:border-indigo-500/50 ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-white shadow-xl'}`}>
                                                <div className="flex justify-between items-start mb-10">
                                                    <div>
                                                        <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500 block mb-2">{draft.g}</span>
                                                        <h3 className="text-2xl font-black leading-tight">{draft.t}</h3>
                                                    </div>
                                                    <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 rounded-2xl flex items-center justify-center text-indigo-600"><PenTool className="w-5 h-5" /></div>
                                                </div>
                                                <div className="space-y-6">
                                                    <div className="flex justify-between font-black text-sm text-slate-500">
                                                        <span className="flex items-center gap-2"><Layout className="w-4 h-4" /> {draft.ch} Chapters</span>
                                                        <span>{draft.p}%</span>
                                                    </div>
                                                    <div className="h-3 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden p-0.5">
                                                        <motion.div initial={{ width: 0 }} whileInView={{ width: `${draft.p}%` }} className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full" />
                                                    </div>
                                                    <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                                                        <span className="font-black text-xs text-slate-400">{draft.w} written</span>
                                                        <Link to="/writer-pad" className="text-sm font-black text-indigo-500 hover:text-indigo-400 transition-colors">Resume Writing</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                        <Link to="/writer-pad" className={`rounded-[40px] border-4 border-dashed border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center p-12 group transition-all hover:bg-slate-900/50 hover:border-indigo-500/50`}>
                                            <div className="w-16 h-16 rounded-2xl bg-indigo-600 text-white flex items-center justify-center mb-6 shadow-xl shadow-indigo-600/30 font-black text-2xl">+</div>
                                            <h4 className="text-2xl font-black mb-2">New Draft</h4>
                                            <p className="text-slate-500 font-bold">Start a new story today</p>
                                        </Link>
                                    </div>
                                )}

                                {activeTab === "logs" && (
                                    <div className={`p-10 rounded-[40px] border ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-white shadow-xl'}`}>
                                        <div className="space-y-12">
                                            {[
                                                { a: "Drafted 1,250 words", d: "Today, 10:24 AM", t: "Neon Nights in Old Delhi", i: <PenTool className="text-indigo-500" /> },
                                                { a: "Drafted 840 words", d: "Yesterday, 06:15 PM", t: "Neon Nights in Old Delhi", i: <PenTool className="text-indigo-500" /> },
                                                { a: "Modified 5 chapters", d: "2 days ago", t: "The Monsoon Protocol", i: <Layout className="text-blue-500" /> },
                                                { a: "New review received", d: "3 days ago", t: "Echoes of Connaught Place", i: <Star className="text-amber-500" /> },
                                                { a: "Published new clip", d: "1 week ago", t: "Cyber Chai", i: <Globe className="text-emerald-500" /> }
                                            ].map((log, i) => (
                                                <div key={i} className="flex gap-8 relative group">
                                                    {i < 4 && <div className="absolute top-12 left-6 bottom-0 w-0.5 bg-slate-100 dark:bg-slate-800" />}
                                                    <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 border border-transparent group-hover:border-indigo-500/30 transition-all">
                                                        {log.i}
                                                    </div>
                                                    <div className="space-y-2">
                                                        <div className="flex flex-wrap items-center gap-3">
                                                            <span className="font-black text-lg">{log.a}</span>
                                                            <span className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[10px] font-black text-slate-500 uppercase tracking-widest">{log.d}</span>
                                                        </div>
                                                        <p className="text-sm font-bold text-indigo-500">{log.t}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {activeTab === "reviews" && (
                                    <div className="space-y-6">
                                        {[
                                            { u: "Priya Sharma", b: "Echoes of Connaught Place", c: "Arjun's writing brings Delhi to life in ways I never imagined. The magical elements feel so real!", r: 5, a: "PS" },
                                            { u: "Vikram Singh", b: "The Metro Paradox", c: "Mind-bending plot twists! Couldn't put it down until 3 AM. A master of the genre.", r: 5, a: "VS" },
                                            { u: "Neha Gupta", b: "Monsoon Chronicles", c: "Beautifully written. The characters feel like friends by the end of the first chapter.", r: 4, a: "NG" }
                                        ].map((review, i) => (
                                            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className={`p-8 rounded-[40px] border ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-white shadow-xl'}`}>
                                                <div className="flex justify-between items-center mb-6">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center font-black">{review.a}</div>
                                                        <div><h4 className="font-black text-lg leading-none">{review.u}</h4><p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mt-2">{review.b}</p></div>
                                                    </div>
                                                    <div className="flex gap-1 text-amber-500">
                                                        {[...Array(5)].map((_, j) => <Star key={j} className={`w-4 h-4 ${j < review.r ? 'fill-current' : 'opacity-20'}`} />)}
                                                    </div>
                                                </div>
                                                <p className="text-xl text-slate-500 font-light italic leading-relaxed">"{review.c}"</p>
                                            </motion.div>
                                        ))}
                                    </div>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </main>

        </div>
    );
};

export default AuthorProfile;
