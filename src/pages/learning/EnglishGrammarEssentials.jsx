import React, { useState } from 'react';
import {
    BookOpen, Lightbulb, CheckCircle, Sparkles, Quote, 
    ChevronRight, Feather, Type, Navigation, Edit3, 
    Target, XCircle, Award, Zap, Brain, Stars,
    AlignLeft, Layers, MessageCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from "../../utils/ThemeContext";
import LearningLayout from '../../components/learning/LearningLayout';

const EnglishGrammarEssentials = () => {
    const navigate = useNavigate();
    const { theme } = useTheme();
    const [activeFootprint, setActiveFootprint] = useState(0);
    const [activeQuote, setActiveQuote] = useState(0);

    const grammarStats = [
        { num: "7+", label: "Core Principles", icon: <Brain className="w-8 h-8" />, color: "from-blue-500 to-cyan-400", desc: "Foundational rules that build clarity and structure in every sentence." },
        { num: "8", label: "Parts of Speech", icon: <Type className="w-8 h-8" />, color: "from-purple-500 to-pink-500", desc: "The essential building blocks that categorize every word you use." },
        { num: "3", label: "Key Concepts", icon: <Target className="w-8 h-8" />, color: "from-amber-400 to-orange-500", desc: "Power techniques to immediately elevate the impact of your writing." },
        { num: "∞", label: "Creative Power", icon: <Sparkles className="w-8 h-8" />, color: "from-emerald-400 to-teal-500", desc: "Unlock endless possibilities by mastering the logic of language." }
    ];

    const milestones = [
        { year: "Rule 1", title: "Nouns & Pronouns", description: "Nouns name a person, place, thing, or idea. Pronouns like 'he', 'she', and 'they' replace nouns so you don't have to repeat the same word over and over.", icon: <Type className="w-8 h-8 text-white" /> },
        { year: "Rule 2", title: "Verbs & Tenses", description: "Verbs are the action words of a sentence. Tense tells us WHEN the action happens — whether it already happened (past), is happening right now (present), or will happen later (future).", icon: <Navigation className="w-8 h-8 text-white" /> },
        { year: "Rule 3", title: "Adjectives & Adverbs", description: "Adjectives are describing words for nouns (the BIG red balloon). Adverbs describe verbs, telling us how an action was done (she ran QUICKLY).", icon: <Sparkles className="w-8 h-8 text-white" /> },
        { year: "Rule 4", title: "Punctuation", description: "Periods, commas, question marks, and exclamation points are the road signs of writing. They tell the reader when to pause, stop, or feel excitement.", icon: <Edit3 className="w-8 h-8 text-white" /> },
        { year: "Rule 5", title: "Sentence Structure", description: "Every complete sentence needs a subject (who or what the sentence is about) and a predicate (what they do). Without both, your sentence is incomplete!", icon: <AlignLeft className="w-8 h-8 text-white" /> },
        { year: "Rule 6", title: "Paragraphs", description: "A paragraph groups related sentences together. Start with a clear topic sentence, add supporting details, and close with a summary sentence.", icon: <Layers className="w-8 h-8 text-white" /> }
    ];

    const mentorshipFeatures = [
        { title: "Speak with Clarity", description: "Good grammar helps you communicate exactly what you mean, avoiding confusion and misunderstandings in both speaking and writing." },
        { title: "Build Confidence", description: "When you know the rules deeply, you can write without fear of making embarrassing mistakes. You can even break the rules intentionally for creative effect!" },
        { title: "Impress Everyone", description: "Well-structured, grammatically correct writing impresses teachers, employers, and readers. It shows respect for your audience and pride in your work." }
    ];

    const teamMembers = [
        { name: "Nouns", role: "The Naming Words", icon: <Type className="w-8 h-8 text-white" />, color: "from-blue-500 to-cyan-400", desc: "Person, place, thing, or idea — nouns form the backbone of every sentence you will ever write.", image: "/images/learning/Nouns.jpg" },
        { name: "Verbs", role: "The Action Words", icon: <Navigation className="w-8 h-8 text-white" />, color: "from-purple-500 to-pink-500", desc: "Verbs bring sentences to life! They show actions (run, jump) or states of being (is, seems, feels).", image: "/images/learning/Verb.jpg" },
        { name: "Adjectives", role: "The Describing Words", icon: <Sparkles className="w-8 h-8 text-white" />, color: "from-amber-400 to-orange-500", desc: "Adjectives add color, size, texture and emotion to your nouns, making your writing rich and vivid.", image: "/images/learning/Adjective.jpg" },
        { name: "Adverbs", role: "The Modifying Words", icon: <Target className="w-8 h-8 text-white" />, color: "from-emerald-400 to-teal-500", desc: "Adverbs tell us how, when, where, and to what degree an action is done. They modify verbs and adjectives.", image: "/images/learning/Adverb.jpg" }
    ];

    const heritageStats = [
        { year: "Habit 1", label: "Read Aloud Every Day", icon: <BookOpen className="w-6 h-6 text-amber-500" /> },
        { year: "Habit 2", label: "Keep a Grammar Journal", icon: <Feather className="w-6 h-6 text-indigo-500" /> },
        { year: "Habit 3", label: "Practice Writing Weekly", icon: <Edit3 className="w-6 h-6 text-rose-500" /> },
        { year: "Habit 4", label: "Double-Check Work", icon: <CheckCircle className="w-6 h-6 text-emerald-500" /> }
    ];

    const printSteps = [
        { title: "Active Voice", desc: "Writing in active voice makes sentences stronger and clearer. 'The dog bit the boy' is stronger than 'The boy was bitten by the dog'.", icon: <MessageCircle className="w-10 h-10" />, colorFront: "text-amber-500", bgBack: "bg-amber-500", iconBack: "bg-amber-600/50" },
        { title: "Subject-Verb Agreement", desc: "The subject and verb must match in number. A singular subject needs a singular verb: 'She runs fast'. A plural subject needs a plural verb: 'They run fast'.", icon: <CheckCircle className="w-10 h-10" />, colorFront: "text-emerald-500", bgBack: "bg-emerald-500", iconBack: "bg-emerald-600/50" },
        { title: "Proper Punctuation", desc: "Punctuation is the music of language. A misplaced comma can completely change the meaning of a sentence. Use it carefully!", icon: <Type className="w-10 h-10" />, colorFront: "text-purple-500", bgBack: "bg-purple-500", iconBack: "bg-purple-600/50" }
    ];

    const footprintData = [
        { state: "Identify Parts", schools: "Level 1", students: "Nouns & Verbs", focus: "Start by identifying nouns and verbs in sentences around you. Look at street signs, book titles, and magazine headlines for practice." },
        { state: "Build Sentences", schools: "Level 2", students: "Subject + Verb", focus: "Combine a noun and a verb to make your first complete sentence. Then add adjectives and adverbs to expand it!" },
        { state: "Practice Marks", schools: "Level 3", students: "Stops & Pauses", focus: "Write 5 sentences each day using different punctuation marks. Notice how the meaning changes depending on which mark you use." },
        { state: "Write Paragraphs", schools: "Level 4", students: "Topic to Conclusion", focus: "Put it all together! Write a paragraph with a topic sentence, 3 supporting details, and a concluding sentence." }
    ];

    const commonMistakes = [
        { icon: <XCircle className="w-6 h-6 text-rose-500" />, wrong: "Then vs Than", right: "I am taller THAN you. First this, THEN that.", tip: "'Than' is for comparison, 'Then' is for time." },
        { icon: <XCircle className="w-6 h-6 text-rose-500" />, wrong: "Their / There / They're", right: "They're over there with their books.", tip: "They're (they are), There (place), Their (ownership)." },
        { icon: <XCircle className="w-6 h-6 text-rose-500" />, wrong: "Your vs You're", right: "You're going to love your new book!", tip: "You're (you are), Your (ownership)." },
        { icon: <XCircle className="w-6 h-6 text-rose-500" />, wrong: "Its vs It's", right: "It's a beautiful day for its owners.", tip: "It's (it is), Its (ownership)." }
    ];

    const imageGallery = [
        { image: "/images/learning/Vocabulary.jpg", label: "Creative Writing", desc: "Using rich vocabulary to paint vivid pictures in the reader's mind." },
        { image: "/images/learning/Structure.jpg", label: "Formal Essays", desc: "Organizing complex arguments with logical structural transitions." },
        { image: "/images/learning/powerOfWords.jpg", label: "Persuasive Speeches", desc: "Crafting powerful messages through precise grammatical choices." }
    ];

    const grammarQuotes = [
        { quote: "Grammar is the logic of speech, even as logic is the grammar of reason.", author: "Richard C. Trench", image: "/images/learning/Vocabulary.jpg", color: "from-blue-600/90 to-indigo-900/90" },
        { quote: "To write is to discover what you believe.", author: "Joan Didion", image: "/images/learning/Impact-of-Writing.jpg", color: "from-amber-600/90 to-orange-900/90" },
        { quote: "A word after a word after a word is power.", author: "Margaret Atwood", image: "/images/learning/powerOfWords.jpg", color: "from-emerald-600/90 to-teal-900/90" }
    ];

    return (
        <LearningLayout
            hero={{
                bgImage: "/images/learning/geammerRule.jpg",
                icon: <BookOpen className="w-5 h-5 text-blue-400" />,
                topTitle: "Master the Building Blocks of Language",
                mainTitlePart1: "English Grammar",
                mainTitlePart2: "Essentials",
                description: "Grammar is not a prison — it's a superpower. Learn the rules that unlock clear, confident, and powerful writing."
            }}
            spark={{
                icon: <Quote className="w-5 h-5" />,
                topTitle: "Understanding Grammar",
                mainTitlePart1: "What Exactly Is",
                mainTitlePart2: "Grammar?",
                content: (
                    <>
                        <p>Grammar is the set of rules that organizes words into meaningful sentences. It is the invisible skeleton that holds your writing upright and makes it readable.</p>
                        <p>Think of grammar like the rules of a game. Once you know the rules, you can play better — and even bend them creatively. <strong>Without grammar, words are just a random pile of bricks. With grammar, they become a magnificent building.</strong></p>
                    </>
                ),
                image: "/images/learning/Vocabulary.jpg"
            }}
            legacy={{
                image: "/images/learning/powerOfWords.jpg",
                icon: <Sparkles className="w-5 h-5" />,
                topTitle: "Why Grammar Matters",
                mainTitlePart1: "The Power of",
                mainTitlePart2: "Correct Language",
                content: (
                    <>
                        <p>Poor grammar can make great ideas go unnoticed. Imagine sending an important message to a teacher or an employer, but it's full of errors — your brilliant idea might be missed entirely.</p>
                        <p>Grammar is the difference between "Let's eat, Grandma!" and "Let's eat Grandma!" — a single comma literally saves lives!</p>
                    </>
                ),
                quoteIcon: <BookOpen className="w-12 h-12 text-blue-500 mb-4 opacity-50 absolute top-4 right-4" />,
                quoteText: "Grammar is the logic of speech, even as logic is the grammar of reason."
            }}
            benefits={{
                topTitle: "Benefits of Grammar",
                mainTitle: "Why Learn Grammar?",
                description: "Learning grammar is like learning the cheat codes of a video game. It gives you an advantage in every subject and every conversation for the rest of your life.",
                features: mentorshipFeatures,
                image: "/images/learning/Why-Start-Writing.jpg"
            }}
            timeline={{
                mainTitle: "Six Core Grammar Rules",
                description: "Discover the key rules that will transform your writing from ordinary to extraordinary.",
                milestones: milestones
            }}
            habits={{
                topTitle: "Best Practices",
                mainTitlePart1: "Habits of Good",
                mainTitlePart2: "Grammar",
                description: "Like any skill, grammar improves with daily practice. Set up these habits and watch your writing transform week by week.",
                stats: heritageStats,
                cards: [
                    { bgColor: "bg-gradient-to-br from-violet-500 to-purple-600", icon: <Stars className="absolute top-10 right-10 w-20 h-20 text-white/20 group-hover:rotate-12 transition-transform" />, title: "Read Great Books", desc: "The best way to internalize grammar is to read authors who use it well.", titleColor: "", descColor: "text-white/80" },
                    { bgColor: "bg-white", borderClass: "border border-slate-800/10", icon: <Edit3 className="absolute top-10 right-10 w-20 h-20 text-slate-100 group-hover:-rotate-12 transition-transform" />, title: "Edit Your Work", desc: "Always re-read your writing and look for grammar mistakes before submitting.", titleColor: "text-slate-900", descColor: "text-slate-500" }
                ]
            }}
            formats={{
                mainTitlePart1: "Key Grammar",
                mainTitlePart2: "Concepts",
                description: "These three grammar pillars will immediately improve the quality and impact of your writing.",
                steps: printSteps
            }}
            elements={{
                topTitle: "The Building Blocks",
                mainTitle: "Parts of Speech",
                members: teamMembers
            }}
            workflow={{
                topTitle: "Your Learning Path",
                mainTitle: "Steps to Mastery",
                description1: "You don't master grammar overnight. Follow this 4-level path and you'll be writing like a pro in no time.",
                data: footprintData,
                label1: "Level",
                label2: "Focus"
            }}
            cta={{
                mainTitlePart1: "Ready to Master",
                mainTitlePart2: "Grammar?",
                description: "You've explored the rules, discovered the parts of speech, and learned the path to mastery. Now it's time to put your grammar skills to work!",
                buttonText: "Open The Writer Pad",
                onButtonClick: () => navigate('/writer-pad'),
                image: "/images/learning/Ready-to-Begin.jpg"
            }}
        >
            {/* Custom Sections via Children */}
            <div className={`py-24 border-y transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950 border-slate-900/50" : "bg-rose-50 border-rose-100"}`}>
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-14">
                        <span className="text-rose-500 font-bold tracking-widest uppercase text-sm mb-4 block">Watch Out!</span>
                        <h2 className={`text-4xl md:text-5xl font-black mb-4 ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>Common Grammar <span className="text-rose-500">Mistakes</span></h2>
                        <p className={`text-lg font-light max-w-2xl mx-auto ${theme === 'dark' ? "text-slate-400" : "text-slate-500"}`}>Even experienced writers make these errors. Learn to spot and fix them instantly!</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {commonMistakes.map((m, i) => (
                            <div key={i} className={`rounded-3xl p-7 shadow-lg border transition-all duration-300 ${theme === 'dark' ? "bg-slate-900 border-slate-800 hover:border-rose-900/50" : "bg-white border-rose-100 hover:shadow-xl"}`}>
                                <div className="flex items-center gap-3 mb-4">
                                    {m.icon}
                                    <p className="text-rose-500 font-bold text-sm uppercase tracking-widest">Mistake #{i + 1}</p>
                                </div>
                                <div className={`rounded-2xl p-4 mb-4 border ${theme === 'dark' ? "bg-rose-950/20 border-rose-900/50" : "bg-rose-50 border-rose-100"}`}>
                                    <p className="text-slate-400 text-sm font-bold uppercase mb-1">❌ Wrong</p>
                                    <p className="text-rose-500 text-xl font-bold line-through">{m.wrong}</p>
                                </div>
                                <div className={`rounded-2xl p-4 mb-4 border ${theme === 'dark' ? "bg-emerald-950/20 border-emerald-900/50" : "bg-emerald-50 border-emerald-100"}`}>
                                    <p className="text-slate-400 text-sm font-bold uppercase mb-1">✅ Correct</p>
                                    <p className="text-emerald-500 text-xl font-bold">{m.right}</p>
                                </div>
                                <div className={`rounded-xl p-3 border flex items-start gap-2 ${theme === 'dark' ? "bg-amber-950/20 border-amber-900/30" : "bg-amber-50 border-amber-100"}`}>
                                    <Lightbulb className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                                    <p className={`text-sm font-medium ${theme === 'dark' ? "text-amber-200/70" : "text-amber-800"}`}>{m.tip}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className={`py-24 transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950 border-y border-slate-900" : "bg-white"}`}>
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-14">
                        <span className="text-violet-500 font-bold tracking-widest uppercase text-sm mb-3 block">Visual Learning</span>
                        <h2 className={`text-4xl md:text-5xl font-black mb-4 ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>Grammar in <span className="text-violet-500">Action</span></h2>
                        <p className={`text-lg font-light max-w-2xl mx-auto ${theme === 'dark' ? "text-slate-400" : "text-slate-500"}`}>See how grammar skills apply to real writing scenarios across every genre and style.</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
                        {imageGallery.map((item, i) => (
                            <div key={i} className="relative group rounded-[2rem] overflow-hidden h-56 md:h-72 cursor-pointer">
                                <img src={item.image} alt={item.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500"></div>
                                <div className="absolute inset-0 flex flex-col justify-end p-6">
                                    <h3 className="text-white font-black text-xl mb-1 drop-shadow-lg">{item.label}</h3>
                                    <p className="text-white/70 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-2 group-hover:translate-y-0 transform">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className={`py-24 transition-colors duration-300 ${theme === 'dark' ? "bg-slate-900" : "bg-white"}`}>
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-14">
                        <span className="text-violet-500 font-bold tracking-widest uppercase text-sm mb-3 block">Wisdom from the Masters</span>
                        <h2 className={`text-4xl md:text-5xl font-black mb-4 ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>What <span className="text-violet-500">Great Writers</span> Say</h2>
                    </div>
                    <div className="flex gap-4 mb-8 justify-center flex-wrap">
                        {grammarQuotes.map((_, i) => (
                            <button key={i} onClick={() => setActiveQuote(i)}
                                className={`px-5 py-2 rounded-full font-bold text-sm transition-all duration-300 ${
                                    activeQuote === i 
                                    ? 'bg-violet-600 text-white shadow-lg' 
                                    : (theme === 'dark' ? 'bg-slate-800 text-slate-400 hover:bg-slate-700' : 'bg-slate-100 text-slate-500 hover:bg-violet-100')
                                }`}>
                                Quote {i + 1}
                            </button>
                        ))}
                    </div>
                    <div className="relative rounded-[3rem] overflow-hidden h-[450px] shadow-2xl">
                        <img src={grammarQuotes[activeQuote].image} alt="Quote Background" className="w-full h-full object-cover" />
                        <div className={`absolute inset-0 bg-gradient-to-r ${grammarQuotes[activeQuote].color} opacity-80`}></div>
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-10 text-white">
                            <Quote className="w-16 h-16 text-white/30 mb-6" />
                            <p className="text-2xl md:text-4xl font-black leading-tight max-w-4xl mb-6">"{grammarQuotes[activeQuote].quote}"</p>
                            <p className="text-white/80 text-xl font-medium">— {grammarQuotes[activeQuote].author}</p>
                        </div>
                    </div>
                </div>
            </div>
        </LearningLayout>
    );
};

export default EnglishGrammarEssentials;
