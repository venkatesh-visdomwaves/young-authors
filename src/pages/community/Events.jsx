import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Calendar,
    Clock,
    Users,
    ArrowRight,
    Play,
    Video,
    Mic2,
    BookOpen,
    Trophy,
    Coffee,
    ChevronRight,
    Filter,
    ArrowUpRight,
    PlayCircle
} from 'lucide-react';
import { useTheme } from "../../utils/ThemeContext";

// --- Reusable Modern Countdown ---
const Countdown = ({ date }) => {
    const [timeLeft, setTimeLeft] = useState({ d: '00', h: '00', m: '00', s: '00' });

    useEffect(() => {
        const timer = setInterval(() => {
            const now = new Date().getTime();
            const distance = new Date(date).getTime() - now;
            if (distance < 0) {
                clearInterval(timer);
                return;
            }
            setTimeLeft({
                d: String(Math.floor(distance / (1000 * 60 * 60 * 24))).padStart(2, '0'),
                h: String(Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0'),
                m: String(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0'),
                s: String(Math.floor((distance % (1000 * 60)) / 1000)).padStart(2, '0')
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [date]);

    return (
        <div className="flex gap-6">
            {Object.entries(timeLeft).map(([label, value]) => (
                <div key={label} className="text-center group">
                    <div className="text-4xl md:text-5xl font-light tracking-tighter text-white mb-1 transition-transform group-hover:scale-110 duration-500">
                        {value}
                    </div>
                    <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/40">{label === 'd' ? 'Days' : label === 'h' ? 'Hours' : label === 'm' ? 'Mins' : 'Secs'}</div>
                </div>
            ))}
        </div>
    );
};

// --- Event Card with Register Flow ---
const EventCard = ({ event }) => {
    const { theme } = useTheme();
    const [state, setState] = useState('idle'); // idle | form | registered
    const [form, setForm] = useState({ name: '', email: '' });
    const [errors, setErrors] = useState({});

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = 'Name is required';
        if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSubmit = (ev) => {
        ev.preventDefault();
        if (!validate()) return;
        setState('registered');
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className={`relative group rounded-3xl border transition-all duration-300 ${
                theme === 'dark' 
                ? 'bg-slate-900 border-slate-800 hover:shadow-[0_40px_60px_-15px_rgba(0,0,0,0.3)]' 
                : 'bg-white border-black/5 hover:shadow-[0_40px_60px_-15px_rgba(0,0,0,0.05)]'
            } hover:-translate-y-2`}
        >
            {/* Image */}
            <div className="relative h-64 overflow-hidden">
                <img src={event.img} className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" alt={event.title} />
                <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 backdrop-blur-sm rounded-full text-[9px] font-black uppercase tracking-widest border transition-colors ${
                        theme === 'dark' ? 'bg-slate-900/90 text-slate-300 border-slate-700' : 'bg-white/90 text-black border-black/5'
                    }`}>
                        {event.type}
                    </span>
                </div>
            </div>

            {/* Default Info */}
            <AnimatePresence mode="wait">
                {state === 'idle' && (
                    <motion.div
                        key="idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="p-8"
                    >
                        <p className="text-[10px] font-black uppercase tracking-widest text-[#6366f1] mb-2">{event.category}</p>
                        <h3 className={`text-2xl font-bold mb-4 leading-tight group-hover:text-[#6366f1] transition-colors ${
                            theme === 'dark' ? 'text-white' : 'text-[#1a1a1a]'
                        }`}>{event.title}</h3>
                        <div className="flex flex-wrap gap-4 mb-6">
                            <div className={`flex items-center gap-1.5 font-bold text-[10px] uppercase tracking-widest ${
                                theme === 'dark' ? 'text-slate-500' : 'text-black/40'
                            }`}>
                                <Calendar size={12} /> {event.date}
                            </div>
                            <div className={`flex items-center gap-1.5 font-bold text-[10px] uppercase tracking-widest ${
                                theme === 'dark' ? 'text-slate-500' : 'text-black/40'
                            }`}>
                                <Clock size={12} /> {event.time}
                            </div>
                        </div>
                        <p className={`text-sm leading-relaxed mb-8 line-clamp-3 ${
                            theme === 'dark' ? 'text-slate-400' : 'text-black/50'
                        }`}>{event.desc}</p>
                        <div className={`flex items-center justify-between pt-6 border-t ${
                            theme === 'dark' ? 'border-slate-800' : 'border-black/[0.03]'
                        }`}>
                            <div className="flex items-center gap-2">
                                <Users size={14} className={theme === 'dark' ? 'text-slate-600' : 'text-black/30'} />
                                <span className={`text-[10px] font-black tracking-widest uppercase ${
                                    theme === 'dark' ? 'text-slate-600' : 'text-black/30'
                                }`}>{event.members} Joined</span>
                            </div>
                            <button
                                onClick={() => setState('form')}
                                className={`flex items-center gap-2 text-xs font-black uppercase tracking-widest group-hover:text-[#6366f1] transition-all ${
                                    theme === 'dark' ? 'text-white' : 'text-black'
                                }`}
                            >
                                Register <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </button>
                        </div>
                    </motion.div>
                )}

                {/* Registration Form */}
                {state === 'form' && (
                    <motion.div
                        key="form"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -16 }}
                        className="p-8"
                    >
                        <p className="text-[10px] font-black uppercase tracking-widest text-[#6366f1] mb-1">{event.category}</p>
                        <h3 className="text-xl font-bold mb-1 leading-tight">{event.title}</h3>
                        <p className="text-black/40 text-xs mb-5">Fill in your details to register</p>
                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                            <div>
                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    value={form.name}
                                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                                    className={`w-full px-4 py-3 rounded-xl border text-sm font-medium outline-none transition-all ${
                                        errors.name 
                                        ? 'border-red-400 bg-red-50' 
                                        : (theme === 'dark' ? 'border-slate-700 bg-slate-800 text-white focus:border-[#6366f1]' : 'border-black/10 bg-black/[0.02] focus:border-[#6366f1] focus:ring-2 focus:ring-[#6366f1]/10')
                                    }`}
                                />
                                {errors.name && <p className="text-red-500 text-[10px] mt-1 font-bold">{errors.name}</p>}
                            </div>
                            <div>
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    value={form.email}
                                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                                    className={`w-full px-4 py-3 rounded-xl border text-sm font-medium outline-none transition-all ${
                                        errors.email 
                                        ? 'border-red-400 bg-red-50' 
                                        : (theme === 'dark' ? 'border-slate-700 bg-slate-800 text-white focus:border-[#6366f1]' : 'border-black/10 bg-black/[0.02] focus:border-[#6366f1] focus:ring-2 focus:ring-[#6366f1]/10')
                                    }`}
                                />
                                {errors.email && <p className="text-red-500 text-[10px] mt-1 font-bold">{errors.email}</p>}
                            </div>
                            <div className="flex gap-3 pt-1">
                                <button
                                    type="button"
                                    onClick={() => setState('idle')}
                                    className={`flex-1 py-3 rounded-xl border text-xs font-black uppercase tracking-widest transition-all ${
                                        theme === 'dark' ? 'border-slate-700 text-slate-500 hover:bg-slate-800' : 'border-black/10 text-black/50 hover:bg-black/5'
                                    }`}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                                        theme === 'dark' ? 'bg-white text-black hover:bg-slate-200' : 'bg-black text-white hover:bg-[#6366f1]'
                                    }`}
                                >
                                    Confirm
                                </button>
                            </div>
                        </form>
                    </motion.div>
                )}

                {/* Registered State */}
                {state === 'registered' && (
                    <motion.div
                        key="registered"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="p-8 relative"
                    >
                        <p className="text-[10px] font-black uppercase tracking-widest text-[#6366f1] mb-2">{event.category}</p>
                        <h3 className={`text-2xl font-bold mb-4 leading-tight transition-colors ${theme === 'dark' ? 'text-white/40' : 'text-black/40'}`}>{event.title}</h3>
                        <div className="flex flex-wrap gap-4 mb-6">
                            <div className={`flex items-center gap-1.5 font-bold text-[10px] uppercase tracking-widest ${theme === 'dark' ? 'text-slate-600' : 'text-black/30'}`}>
                                <Calendar size={12} /> {event.date}
                            </div>
                            <div className={`flex items-center gap-1.5 font-bold text-[10px] uppercase tracking-widest ${theme === 'dark' ? 'text-slate-600' : 'text-black/30'}`}>
                                <Clock size={12} /> {event.time}
                            </div>
                        </div>
                        <p className={`text-sm leading-relaxed mb-8 line-clamp-3 ${theme === 'dark' ? 'text-slate-600' : 'text-black/30'}`}>{event.desc}</p>
                        <div className={`flex items-center justify-between pt-6 border-t ${theme === 'dark' ? 'border-slate-800' : 'border-black/[0.03]'}`}>
                            <div className="flex items-center gap-2">
                                <Users size={14} className={theme === 'dark' ? 'text-slate-700' : 'text-black/20'} />
                                <span className={`text-[10px] font-black tracking-widest uppercase ${theme === 'dark' ? 'text-slate-700' : 'text-black/20'}`}>{event.members + 1} Joined</span>
                            </div>
                        </div>
                        {/* REGISTERED Stamp */}
                        <motion.div
                            initial={{ scale: 0.4, opacity: 0, rotate: -15 }}
                            animate={{ scale: 1, opacity: 1, rotate: -12 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}
                            className="absolute inset-0 flex items-center justify-center pointer-events-none"
                        >
                            <div className={`px-8 py-4 rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.12)] border-4 border-[#6366f1] ${theme === 'dark' ? 'bg-slate-900' : 'bg-white'}`}>
                                <span className="text-2xl font-black uppercase tracking-[0.25em] text-[#6366f1]">Registered</span>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

const Events = () => {
    const { theme } = useTheme();
    const [filter, setFilter] = useState("All");

    const categories = [
        { id: "All", label: "All Events", icon: <Filter size={14} /> },
        { id: "Workshops", label: "Writing Workshops", icon: <Video size={14} /> },
        { id: "Meetups", label: "Author Meetups", icon: <Mic2 size={14} /> },
        { id: "Storytelling", label: "Storytelling", icon: <BookOpen size={14} /> },
        { id: "Competitions", label: "Competitions", icon: <Trophy size={14} /> },
    ];

    const events = [
        {
            id: 1,
            title: "The Art of Character Development",
            category: "Workshops",
            date: "Oct 12, 2024",
            time: "10:00 AM",
            desc: "An advanced masterclass on creating complex, relatable characters for modern fiction.",
            members: 84,
            img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=1000",
            type: "Online"
        },
        {
            id: 2,
            title: "National Youth Storytelling Contest",
            category: "Competitions",
            date: "Nov 05, 2024",
            time: "02:00 PM",
            desc: "Our annual competition where young voices compete for the 'Gold Pen' scholarship.",
            members: 420,
            img: "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&q=80&w=1000",
            type: "In-Person"
        },
        {
            id: 3,
            title: "Interactive Author Q&A",
            category: "Meetups",
            date: "Dec 15, 2024",
            time: "06:00 PM",
            desc: "Discuss writing habits and publishing secrets with award-winning young authors.",
            members: 156,
            img: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=1000",
            type: "Hybrid"
        },
        {
            id: 4,
            title: "World Building Through Words",
            category: "Storytelling",
            date: "Jan 10, 2025",
            time: "11:00 AM",
            desc: "A deep dive into constructing rich, immersive fictional worlds that captivate readers of all ages.",
            members: 98,
            img: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=1000",
            type: "Online"
        },
        {
            id: 5,
            title: "Poetry & Prose Sprint",
            category: "Workshops",
            date: "Feb 22, 2025",
            time: "03:00 PM",
            desc: "A high-energy creative sprint where young writers craft short stories and poems in real time with live feedback.",
            members: 212,
            img: "https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?auto=format&fit=crop&q=80&w=1000",
            type: "In-Person"
        }
    ];

    const filtered = filter === "All" ? events : events.filter(e => e.category === filter);

    return (
        <div className={`min-h-screen transition-colors duration-300 selection:bg-black selection:text-white ${
            theme === 'dark' ? 'bg-slate-950 text-white' : 'bg-[#fafbfc] text-[#1a1a1a]'
        }`}>

            {/* ── HERO BANNER ─────────────────────────────────────────── */}
            <section className="w-full mb-8">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="relative w-full overflow-hidden group pt-10 pb-6 md:pb-8"
                >
                    <img
                        src="https://images.unsplash.com/photo-1513001900722-370f803f498d?auto=format&fit=crop&q=80&w=2000"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                        alt="Hero"
                    />
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />

                    <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 flex flex-col md:flex-row md:items-end justify-between gap-10">
                        <div className="max-w-2xl">
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-white/80 mb-4 border border-white/10">
                                Coming Soon
                            </div>
                            <h1 className="text-5xl md:text-7xl font-light text-white leading-tight tracking-tighter mb-4">
                                Global Writers <br /> <span className="font-serif italic text-white/50">Summit 2024</span>
                            </h1>
                            <p className="text-white/60 text-lg md:text-xl font-medium max-w-lg leading-relaxed mb-6">
                                The most anticipated gathering for young authors. Masterclasses, networking, and celebration.
                            </p>
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => document.getElementById('upcoming-experiences')?.scrollIntoView({ behavior: 'smooth' })}
                                className="px-10 py-5 bg-white text-black rounded-full font-bold text-xs uppercase tracking-widest flex items-center gap-3 transition-shadow hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
                            >
                                Join the Waitlist <ArrowRight size={16} />
                            </motion.button>
                        </div>

                        <div className="flex flex-col items-start md:items-end">
                            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 mb-4">Event Begins In</p>
                            <Countdown date="2026-03-16T10:13:41" />
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* ── FILTER NAVIGATION ───────────────────────────────────── */}
            <section className="py-3 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className={`flex items-center gap-2 backdrop-blur-3xl p-2 rounded-full border shadow-sm w-fit mx-auto overflow-x-auto no-scrollbar transition-colors ${
                        theme === 'dark' ? 'bg-slate-900/50 border-slate-800' : 'bg-white/50 border-black/[0.03]'
                    }`}>
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setFilter(cat.id)}
                                className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold transition-all duration-300 ${filter === cat.id
                                        ? (theme === 'dark' ? 'bg-white text-black shadow-xl shadow-white/5' : 'bg-black text-white shadow-xl shadow-black/10')
                                        : (theme === 'dark' ? 'text-slate-400 hover:text-white hover:bg-white/5' : 'text-black/40 hover:text-black hover:bg-black/5')
                                    }`}
                            >
                                {cat.icon}
                                <span>{cat.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── EVENTS LIST ─────────────────────────────────────────── */}
            <section id="upcoming-experiences" className="py-8 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className={`flex items-end justify-between mb-8 border-b pb-4 transition-colors ${
                        theme === 'dark' ? 'border-slate-800' : 'border-black/5'
                    }`}>
                        <div>
                            <h2 className="text-4xl font-light tracking-tighter mb-2">Upcoming Experiences</h2>
                            <p className={`${theme === 'dark' ? 'text-slate-500' : 'text-black/40'} font-medium`}>Curated workshops and events for the curious writer.</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <AnimatePresence mode="popLayout">
                            {filtered.map((event) => (
                                <EventCard key={event.id} event={event} />
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </section>

            {/* ── PAST ARCHIVE ────────────────────────────────────────── */}
            <section className={`py-10 px-6 overflow-hidden relative transition-colors ${
                theme === 'dark' ? 'bg-slate-900' : 'bg-white'
            }`}>
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="mb-8">
                        <h2 className="text-4xl font-light tracking-tighter mb-4">Past Highlights</h2>
                        <p className={`max-w-xl font-medium leading-relaxed ${
                            theme === 'dark' ? 'text-slate-500' : 'text-black/40'
                        }`}>
                            Explore the archives of our previous masterclasses. Recorded sessions and shared resources available for members.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {[
                            { id: 1, img: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=1000" },
                            { id: 2, img: "https://images.unsplash.com/photo-1516414447565-b14be0adf13e?auto=format&fit=crop&q=80&w=1000" },
                            { id: 3, img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=1000" }
                        ].map((event, i) => (
                            <motion.div
                                key={event.id}
                                whileHover={{ y: -5 }}
                                className="relative h-72 rounded-[2rem] overflow-hidden group cursor-pointer"
                            >
                                <img
                                    src={event.img}
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                    alt="Gallery"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        <PlayCircle size={28} className="text-black" />
                                    </div>
                                </div>
                                <div className="absolute bottom-6 left-6 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                    <p className="text-[10px] font-black uppercase tracking-widest mb-1 text-white/60">Workshop 0{i}</p>
                                    <h4 className="font-bold text-lg">World Building Masterclass</h4>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── FOOTER CTA ──────────────────────────────────────────── */}
            <section className="py-10 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative overflow-hidden rounded-[2.5rem] p-10 md:p-14"
                        style={{
                            background: theme === 'dark' 
                                ? 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 40%, #312e81 100%)' 
                                : 'linear-gradient(135deg, #eef2ff 0%, #ede9fe 40%, #fce7f3 100%)',
                        }}
                    >
                        {/* Decorative blobs */}
                        <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-indigo-300/30 blur-3xl pointer-events-none" />
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-violet-300/30 blur-3xl pointer-events-none" />

                        <div className="relative z-10 max-w-xl mx-auto">
                            <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-5 border transition-colors ${
                                theme === 'dark' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' : 'bg-indigo-100 text-indigo-600 border-indigo-200'
                            }`}>
                                Stay in the loop
                            </span>
                            <h2 className={`text-3xl md:text-4xl font-light tracking-tighter mb-3 leading-tight ${
                                theme === 'dark' ? 'text-white' : 'text-indigo-950'
                            }`}>
                                Don't miss the{' '}
                                <span className="font-serif italic text-indigo-400">next chapter.</span>
                            </h2>
                            <p className={`${theme === 'dark' ? 'text-slate-400' : 'text-indigo-400'} text-sm font-medium mb-8 leading-relaxed`}>
                                Stay updated on new events and scholarships for young writers.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                                <input
                                    type="email"
                                    placeholder="Your Email"
                                    className={`flex-grow px-5 py-3.5 rounded-full backdrop-blur border text-sm font-medium placeholder:text-indigo-300 outline-none focus:ring-2 focus:ring-indigo-300 transition-all ${
                                        theme === 'dark' ? 'bg-slate-900/50 border-slate-700 text-white' : 'bg-white/70 border-indigo-200 text-indigo-900'
                                    }`}
                                />
                                <button className={`px-7 py-3.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all active:scale-95 shadow-lg whitespace-nowrap ${
                                    theme === 'dark' ? 'bg-white text-black hover:bg-slate-100 shadow-white/5' : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200'
                                }`}>
                                    Subscribe
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
        </div>
    );
};

export default Events;
