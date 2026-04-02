import React, { useState } from 'react';
import {
    BookOpen, Lightbulb, Star, Sparkles, Layers,
    MessageCircle, Quote, ChevronRight, Feather,
    Target, PenTool, Layout, Bookmark, Award,
    Zap, Clock, Users, CheckCircle, Crown,
    Map, Heart, Globe, ArrowRight
} from 'lucide-react';

const LegendaryAuthorsAndWriters = () => {

    const [activeQuote, setActiveQuote] = useState(0);

    const masterLessons = [
        { year: "Lesson 1", title: "Character Depth", description: "Learn how William Shakespeare created characters with deep psychological complexity that still resonate 400 years later.", icon: <Users className="w-6 h-6 text-white" /> },
        { year: "Lesson 2", title: "Atmospheric Setting", description: "See how Charles Dickens made London a living, breathing part of his stories through vivid and atmospheric description.", icon: <Layout className="w-6 h-6 text-white" /> },
        { year: "Lesson 3", title: "Sharp Social Satire", description: "Discover how Jane Austen used wit and irony to critique the society of her time while keeping readers deeply engaged.", icon: <Sparkles className="w-6 h-6 text-white" /> },
        { year: "Lesson 4", title: "Magical Realism", description: "Explore how Gabriel Garcia Marquez wove magic seamlessly into the mundane to reflect profound cultural truths.", icon: <Globe className="w-6 h-6 text-white" /> },
        { year: "Lesson 5", title: "Stream of Consciousness", description: "Understand how Virginia Woolf navigated the inner workings of the human mind, breaking traditional narrative rules.", icon: <Lightbulb className="w-6 h-6 text-white" /> },
        { year: "Lesson 6", title: "Epic Scope", description: "Study how Leo Tolstoy balanced grand historical events with intimate human drama.", icon: <Map className="w-6 h-6 text-white" /> },
        { year: "Lesson 7", title: "Emotional Resonance", description: "Discover how Maya Angelou used poetry and memoir to heal and inspire generations.", icon: <Heart className="w-6 h-6 text-white" /> },
        { year: "Lesson 8", title: "The Hero's Journey", description: "Study how ancient masters laid the foundation for the storytelling structures we still use in every modern best-seller.", icon: <Target className="w-6 h-6 text-white" /> }
    ];

    const topAuthors = [
        { 
            title: "William Shakespeare", 
            era: "Renaissance", 
            desc: "The Bard of Avon. Master of drama and sonnets, creator of over 1,700 words and phrases we use today.", 
            icon: <Crown className="w-6 h-6 text-amber-500" />, 
            image: "/images/learning/Writing-Tools.jpg",
            works: ["Hamlet", "Macbeth", "Romeo & Juliet"]
        },
        { 
            title: "Jane Austen", 
            era: "Romanticism", 
            desc: "The master of social irony. Her novels explore human character and the complexities of social status with unparalleled wit.", 
            icon: <Sparkles className="w-6 h-6 text-pink-500" />, 
            image: "/images/learning/Writing-Stage.jpg",
            works: ["Pride & Prejudice", "Emma", "Sense & Sensibility"]
        },
        { 
            title: "Gabriel García Márquez", 
            era: "Contemporary", 
            desc: "The pioneer of magical realism. He wove the extraordinary into the fabric of everyday life, capturing the essence of Latin America.", 
            icon: <Globe className="w-6 h-6 text-emerald-500" />, 
            image: "/images/learning/Writing-engaging.jpg",
            works: ["100 Years of Solitude", "Love in the Time of Cholera"]
        },
        { 
            title: "Virginia Woolf", 
            era: "Modernism", 
            desc: "A visionary who revolutionized narrative structure. Her use of stream of consciousness allowed readers to step directly into minds.", 
            icon: <Lightbulb className="w-6 h-6 text-purple-500" />, 
            image: "/images/learning/powerOfWords.jpg",
            works: ["Mrs Dalloway", "To the Lighthouse", "A Room of One's Own"]
        },
        { 
            title: "Leo Tolstoy", 
            era: "Realism", 
            desc: "A titan of Russian literature. He created sweeping historical epics that scrutinized morality, society, and the search for meaning.", 
            icon: <BookOpen className="w-6 h-6 text-blue-500" />, 
            image: "/images/learning/Storytelling-Tools.jpg",
            works: ["War and Peace", "Anna Karenina", "The Death of Ivan Ilyich"]
        },
        { 
            title: "Toni Morrison", 
            era: "Contemporary", 
            desc: "Nobel laureate whose poetic and profound storytelling illuminated the Black American experience and the complexities of identity.", 
            icon: <Feather className="w-6 h-6 text-rose-500" />, 
            image: "/images/learning/Impact-of-Writing.jpg",
            works: ["Beloved", "Song of Solomon", "The Bluest Eye"]
        }
    ];

    const regionalLegends = [
        {
            language: "Hindi",
            title: "Pride of Hindi Literature",
            gradient: "from-red-400 to-rose-400",
            textColor: "text-red-500",
            bgLabel: "bg-red-50 text-red-600 border-red-100",
            authors: [
                { name: "Munshi Premchand", work: "Godaan", desc: "The 'Upanyas Samrat' who revolutionized Hindi with realism.", image: "/images/learning/Writing-Tools.jpg" },
                { name: "Harivansh Rai Bachchan", work: "Madhushala", desc: "Renowned pioneer of the Chhayavaad movement in Hindi poetry.", image: "/images/learning/Writing-Stage.jpg" },
                { name: "Ramdhari Singh Dinkar", work: "Rashmirathi", desc: "Hailed as a Rashtrakavi for his inspiring patriotic compositions.", image: "/images/learning/Storytelling-Tools.jpg" },
                { name: "Mahadevi Varma", work: "Yama", desc: "Often called the 'Modern Meera', a major poet of the Chhayavaadi generation.", image: "/images/learning/Impact-of-Writing.jpg" },
                { name: "Suryakant Tripathi 'Nirala'", work: "Saroj Smriti", desc: "Pioneer of free verse in Hindi poetry with a fierce voice.", image: "/images/learning/Writing-engaging.jpg" },
                { name: "Jaishankar Prasad", work: "Kamayani", desc: "An epic poet and playwright whose works define modern literature.", image: "/images/learning/powerOfWords.jpg" },
                { name: "Dharamvir Bharati", work: "Andha Yug", desc: "A prominent modern writer known for profound plays and novels.", image: "/images/learning/Writing-Banner.jpg" },
                { name: "Phanishwar Nath 'Renu'", work: "Maila Anchal", desc: "Pioneered 'Aanchalik Katha' capturing rural Indian life.", image: "/images/learning/Vocabulary.jpg" },
                { name: "Mannu Bhandari", work: "Aapka Bunti", desc: "A leading figure of the Nayi Kahani movement depicting modern struggles.", image: "/images/learning/Structure.jpg" },
                { name: "Bhisham Sahni", work: "Tamas", desc: "Celebrated for his powerful narrative on the Partition of India.", image: "/images/learning/Storytelling-Tools.jpg" }
            ]
        },
        {
            language: "Telugu",
            title: "Giants of Telugu Literature",
            gradient: "from-orange-400 to-amber-500",
            textColor: "text-orange-500",
            bgLabel: "bg-orange-50 text-orange-600 border-orange-100",
            authors: [
                { name: "Sri Sri", work: "Maha Prasthanam", desc: "The pioneer of modern Telugu poetry, known for revolutionary themes.", image: "/images/learning/Writing-Stage.jpg" },
                { name: "Gurajada Apparao", work: "Kanyasulkam", desc: "A social reformer whose play modernized Telugu theater.", image: "/images/learning/Storytelling-Tools.jpg" },
                { name: "Kandukuri Veeresalingam", work: "Rajasekhara Charitamu", desc: "Father of renaissance and pioneer of modern Telugu novel.", image: "/images/learning/Writing-Tools.jpg" },
                { name: "Viswanatha Satyanarayana", work: "Ramayana Kalpavruksham", desc: "A towering figure whose epic works earned him Jnanpith.", image: "/images/learning/Impact-of-Writing.jpg" },
                { name: "C. Narayana Reddy", work: "Vishwambhara", desc: "A distinguished poet and lyricist celebrated for literary elegance.", image: "/images/learning/Writing-engaging.jpg" },
                { name: "Gudipati Venkata Chalam", work: "Maidanam", desc: "A radical feminist writer challenging orthodox norms.", image: "/images/learning/powerOfWords.jpg" },
                { name: "Dasharathi Krishnamacharyulu", work: "Agnidhara", desc: "A revolutionary poet of the Telangana movement.", image: "/images/learning/Writing-Banner.jpg" },
                { name: "Tripuraneni Ramaswamy", work: "Sutapuranamu", desc: "Known as 'Kaviraju', he promoted rationalism.", image: "/images/learning/Vocabulary.jpg" },
                { name: "Yandamuri Veerendranath", work: "Tulasi Dalam", desc: "A popular contemporary novelist bridging literature and mass appeal.", image: "/images/learning/Structure.jpg" },
                { name: "Mullapudi Venkata Ramana", work: "Budugu", desc: "Iconic writer celebrated for humor and child protagonist 'Budugu'.", image: "/images/learning/Storytelling-Tools.jpg" }
            ]
        },
        {
            language: "Bengali",
            title: "Pioneers of Bengali Literature",
            gradient: "from-emerald-400 to-teal-500",
            textColor: "text-emerald-500",
            bgLabel: "bg-emerald-50 text-emerald-600 border-emerald-100",
            authors: [
                { name: "Rabindranath Tagore", work: "Gitanjali", desc: "The first non-European to win the Nobel Prize in Literature.", image: "/images/learning/Impact-of-Writing.jpg" },
                { name: "Bankim Chandra Chatterjee", work: "Anandamath", desc: "Composer of Vande Mataram and key renaissance figure.", image: "/images/learning/Writing-Tools.jpg" },
                { name: "Sarat Chandra Chattopadhyay", work: "Devdas", desc: "One of the most popular Bengali novelists.", image: "/images/learning/Writing-Stage.jpg" },
                { name: "Kazi Nazrul Islam", work: "Bidrohi", desc: "The 'Rebel Poet' whose works inspired independence fighters.", image: "/images/learning/Storytelling-Tools.jpg" },
                { name: "Jibanananda Das", work: "Banalata Sen", desc: "Prominent modern Bengali poet known for surreal nature imagery.", image: "/images/learning/Writing-engaging.jpg" },
                { name: "Sunil Gangopadhyay", work: "Sei Somoy", desc: "Creator of Kakababu and a giant of modern literature.", image: "/images/learning/powerOfWords.jpg" },
                { name: "Satyajit Ray", work: "Feluda Series", desc: "A polymath whose literary works remain timeless.", image: "/images/learning/Writing-Banner.jpg" },
                { name: "Mahasweta Devi", work: "Hajar Churashir Maa", desc: "A fierce voice for tribal rights and marginalized communities.", image: "/images/learning/Vocabulary.jpg" },
                { name: "Bibhutibhushan Bandyopadhyay", work: "Pather Panchali", desc: "Captured the innocent beauty of rural Bengal.", image: "/images/learning/Structure.jpg" },
                { name: "Ashapoorna Devi", work: "Prothom Protishruti", desc: "Prominent novelist depicting domestic struggles of women.", image: "/images/learning/Storytelling-Tools.jpg" }
            ]
        },
        {
            language: "Tamil",
            title: "Legends of Tamil Literature",
            gradient: "from-purple-400 to-indigo-500",
            textColor: "text-purple-500",
            bgLabel: "bg-purple-50 text-purple-600 border-purple-100",
            authors: [
                { name: "Subramania Bharati", work: "Panchali Sapatham", desc: "The 'Mahakavi' and visionary poet of independence.", image: "/images/learning/Writing-engaging.jpg" },
                { name: "Kalki Krishnamurthy", work: "Ponniyin Selvan", desc: "Master of Tamil historical fiction.", image: "/images/learning/Storytelling-Tools.jpg" },
                { name: "Thiruvalluvar", work: "Thirukkural", desc: "Ancient sage whose couplets on ethics remain a treasure.", image: "/images/learning/Writing-Tools.jpg" },
                { name: "Sujatha Rangarajan", work: "En Iniya Iyanthira", desc: "Introduced sci-fi and tech to Tamil literature.", image: "/images/learning/Impact-of-Writing.jpg" },
                { name: "Jayakanthan", work: "Sila Nerangalil", desc: "Jnanpith laureate known for breaking social taboos.", image: "/images/learning/Writing-Stage.jpg" },
                { name: "Pudhumaipithan", work: "Kadavulum...", desc: "Revolutionary short-story writer who introduced modernism.", image: "/images/learning/powerOfWords.jpg" },
                { name: "Kannadasan", work: "Arthamulla Indhumatham", desc: "Iconic lyricist and poet with philosophical depth.", image: "/images/learning/Writing-Banner.jpg" },
                { name: "Akilan", work: "Chithirappavai", desc: "First Tamil writer to win the Jnanpith Award.", image: "/images/learning/Vocabulary.jpg" },
                { name: "Ki. Rajanarayanan", work: "Gopalla Gramam", desc: "Pioneer of Karisal (black soil) literature folklore.", image: "/images/learning/Structure.jpg" },
                { name: "S. Ramakrishnan", work: "Sancharam", desc: "Celebrated contemporary voice chronicling the marginalized.", image: "/images/learning/Storytelling-Tools.jpg" }
            ]
        },
        {
            language: "Marathi",
            title: "Icons of Marathi Literature",
            gradient: "from-blue-400 to-cyan-500",
            textColor: "text-blue-500",
            bgLabel: "bg-blue-50 text-blue-600 border-blue-100",
            authors: [
                { name: "Kusumagraj", work: "Vishakha", desc: "Preeminent poet and playwright celebrated for 'Natsamrat'.", image: "/images/learning/powerOfWords.jpg" },
                { name: "Pu La Deshpande", work: "Vyakti Ani Valli", desc: "Beloved humorist and multifaceted cultural icon.", image: "/images/learning/Writing-Stage.jpg" },
                { name: "V. S. Khandekar", work: "Yayati", desc: "First Marathi Jnanpith laureate.", image: "/images/learning/Storytelling-Tools.jpg" },
                { name: "Vijay Tendulkar", work: "Ghashiram Kotwal", desc: "Towering figure of modern Indian theater exploring human psyche.", image: "/images/learning/Writing-Tools.jpg" },
                { name: "Sane Guruji", work: "Shyamchi Aai", desc: "Freedom fighter whose book remains a classic.", image: "/images/learning/Writing-engaging.jpg" },
                { name: "Acharya Atre", work: "Shyamchi Aai (Script)", desc: "Towering progressive mind and satirist.", image: "/images/learning/Impact-of-Writing.jpg" },
                { name: "Bhalchandra Nemade", work: "Kosala", desc: "Pioneer of the 'Deshivad' movement reshaping modern novels.", image: "/images/learning/Writing-Banner.jpg" },
                { name: "Vinda Karandikar", work: "Ashtadarshana", desc: "Major poet bringing philosophical depth.", image: "/images/learning/Vocabulary.jpg" },
                { name: "Shanta Shelke", work: "Dhoolpati", desc: "Esteemed poetess who bridged classical and modern themes.", image: "/images/learning/Structure.jpg" },
                { name: "Namdeo Dhasal", work: "Golpitha", desc: "Radical Dalit poet who redefined poetic language.", image: "/images/learning/Storytelling-Tools.jpg" }
            ]
        }
    ];

    const famousQuotes = [
        { quote: "There is no friend as loyal as a book.", author: "Ernest Hemingway", image: "/images/learning/powerOfWords.jpg", color: "from-blue-600/90 to-indigo-900/90" },
        { quote: "If there's a book that you want to read, but it hasn't been written yet, then you must write it.", author: "Toni Morrison", image: "/images/learning/Impact-of-Writing.jpg", color: "from-amber-600/90 to-orange-900/90" },
        { quote: "The road to hell is paved with adverbs.", author: "Stephen King", image: "/images/learning/Storytelling-Tools.jpg", color: "from-emerald-600/90 to-teal-900/90" },
        { quote: "You can make anything by writing.", author: "C.S. Lewis", image: "/images/learning/Writing-Tools.jpg", color: "from-rose-600/90 to-pink-900/90" },
        { quote: "A word after a word after a word is power.", author: "Margaret Atwood", image: "/images/learning/Writing-engaging.jpg", color: "from-violet-600/90 to-purple-900/90" }
    ];

    const authorStats = [
        { num: "10+", label: "Literary Eras", icon: <Clock className="w-8 h-8" />, color: "from-indigo-500 to-blue-600", shadow: "shadow-blue-500/20" },
        { num: "50+", label: "Iconic Masters", icon: <Crown className="w-8 h-8" />, color: "from-amber-400 to-orange-500", shadow: "shadow-orange-500/20" },
        { num: "200+", label: "Master Lessons", icon: <Target className="w-8 h-8" />, color: "from-emerald-400 to-teal-500", shadow: "shadow-teal-500/20" },
        { num: "∞", label: "Eternal Legacy", icon: <Sparkles className="w-8 h-8" />, color: "from-fuchsia-500 to-pink-600", shadow: "shadow-pink-500/20" }
    ];

    const anatomyMembers = [
        { name: "Shakespeare", role: "The Bard", icon: <Crown className="w-8 h-8 text-white" />, color: "from-blue-600 to-indigo-800", desc: "Master of drama and human nature. Invented 1,700 words.", image: "/images/learning/Writing-Tools.jpg" },
        { name: "Tolstoy", role: "Epic Architect", icon: <Map className="w-8 h-8 text-white" />, color: "from-emerald-600 to-teal-800", desc: "Balanced grand history with intricate personal stories.", image: "/images/learning/Writing-Stage.jpg" },
        { name: "Austen", role: "Satirical Genius", icon: <Feather className="w-8 h-8 text-white" />, color: "from-fuchsia-600 to-pink-800", desc: "Redefined the novel of manners through biting irony.", image: "/images/learning/Writing-engaging.jpg" },
        { name: "Twain", role: "American Voice", icon: <PenTool className="w-8 h-8 text-white" />, color: "from-amber-600 to-orange-800", desc: "Captured the true sound of spoken language and morality.", image: "/images/learning/Storytelling-Tools.jpg" },
        { name: "Woolf", role: "Modernist Pioneer", icon: <Sparkles className="w-8 h-8 text-white" />, color: "from-purple-600 to-violet-800", desc: "Broke rules to explore the inner flow of human consciousness.", image: "/images/learning/Impact-of-Writing.jpg" }
    ];

    return (
        <div className="bg-slate-50 min-h-screen font-['Outfit',_sans-serif] selection:bg-amber-100 selection:text-amber-900 pb-20">
            {/* HERO SECTION */}
            <div className="relative w-full h-[70vh] flex items-center justify-center overflow-hidden bg-slate-900">
                <div className="absolute inset-0">
                    <img src="/images/learning/storyTalling-Banner.jpg" className="w-full h-full object-cover mix-blend-overlay opacity-40" alt="Legendary Authors" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
                </div>
                <div className="relative z-10 text-center px-4 max-w-5xl">
                    <div className="inline-flex items-center gap-2 mb-8 border border-amber-500/30 bg-amber-500/10 px-6 py-2 rounded-full backdrop-blur-md">
                        <Star className="w-4 h-4 text-amber-400 fill-current" />
                        <span className="text-amber-400 font-bold tracking-widest text-xs uppercase">Hall of Fame</span>
                    </div>
                    <h1 className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tighter loading-tight">
                        Legendary <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-orange-400 italic">Authors</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-slate-300 font-medium max-w-3xl mx-auto leading-relaxed">
                        Journey through the lives of the masters. Discover the timeless secrets that made their words eternal and their stories immortal.
                    </p>
                </div>
            </div>

            {/* QUICK STATS */}
            <div className="max-w-7xl mx-auto px-6 -mt-16 relative z-20">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {authorStats.map((stat, i) => (
                        <div key={i} className={`bg-gradient-to-br ${stat.color} p-8 rounded-[2rem] text-white shadow-xl ${stat.shadow} transform hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group`}>
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white flex opacity-10 rounded-full blur-3xl group-hover:opacity-20 transition-opacity" />
                            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm">
                                {stat.icon}
                            </div>
                            <h3 className="text-4xl font-black mb-1">{stat.num}</h3>
                            <p className="text-lg font-bold uppercase tracking-wider text-white/90">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* THE GIANTS / INTRODUCTION */}
            <div className="max-w-7xl mx-auto px-6 py-32">
                <div className="flex flex-col lg:flex-row gap-20 items-center">
                    <div className="lg:w-1/2 space-y-8">
                        <div className="inline-flex items-center gap-2 text-indigo-600 font-bold uppercase tracking-widest text-sm">
                            <Quote className="w-5 h-5 fill-current" /> Historical Foundation
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-[1.1] tracking-tight">
                            Standing on the <br/><span className="text-indigo-600">Shoulders of Giants</span>
                        </h2>
                        <div className="space-y-6 text-xl text-slate-600 leading-relaxed">
                            <p>Legendary authors are those whose words have transcended their time and place. They didn't just write books; they captured the essence of what it means to be human.</p>
                            <p>By studying their works, we gain access to centuries of creative evolution. We learn from their breakthroughs, their risks, and their undeniable technical mastery. <strong>To be a great writer, you must first be a great student of the classics.</strong></p>
                        </div>
                        <div className="bg-indigo-50 border border-indigo-100 rounded-3xl p-6 flex gap-6 mt-10 shadow-sm">
                            <div className="w-14 h-14 shrink-0 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
                                <Zap className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-indigo-900 mb-2">Historical Fact</h4>
                                <p className="text-indigo-700 leading-relaxed font-medium">William Shakespeare added over 1,700 words to the English language, including "manager," "eyeball," and "lonely."</p>
                            </div>
                        </div>
                    </div>
                    <div className="lg:w-1/2 relative">
                        <div className="absolute inset-0 bg-indigo-200 rounded-[3rem] rotate-6 transform blur-xl opacity-50" />
                        <img src="/images/learning/Research.jpg" alt="Library" className="relative z-10 rounded-[3rem] w-full h-[600px] object-cover shadow-2xl border border-white" />
                    </div>
                </div>
            </div>

            {/* MASTER LESSONS GRID */}
            <div className="bg-slate-900 py-32 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-600 rounded-full blur-[150px] opacity-20" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-600 rounded-full blur-[120px] opacity-20" />
                
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-4xl md:text-6xl font-black mb-6">The Master <span className="text-amber-400">Blueprint</span></h2>
                        <p className="text-xl text-slate-400">Discover the techniques used by legendary writers to create timeless masterpeices. These principles remain the foundation of all great storytelling.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                        {masterLessons.map((lesson, i) => (
                            <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] hover:bg-white/10 transition-colors group cursor-default">
                                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-8 border border-white/5 group-hover:bg-amber-500 group-hover:text-slate-900 transition-colors duration-300">
                                    {React.cloneElement(lesson.icon, { className: "w-7 h-7" })}
                                </div>
                                <span className="text-amber-400 text-sm font-bold uppercase tracking-widest mb-2 block">{lesson.year}</span>
                                <h3 className="text-2xl font-bold mb-4">{lesson.title}</h3>
                                <p className="text-slate-400 leading-relaxed">{lesson.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ICONS OF LITERATURE */}
            <div className="py-32 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                        <div className="max-w-2xl">
                            <span className="text-pink-600 font-bold tracking-widest uppercase text-sm mb-4 block">Literary Icons</span>
                            <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">Masters of the <span className="text-pink-500">Written Word</span></h2>
                        </div>
                        <button className="px-8 py-4 bg-slate-900 text-white font-bold rounded-full hover:bg-slate-800 transition-colors flex items-center gap-2">
                            Explore Full Glossary <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {topAuthors.map((author, i) => (
                            <div key={i} className={`bg-gradient-to-br ${author.bg} p-1 rounded-[2.5rem] shadow-xl group hover:-translate-y-2 transition-transform duration-500`}>
                                <div className="bg-white p-8 rounded-[2.4rem] h-full flex flex-col items-center text-center relative overflow-hidden">
                                    {/* Subdued BG pattern */}
                                    <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-slate-50 to-transparent" />
                                    
                                    <div className="relative w-32 h-32 mb-6 rounded-full p-2 bg-gradient-to-tr from-slate-100 to-slate-200 shadow-inner">
                                        <img src={author.image} alt={author.title} className="w-full h-full object-cover rounded-full border-4 border-white shadow-md grayscale group-hover:grayscale-0 transition-all duration-700" />
                                        <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg border border-slate-50">
                                            {author.icon}
                                        </div>
                                    </div>
                                    
                                    <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 mb-2">{author.era}</span>
                                    <h3 className="text-2xl font-black text-slate-900 mb-4">{author.title}</h3>
                                    <p className="text-slate-600 mb-8 leading-relaxed text-sm flex-grow">{author.desc}</p>
                                    
                                    <div className="w-full bg-slate-50 rounded-2xl p-4 border border-slate-100 mt-auto">
                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Key Works</p>
                                        <div className="flex flex-wrap justify-center gap-2">
                                            {author.works.map((work, wIdx) => (
                                                <span key={wIdx} className="px-3 py-1 bg-white text-slate-700 text-xs font-bold border border-slate-200 rounded-lg whitespace-nowrap shadow-sm">
                                                    {work}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* QUOTES CAROUSEL */}
            <div className="max-w-7xl mx-auto px-6 py-10">
                <div className="relative rounded-[3rem] overflow-hidden bg-slate-900 h-[600px] shadow-2xl flex items-center justify-center">
                    <img src={famousQuotes[activeQuote].image} alt="Quote Background" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50 transition-opacity duration-1000" />
                    <div className={`absolute inset-0 bg-gradient-to-br ${famousQuotes[activeQuote].color} transition-colors duration-1000`} />
                    
                    <div className="relative z-10 text-center px-10 max-w-4xl">
                        <Quote className="w-20 h-20 text-white/20 mx-auto mb-8" />
                        <h2 className="text-4xl md:text-6xl font-black text-white leading-tight mb-8">
                            "{famousQuotes[activeQuote].quote}"
                        </h2>
                        <p className="text-2xl text-white/80 font-bold italic">
                            — {famousQuotes[activeQuote].author}
                        </p>
                    </div>

                    <div className="absolute bottom-10 left-0 w-full flex justify-center gap-3 z-20">
                        {famousQuotes.map((_, i) => (
                            <button 
                                key={i} 
                                onClick={() => setActiveQuote(i)}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${activeQuote === i ? 'w-10 bg-white' : 'bg-white/30 hover:bg-white/50'}`}
                                aria-label={`Go to quote ${i+1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* ANATOMY / PROFILES COMPONENT FOCUS */}
            <div className="bg-slate-50 py-32">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <div className="mb-16">
                        <span className="text-amber-500 font-bold tracking-widest uppercase text-sm mb-4 block">Visual Study</span>
                        <h2 className="text-4xl md:text-6xl font-black text-slate-800">Anatomy of a Legend</h2>
                        <p className="text-lg text-slate-500 mt-6 max-w-2xl mx-auto">Hover to expand and explore the unique attributes of historical storytelling masters.</p>
                    </div>
                    
                    <div className="flex flex-col lg:flex-row gap-4 h-[800px] lg:h-[500px]">
                        {anatomyMembers.map((member, idx) => (
                            <div key={idx} className="relative flex-1 rounded-[2rem] overflow-hidden group hover:flex-[3] transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] cursor-pointer bg-slate-900 shadow-lg">
                                <img src={member.image} alt={member.name} className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-1000" />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                                <div className={`absolute inset-0 bg-gradient-to-br ${member.color} opacity-40 group-hover:opacity-80 mix-blend-color transition-opacity duration-700`} />
                                
                                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center mb-6 border border-white/20">
                                        {member.icon}
                                    </div>
                                    <h3 className="text-3xl font-black text-white whitespace-nowrap mb-1 drop-shadow-lg">{member.name}</h3>
                                    <p className="text-amber-400 font-bold text-sm tracking-widest uppercase mb-4 whitespace-nowrap drop-shadow-md">{member.role}</p>
                                    
                                    <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-700 ease-in-out opacity-0 group-hover:opacity-100">
                                        <div className="overflow-hidden">
                                            <p className="text-white/90 font-medium text-lg leading-relaxed pt-4 border-t border-white/20 whitespace-normal line-clamp-3">
                                                {member.desc}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* REGIONAL LEGENDS GRID */}
            <div className="bg-white py-32 border-t border-slate-100 relative overflow-hidden">
                <div className="absolute right-0 top-0 w-1/2 h-full bg-slate-50 skew-x-12 transform origin-top-right z-0" />
                
                <div className="max-w-[1400px] mx-auto px-6 relative z-10">
                    <div className="text-center mb-24">
                        <span className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-4 block">Cultural Heritage</span>
                        <h2 className="text-4xl md:text-7xl font-black text-slate-900 mb-6">Indian <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-rose-400">Literary Legends</span></h2>
                        <p className="text-xl text-slate-600 font-light max-w-3xl mx-auto">
                            India's literary tapestry is woven with threads of diverse languages. Explore 10 masters from each of our major regional identities across the country.
                        </p>
                    </div>

                    <div className="space-y-32">
                        {regionalLegends.map((region, rIndex) => (
                            <div key={rIndex} className="relative">
                                {/* Regional Title Header */}
                                <div className="flex flex-col md:flex-row md:items-center gap-6 mb-12">
                                    <div className={`text-4xl md:text-5xl font-black ${region.textColor} whitespace-nowrap`}>
                                        {region.language} <span className="text-slate-900 font-light italic text-3xl md:text-4xl pl-2">Authors</span>
                                    </div>
                                    <div className={`hidden md:block h-1 flex-1 bg-gradient-to-r ${region.gradient} rounded-full`}></div>
                                </div>
                                
                                {/* 10 Writer Grid */}
                                <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
                                    {region.authors.map((author, i) => (
                                        <div key={i} className="group bg-white rounded-[2rem] border border-slate-200 hover:border-transparent hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-2 transition-all duration-500 overflow-hidden relative flex flex-col h-full">
                                            <div className="h-44 overflow-hidden relative shrink-0">
                                                <img src={author.image} alt={author.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                                                <div className="absolute inset-0 bg-slate-900/30 group-hover:bg-transparent transition-colors duration-500" />
                                                <div className={`absolute top-3 right-3 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-sm border ${region.bgLabel}`}>
                                                    {region.language}
                                                </div>
                                            </div>
                                            
                                            <div className="p-6 flex flex-col flex-1 bg-slate-50 group-hover:bg-white transition-colors">
                                                <h3 className="text-xl font-black text-slate-800 mb-2 line-clamp-2">{author.name}</h3>
                                                <p className="text-slate-500 font-bold text-[11px] mb-3 truncate italic uppercase tracking-wider">Work: {author.work}</p>
                                                <p className="text-slate-600 leading-snug font-medium text-xs line-clamp-3">
                                                    {author.desc}
                                                </p>
                                            </div>
                                            
                                            {/* Bottom Decor */}
                                            <div className={`absolute bottom-0 left-0 w-full h-1.5 bg-gradient-to-r ${region.gradient} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA SECTION */}
            <div className="max-w-7xl mx-auto px-6 pb-20 mt-20">
                <div className="bg-gradient-to-br from-slate-900 to-indigo-950 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-600 blur-[120px] rounded-full opacity-30" />
                    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-500 blur-[120px] rounded-full opacity-30" />
                    
                    <div className="relative z-10 max-w-3xl mx-auto">
                        <BookOpen className="w-16 h-16 text-amber-400 mx-auto mb-8" />
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Begin Your Literary Quest</h2>
                        <p className="text-xl text-indigo-200 mb-10 leading-relaxed">
                            The legends have left the path clear. Start your writing journey today by learning from the techniques that defined history.
                        </p>
                        <button className="px-10 py-5 bg-amber-500 hover:bg-amber-400 text-slate-900 text-lg font-bold rounded-full shadow-xl hover:shadow-amber-500/50 flex items-center justify-center gap-3 mx-auto transition-all transform hover:-translate-y-1">
                            Start Writing Now <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default LegendaryAuthorsAndWriters;
