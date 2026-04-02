import React, { useState } from 'react';
import {
    BookOpen, Lightbulb, Star, Sparkles, Layers,
    Quote, Feather, AlignLeft, Type, Navigation,
    Edit3, Target, PenTool, Layout, FileText, Bookmark,
    Award, TrendingUp, Zap, Clock, Users, CheckCircle, Brain, ChevronRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from "../../utils/ThemeContext";
import LearningLayout from '../../components/learning/LearningLayout';

const BookCompositionGuide = () => {
    const navigate = useNavigate();
    const { theme } = useTheme();
    const [activeFootprint, setActiveFootprint] = useState(0);
    const [activeQuote, setActiveQuote] = useState(0);

    const bookStats = [
        { num: "8", label: "Composition Phases", icon: <Clock className="w-8 h-8" />, color: "from-blue-500 to-cyan-400", desc: "The journey from your first seed of an idea to a fully published masterpiece." },
        { num: "4", label: "Core Components", icon: <Layers className="w-8 h-8" />, color: "from-purple-500 to-pink-500", desc: "The essential sections every professional book needs to be complete." },
        { num: "100%", label: "Creative Control", icon: <Zap className="w-8 h-8" />, color: "from-amber-400 to-orange-500", desc: "You are the architect of your own literary world, from cover to cover." },
        { num: "∞", label: "Legacy Potential", icon: <Sparkles className="w-8 h-8" />, color: "from-emerald-400 to-teal-500", desc: "A finished book is a permanent artifact of your thoughts and creativity." }
    ];

    const milestones = [
        { year: "Phase 1", title: "The Idea", description: "Every book starts as a tiny seed. This is the brainstorming phase where you ask 'What If?', draw character sketches, and map out big events.", icon: <Lightbulb className="w-8 h-8 text-white" /> },
        { year: "Phase 2", title: "The Outline", description: "An outline is your story's skeleton. It breaks down your book chapter by chapter, ensuring the beginning hooks the reader.", icon: <Layout className="w-8 h-8 text-white" /> },
        { year: "Phase 3", title: "The Rough Draft", description: "Write from start to finish without looking back. Silence your inner editor—just get the words on the page, messy or not.", icon: <PenTool className="w-8 h-8 text-white" /> },
        { year: "Phase 4", title: "Developmental Edit", description: "Look at the big picture. Are there plot holes? Do the characters feel real? Rewrite entire chapters if needed.", icon: <Brain className="w-8 h-8 text-white" /> },
        { year: "Phase 5", title: "Line Edit", description: "Zoom in on the details. Fix awkward sentences, choose stronger verbs, check punctuation, and ensure flawless grammar.", icon: <Edit3 className="w-8 h-8 text-white" /> },
        { year: "Phase 6", title: "Formatting", description: "Books need to look good. Select beautiful fonts, create proper margins, and structure your chapter headings.", icon: <Type className="w-8 h-8 text-white" /> }
    ];

    const mentorshipFeatures = [
        { title: "Develop Empathy", description: "When writing a book, you must put yourself in the shoes of different characters, teaching you to understand perspectives outside your own." },
        { title: "Sustain Focus", description: "A book is a marathon, not a sprint. Finishing one teaches incredible discipline, patience, and long-term commitment." },
        { title: "Master Structure", description: "Learning to compose a full book trains your brain to organize complex, sprawling ideas into logical, easy-to-follow sequences." }
    ];

    const teamMembers = [
        { name: "Front Matter", role: "Title, Preface & Contents", icon: <BookOpen className="w-8 h-8 text-white" />, color: "from-blue-500 to-cyan-400", desc: "The front matter introduces your book. It includes the title page, dedication, and table of contents.", image: "/images/learning/Book-front-cover.jpg" },
        { name: "Chapters", role: "The Main Body", icon: <AlignLeft className="w-8 h-8 text-white" />, color: "from-purple-500 to-pink-500", desc: "Chapters break your book into digestible sections. Each chapter should have a clear focus and a strong opening.", image: "/images/learning/Book-chapter.jpg" },
        { name: "Illustrations", role: "Images & Diagrams", icon: <Sparkles className="w-8 h-8 text-white" />, color: "from-amber-400 to-orange-500", desc: "Great books often use visuals to reinforce text. Diagrams and illustrations help readers remember your content.", image: "/images/learning/Illustrations-book.jpg" },
        { name: "Back Matter", role: "Index & References", icon: <Layers className="w-8 h-8 text-white" />, color: "from-emerald-400 to-teal-500", desc: "The back matter wraps up the book professionally. An index and author bio add credibility and completeness.", image: "/images/learning/Book-backCover.jpg" }
    ];

    const heritageStats = [
        { year: "Habit 1", label: "Write Every Single Day", icon: <PenTool className="w-6 h-6 text-amber-500" /> },
        { year: "Habit 2", label: "Read In Your Genre", icon: <BookOpen className="w-6 h-6 text-indigo-500" /> },
        { year: "Habit 3", label: "Accept Imperfect Drafts", icon: <Edit3 className="w-6 h-6 text-rose-500" /> },
        { year: "Habit 4", label: "Seek Honest Feedback", icon: <Users className="w-6 h-6 text-emerald-500" /> }
    ];

    const printSteps = [
        { title: "Graphic Novels", desc: "A blend of traditional text and visual storytelling, perfect for high-action adventures.", icon: <Sparkles className="w-10 h-10" />, colorFront: "text-amber-500", bgBack: "bg-amber-500", iconBack: "bg-amber-600/50" },
        { title: "Picture Books", desc: "Highly visual and concise, where illustrations carry as much weight as the words.", icon: <Layout className="w-10 h-10" />, colorFront: "text-emerald-500", bgBack: "bg-emerald-500", iconBack: "bg-emerald-600/50" },
        { title: "Chapter Books", desc: "Focusing on narrative depth and character growth, moving away from heavy illustration.", icon: <FileText className="w-10 h-10" />, colorFront: "text-purple-500", bgBack: "bg-purple-500", iconBack: "bg-purple-600/50" }
    ];

    const footprintData = [
        { state: "Concept", schools: "Phase 1", students: "Ideas", focus: "Brainstorm your core message. Ask yourself: What do I want readers to feel or experience?" },
        { state: "Outlining", schools: "Phase 2", students: "Planning", focus: "Create a chapter outline. Decide what happens in each section and how they connect for a smooth flow." },
        { state: "Writing", schools: "Phase 3", students: "Creating", focus: "Write your first draft without perfect grammar. The goal is momentum—just get the story out!" },
        { state: "Publishing", schools: "Phase 4", students: "Finishing", focus: "Revise for clarity, design your layout, and prepare for publication. Command respect with a polished book." }
    ];

    const bookTips = [
        { icon: <Target className="w-8 h-8 text-amber-500" />, title: "Know Your Ending", desc: "Before you start chapter 1, know where the story ends. This keeps your middle from wandering.", image: "/images/learning/Target.jpg" },
        { icon: <Zap className="w-8 h-8 text-emerald-500" />, title: "Hook Them Fast", desc: "Your first page should pull the reader in immediately with a question or a problem.", image: "/images/learning/Hook.jpg" },
        { icon: <Layers className="w-8 h-8 text-purple-500" />, title: "Consistent Pacing", desc: "Balance long descriptions with fast action to keep the reader's heart racing.", image: "/images/learning/Pacing.jpg" }
    ];

    const compositionChecklist = [
        { check: "Is the character's goal clear?", done: true },
        { check: "Does each chapter end on a hook?", done: false },
        { check: "Are there any major plot holes?", done: false },
        { check: "Is the formatting consistent?", done: true },
        { check: "Have you proofread twice?", done: false },
        { check: "Is the cover design eye-catching?", done: false }
    ];

    const famousQuotes = [
        { quote: "A book is a garden, an orchard, a storehouse, a party, a company by the way, a counselor, a multitude of counselors.", author: "Charles Baudelaire", image: "/images/learning/Vocabulary.jpg", color: "from-blue-600/90 to-indigo-900/90" },
        { quote: "If there's a book that you want to read, but it hasn't been written yet, then you must write it.", author: "Toni Morrison", image: "/images/learning/Impact-of-Writing.jpg", color: "from-amber-600/90 to-orange-900/90" },
        { quote: "There is no greater agony than bearing an untold story inside you.", author: "Maya Angelou", image: "/images/learning/powerOfWords.jpg", color: "from-emerald-600/90 to-teal-900/90" }
    ];

    const imageGallery = [
        { image: "/images/learning/Book-front-cover.jpg", label: "Cover Design", desc: "The first thing a reader sees—it must capture the soul of your book." },
        { image: "/images/learning/Book-chapter.jpg", label: "Internal Layout", desc: "Clean, elegant page design ensures a comfortable reading experience." },
        { image: "/images/learning/Illustrations-book.jpg", label: "Visual Storytelling", desc: "Using art to enhance the depth and emotion of your written word." }
    ];

    return (
        <LearningLayout
            hero={{
                bgImage: "/images/learning/Impact-of-Writing.jpg",
                icon: <BookOpen className="w-5 h-5 text-amber-400" />,
                topTitle: "From Blank Page to Published Book",
                mainTitlePart1: "Book Composition",
                mainTitlePart2: "Guide",
                description: "Discover the art and science of putting a book together — from your very first idea to a beautifully finished publication."
            }}
            spark={{
                icon: <Quote className="w-5 h-5" />,
                topTitle: "Understanding Composition",
                mainTitlePart1: "What Is",
                mainTitlePart2: "Book Composition?",
                content: (
                    <>
                        <p>Book composition is the process of taking raw ideas and organizing them into a complete, well-structured book that readers can follow and enjoy.</p>
                        <p>It covers everything from your very first idea all the way to the final layout — including chapters, headings, and images. <strong>A well-composed book guides the reader effortlessly from page to page.</strong></p>
                    </>
                ),
                image: "/images/learning/Writing-Tools.jpg"
            }}
            legacy={{
                image: "/images/learning/powerOfWords.jpg",
                icon: <Sparkles className="w-5 h-5" />,
                topTitle: "Why Composition Matters",
                mainTitlePart1: "The Power of a",
                mainTitlePart2: "Well-Built Book",
                content: (
                    <>
                        <p>A book with great content but poor structure will frustrate its readers. Composition transforms a collection of ideas into an immersive experience.</p>
                        <p>Think about your favourite book — it felt exciting at the right moments because the author carefully composed every element to build that tension.</p>
                    </>
                ),
                quoteIcon: <BookOpen className="w-12 h-12 text-amber-500 mb-4 opacity-50 absolute top-4 right-4" />,
                quoteText: "A book is a garden, an orchard, a storehouse, a party, a multitude of counselors."
            }}
            benefits={{
                topTitle: "Benefits of Writing",
                mainTitle: "Why Write a Book?",
                description: "Writing a book is one of the most rewarding achievements. It builds discipline, creativity, and the confidence to share your voice with the world.",
                features: mentorshipFeatures,
                image: "/images/learning/Why-Start-Writing.jpg"
            }}
            timeline={{
                mainTitle: "The Book-Writing Journey",
                description: "Discover what happens at every stage of composing your very own book, from the first spark of an idea to holding the final copy.",
                milestones: milestones
            }}
            habits={{
                topTitle: "Best Practices",
                mainTitlePart1: "Habits of Great",
                mainTitlePart2: "Authors",
                description: "Published authors share common daily habits that help them produce great books. Build these into your routine for consistent progress!",
                stats: heritageStats,
                cards: [
                    { bgColor: "bg-gradient-to-br from-amber-500 to-orange-600", icon: <Star className="absolute top-10 right-10 w-20 h-20 text-white/20 group-hover:rotate-12 transition-transform" />, title: "Set a Word Goal", desc: "Write at least 200 words every day and your book will be done before you know it!", titleColor: "", descColor: "text-white/80" },
                    { bgColor: "bg-white", borderClass: "border border-slate-800/10", icon: <Navigation className="absolute top-10 right-10 w-20 h-20 text-slate-100 group-hover:-rotate-12 transition-transform" />, title: "Stick to Your Outline", desc: "Your outline is your map. Follow it closely so you never get lost mid-book.", titleColor: "text-slate-900", descColor: "text-slate-500" }
                ]
            }}
            formats={{
                mainTitlePart1: "Choose Your",
                mainTitlePart2: "Book Type",
                description: "Books come in many forms. Which one calls to you? Each style offers unique ways to express your creativity.",
                steps: printSteps
            }}
            elements={{
                topTitle: "Anatomy of a Book",
                mainTitle: "Essential Components",
                members: teamMembers
            }}
            workflow={{
                topTitle: "The Process",
                mainTitle: "Phases of Composition",
                description1: "Book composition is a multi-phase process. Understanding each phase prevents writer's block and ensures a professional result.",
                data: footprintData,
                label1: "Phase",
                label2: "Activity"
            }}
            cta={{
                mainTitlePart1: "Ready to Write",
                mainTitlePart2: "Your Book?",
                description: "You have the blueprint and the habits of a great author. The blank page is waiting for your story—your readers are ready!",
                buttonText: "Open The Writer Pad",
                onButtonClick: () => navigate('/writer-pad'),
                image: "/images/learning/Ready-to-Begin.jpg"
            }}
        >
            {/* Custom Sections */}
            <div className={`py-24 border-y transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950 border-slate-800" : "bg-slate-50 border-slate-200"}`}>
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-14">
                        <span className="text-amber-500 font-bold tracking-widest uppercase text-sm mb-3 block">Expert Secrets</span>
                        <h2 className={`text-4xl md:text-5xl font-black mb-4 ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>Pro <span className="text-amber-500">Composition Tips</span></h2>
                        <p className={`text-lg font-light max-w-2xl mx-auto ${theme === 'dark' ? "text-slate-400" : "text-slate-500"}`}>These insider tips will take your book from good to truly unforgettable.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {bookTips.map((tip, i) => (
                            <div key={i} className={`group rounded-[2.5rem] overflow-hidden shadow-lg border transition-all duration-500 ${theme === 'dark' ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100"}`}>
                                <div className="relative h-52 overflow-hidden">
                                    <img src={tip.image} alt={tip.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                                </div>
                                <div className="p-8">
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 border ${theme === 'dark' ? "bg-slate-800 border-slate-700" : "bg-amber-50 border-amber-100"}`}>
                                        {tip.icon}
                                    </div>
                                    <h3 className={`text-2xl font-black mb-3 ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>{tip.title}</h3>
                                    <p className={`text-lg font-light leading-relaxed ${theme === 'dark' ? "text-slate-400" : "text-slate-500"}`}>{tip.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className={`py-20 border-y transition-colors duration-300 ${theme === 'dark' ? "bg-amber-950/10 border-amber-900/20" : "bg-amber-50 border-amber-100"}`}>
                <div className="max-w-5xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-amber-600 font-bold tracking-widest uppercase text-sm mb-3 block">Before You Publish</span>
                        <h2 className={`text-4xl md:text-5xl font-black mb-4 ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>Book Composition <span className="text-amber-500">Checklist</span></h2>
                    </div>
                    <div className={`rounded-[2.5rem] shadow-xl border p-8 md:p-12 transition-colors duration-300 ${theme === 'dark' ? "bg-slate-900 border-slate-800" : "bg-white border-amber-100"
                        }`}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {compositionChecklist.map((item, i) => (
                                <div key={i} className={`flex items-center gap-4 p-5 rounded-2xl border-2 transition-all duration-300 ${item.done
                                    ? (theme === 'dark' ? "bg-emerald-900/20 border-emerald-800" : "bg-emerald-50 border-emerald-200")
                                    : (theme === 'dark' ? "bg-slate-900 border-slate-800 text-slate-500" : "bg-slate-50 border-slate-200 text-slate-500")
                                    }`}>
                                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${item.done ? 'bg-emerald-500' : (theme === 'dark' ? 'bg-slate-800' : 'bg-slate-200')}`}>
                                        {item.done ? <CheckCircle className="w-5 h-5 text-white" /> : <div className={`w-3 h-3 rounded-full ${theme === 'dark' ? "bg-slate-700" : "bg-slate-400"}`}></div>}
                                    </div>
                                    <p className="font-semibold text-lg">{item.check}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className={`py-24 transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950" : "bg-white"}`}>
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-14">
                        <span className="text-amber-500 font-bold tracking-widest uppercase text-sm mb-3 block">Wisdom from the Masters</span>
                        <h2 className={`text-4xl md:text-5xl font-black mb-4 ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>What <span className="text-amber-500">Famous Authors</span> Say</h2>
                    </div>
                    <div className="flex gap-4 mb-8 justify-center flex-wrap">
                        {famousQuotes.map((_, i) => (
                            <button key={i} onClick={() => setActiveQuote(i)}
                                className={`px-5 py-2 rounded-full font-bold text-sm transition-all duration-300 ${activeQuote === i
                                    ? 'bg-amber-500 text-white shadow-lg'
                                    : (theme === 'dark' ? 'bg-slate-800 text-slate-400 hover:bg-slate-700' : 'bg-slate-100 text-slate-500 hover:bg-amber-100')
                                    }`}>
                                Quote {i + 1}
                            </button>
                        ))}
                    </div>
                    <div className="relative rounded-[3rem] overflow-hidden h-[450px] shadow-2xl">
                        <img src={famousQuotes[activeQuote].image} alt="Quote Background" className="w-full h-full object-cover" />
                        <div className={`absolute inset-0 bg-gradient-to-r ${famousQuotes[activeQuote].color} opacity-80`}></div>
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-10 text-white">
                            <Quote className="w-16 h-16 text-white/30 mb-6" />
                            <p className="text-2xl md:text-4xl font-black max-w-4xl mb-6">"{famousQuotes[activeQuote].quote}"</p>
                            <p className="text-white/80 text-xl font-medium">— {famousQuotes[activeQuote].author}</p>
                        </div>
                    </div>
                </div>
            </div>
        </LearningLayout>
    );
};

export default BookCompositionGuide;
