import React from 'react';
import {
    PenTool, Lightbulb, Keyboard, BookOpen, Quote,
    Sparkles, Brain, Feather, Layers, Map, Stars, Star,
    MessageCircle, Type, Navigation, Target, ChevronRight,
    Mic, Video, Users, CheckCircle, Edit3, AlignLeft, FileText
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import LearningLayout from '../../components/learning/LearningLayout';
import { useLanguage } from '../../utils/LanguageContext';

const WritingFundamentals = () => {
    const navigate = useNavigate();
    const { t } = useLanguage();

    const milestones = [
        { year: t("Step 1"), title: t("Brainstorming"), description: t("Every great piece of writing begins with an idea. Gather your thoughts, map your concepts, and ask yourself what you want to say."), icon: <Lightbulb className="w-8 h-8 text-white" /> },
        { year: t("Step 2"), title: t("Outlining"), description: t("Organize your ideas into a logical structure. Create a roadmap that will guide your writing from beginning to end."), icon: <Map className="w-8 h-8 text-white" /> },
        { year: t("Step 3"), title: t("Drafting"), description: t("Start writing without worrying about perfection. Get your ideas down on paper and let your creativity flow freely."), icon: <PenTool className="w-8 h-8 text-white" /> },
        { year: t("Step 4"), title: t("Revising"), description: t("Review your draft, move things around, and refine your arguments. This is where your writing truly takes shape."), icon: <Feather className="w-8 h-8 text-white" /> },
        { year: t("Step 5"), title: t("Editing"), description: t("Polish your work by checking grammar, spelling, and punctuation. Ensure your sentences are clear and concise."), icon: <Edit3 className="w-8 h-8 text-white" /> },
        { year: t("Step 6"), title: t("Publishing"), description: t("Share your final piece with the world. Celebrate your hard work and learn from reader feedback."), icon: <Stars className="w-8 h-8 text-white" /> }
    ];

    const mentorshipFeatures = [
        { title: t("Express Your Thoughts Clearly"), description: t("Writing helps you organize your mind, allowing you to articulate complex ideas with precision and clarity.") },
        { title: t("Enhance Critical Thinking"), description: t("The process of writing forces you to analyze facts, evaluate arguments, and construct compelling narratives.") },
        { title: t("Communicate Effectively"), description: t("Strong writing skills are essential in every aspect of life, enabling you to connect, persuade, and inspire others.") }
    ];

    const teamMembers = [
        { name: t("Grammar"), role: t("The Rules"), icon: <CheckCircle className="w-8 h-8 text-white" />, color: "from-blue-500 to-cyan-400", desc: t("The foundational rules that govern how words and sentences are structured to convey clear meaning."), image: "/images/learning/geammerRule.jpg" },
        { name: t("Vocabulary"), role: t("The Words"), icon: <Type className="w-8 h-8 text-white" />, color: "from-purple-500 to-pink-500", desc: t("The rich collection of words at your disposal, allowing you to choose the exact right expression for your thoughts."), image: "/images/learning/Vocabulary.jpg" },
        { name: t("Structure"), role: t("The Framework"), icon: <AlignLeft className="w-8 h-8 text-white" />, color: "from-amber-400 to-orange-500", desc: t("The organization of your paragraphs and essays, leading the reader smoothly from one idea to the next."), image: "/images/learning/Structure.jpg" },
        { name: t("Style"), role: t("The Voice"), icon: <Feather className="w-8 h-8 text-white" />, color: "from-emerald-400 to-teal-500", desc: t("Your unique tone and personality shining through your writing, making it engaging and distinctly yours."), image: "/images/learning/Style.jpg" }
    ];

    const heritageStats = [
        { year: t("Rule 1"), label: t("Read Widely"), icon: <BookOpen className="w-6 h-6 text-amber-500" /> },
        { year: t("Rule 2"), label: t("Write Daily"), icon: <PenTool className="w-6 h-6 text-indigo-500" /> },
        { year: t("Rule 3"), label: t("Revise Often"), icon: <Edit3 className="w-6 h-6 text-rose-500" /> }
    ];

    const printSteps = [
        { title: t("Narrative Writing"), desc: t("Telling a story, whether real or imagined, to entertain and engage the reader's emotions."), icon: <BookOpen className="w-10 h-10" />, colorFront: "text-amber-500", bgBack: "bg-amber-500", iconBack: "bg-amber-600/50" },
        { title: t("Expository Writing"), desc: t("Explaining, defining, or informing the reader about a specific subject clearly and factually."), icon: <FileText className="w-10 h-10" />, colorFront: "text-emerald-500", bgBack: "bg-emerald-500", iconBack: "bg-emerald-600/50" },
        { title: t("Persuasive Writing"), desc: t("Convincing the reader to adopt a specific viewpoint or take a particular action."), icon: <Target className="w-10 h-10" />, colorFront: "text-purple-500", bgBack: "bg-purple-500", iconBack: "bg-purple-600/50" }
    ];

    const footprintData = [
        { state: t("Prewriting"), schools: t("Phase 1"), students: t("Planning"), focus: t("Generating ideas, determining your purpose, and understanding your audience before the actual writing begins.") },
        { state: t("Drafting"), schools: t("Phase 2"), students: t("Creating"), focus: t("Focusing on getting your ideas down rather than perfecting your grammar or structure.") },
        { state: t("Revising"), schools: t("Phase 3"), students: t("Improving"), focus: t("Re-evaluating your draft to improve the flow, clarity, and overall impact of your message.") },
        { state: t("Editing"), schools: t("Phase 4"), students: t("Polishing"), focus: t("Fixing grammatical errors, typos, and punctuation mistakes to prepare your work for publication.") }
    ];

    return (
        <LearningLayout
            hero={{
                bgImage: "/images/learning/WritingFundamental-Banner.jpg",
                icon: <PenTool className="w-5 h-5 text-blue-400" />,
                topTitle: t("Welcome to the Art of Writing"),
                mainTitlePart1: t("Writing"),
                mainTitlePart2: t("Fundamentals"),
                description: t("Master the building blocks of effective communication. Learn how to transform your thoughts into compelling words that resonate with readers.")
            }}
            spark={{
                icon: <Quote className="w-5 h-5" />,
                topTitle: t("Master the Basics"),
                mainTitlePart1: t("What Exactly \nIs"),
                mainTitlePart2: t("Writing?"),
                content: (
                    <>
                        <p>{t("At its absolute core, writing is the physical manifestation of thought. It is the structured art of capturing ideas, emotions, and information for others to consume.")}</p>
                        <p>{t("Whether you're sending an email, drafting a novel, or writing an essay, writing allows you to bridge the gap between your mind and the world.")} <strong>{t("It holds the power to educate, persuade, and inspire.")}</strong></p>
                        <p>{t("Everyone has something valuable to say. You are the author of your own words!")}</p>
                    </>
                ),
                image: "/images/learning/WritingFundamental-Tools.jpg"
            }}
            legacy={{
                image: "/images/learning/Impact-of-Writing.jpg",
                icon: <Sparkles className="w-5 h-5" />,
                topTitle: t("Why Words Matter"),
                mainTitlePart1: t("The Power of"),
                mainTitlePart2: t("Written Words"),
                content: (
                    <>
                        <p>{t("Writing is the foundation of civilization. From ancient scrolls to modern code, written language lets us preserve knowledge across generations and connect across oceans.")}</p>
                        <p>{t("When you master writing fundamentals, you gain the superpower of clarity. You can express yourself elegantly and ensure your voice is heard and respected in any setting.")}</p>
                    </>
                ),
                quoteIcon: <BookOpen className="w-12 h-12 text-blue-500 mb-4 opacity-50 absolute top-4 right-4" />,
                quoteText: t("To write is to discover what you believe. Reading makes a full man, conference a ready man, and writing an exact man.")
            }}
            benefits={{
                topTitle: t("Benefits of Writing"),
                mainTitle: t("Why Learn Fundamentals?"),
                description: t("Developing strong writing fundamentals improves your ability to learn, think, and succeed. It is arguably the most essential skill for academic and professional growth."),
                features: mentorshipFeatures,
                image: "/images/learning/Writing-engaging.jpg"
            }}
            timeline={{
                mainTitle: t("The Writing Process"),
                description: t("Good writing is rarely a first draft. Discover the step-by-step process professional authors use to craft polished and impactful writing."),
                milestones: milestones
            }}
            habits={{
                topTitle: t("Best Practices"),
                mainTitlePart1: t("Habits of Great"),
                mainTitlePart2: t("Writers"),
                description: t("Want to write like a pro? Writing is a muscle that must be continuously exercised. Develop these daily habits to sharpen your pen!"),
                stats: heritageStats,
                cards: [
                    { bgColor: "bg-gradient-to-br from-rose-500 to-indigo-600", icon: <BookOpen className="absolute top-10 right-10 w-20 h-20 text-white/20 group-hover:rotate-12 transition-transform" />, title: t("Read Vigorously"), desc: t("Great writers are voracious readers. Read broadly across different genres to expand your vocabulary."), titleColor: "", descColor: "text-white/80" },
                    { bgColor: "bg-white", borderClass: "border border-slate-800/10", icon: <Keyboard className="absolute top-10 right-10 w-20 h-20 text-slate-100 group-hover:-rotate-12 transition-transform" />, title: t("Be Observant"), desc: t("Pay attention to the details of the world around you. Good writing reflects sharp observation."), titleColor: "text-slate-900", descColor: "text-slate-500" }
                ]
            }}
            formats={{
                mainTitlePart1: t("Explore the"),
                mainTitlePart2: t("Formats"),
                description: t("Writing serves many purposes. Depending on your goal, you'll need to use different styles and formats of writing."),
                steps: printSteps
            }}
            elements={{
                topTitle: t("The Core Ingredients"),
                mainTitle: t("Elements of Good Writing"),
                members: teamMembers
            }}
            workflow={{
                topTitle: t("The Workflow"),
                mainTitle: t("Phases of Writing"),
                description1: t("Mastering the writing process ensures that your final piece is polished and effective, and that you avoid writer's block."),
                description2: t("Explore each crucial stage that turns a blank screen into a masterpiece."),
                data: footprintData,
                label1: t("Stage"),
                label2: t("Action")
            }}
            cta={{
                mainTitlePart1: t("Ready to Start"),
                mainTitlePart2: t("Writing?"),
                description: t("You've seen the fundamentals, embraced the process, and learned the elements. The blank page is waiting for your creativity."),
                buttonText: t("Start Writing"),
                onButtonClick: () => navigate('/writer-pad'),
                image: "/images/learning/Writing-Stage.jpg"
            }}
        />
    );
};

export default WritingFundamentals;
