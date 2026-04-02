import React from 'react';
import {
    PenTool, Lightbulb, Keyboard, BookOpen, Quote,
    Sparkles, Brain, Feather, Layers, Map, Stars, Star,
    MessageCircle, Type, Navigation, Target, ChevronRight,
    Mic, Video, Users, CheckCircle, Edit3, AlignLeft, FileText, CheckSquare, Search, Book
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import LearningLayout from '../../components/learning/LearningLayout';
import { useLanguage } from '../../utils/LanguageContext';

const TheWritingProcess = () => {
    const navigate = useNavigate();
    const { t } = useLanguage();

    const milestones = [
        {
            year: t("Phase 1"),
            title: t("Prewriting"),
            description: t("The planning stage. Gather your ideas, understand your assignment, and create an outline to structure your thoughts."),
            icon: <Map className="w-8 h-8 text-white" />
        },
        {
            year: t("Phase 2"),
            title: t("Drafting"),
            description: t("Translate your ideas into sentences and paragraphs. Focus on getting your thoughts down rather than perfect grammar."),
            icon: <PenTool className="w-8 h-8 text-white" />
        },
        {
            year: t("Phase 3"),
            title: t("Revising"),
            description: t("Review your draft globally. Reorganize ideas, improve the flow, and ensure your arguments are clear and logical."),
            icon: <Layers className="w-8 h-8 text-white" />
        },
        {
            year: t("Phase 4"),
            title: t("Editing"),
            description: t("Focus on the details. Correct grammar, punctuation, spelling, and sentence structure for a polished final piece."),
            icon: <Edit3 className="w-8 h-8 text-white" />
        },
        {
            year: t("Phase 5"),
            title: t("Publishing"),
            description: t("Submit or share your final work. Whether to a teacher or an audience, your writing is ready to be read."),
            icon: <Stars className="w-8 h-8 text-white" />
        }
    ];

    const mentorshipFeatures = [
        {
            title: t("Reduces Writer's Block"),
            description: t("By breaking the assignment into manageable steps, students avoid feeling overwhelmed when facing a blank page.")
        },
        {
            title: t("Improves Work Quality"),
            description: t("Separating drafting from editing ensures that students focus on ideas first and correctness later, leading to better essays.")
        },
        {
            title: t("Builds Essential Skills"),
            description: t("Following a structured process teaches organization, critical analysis, and self-review—skills crucial for academic success.")
        }
    ];

    const teamMembers = [
        { name: t("Brainstorm"), role: t("Idea Generation"), icon: <Lightbulb className="w-8 h-8 text-white" />, color: "from-blue-500 to-cyan-400", desc: t("Use mind maps, free writing, or lists to invent and explore possible topics before committing."), image: "/images/learning/Brainstorm.jpg" },
        { name: t("Research"), role: t("Fact Gathering"), icon: <Search className="w-8 h-8 text-white" />, color: "from-purple-500 to-pink-500", desc: t("Find credible sources and collect evidence to support your thesis and strengthen your arguments."), image: "/images/learning/Research.jpg" },
        { name: t("Outline"), role: t("The Blueprint"), icon: <AlignLeft className="w-8 h-8 text-white" />, color: "from-amber-400 to-orange-500", desc: t("Organize your main points logically to ensure a smooth transition from introduction to conclusion."), image: "/images/learning/Outline.jpg" },
        { name: t("Review"), role: t("Peer Feedback"), icon: <Users className="w-8 h-8 text-white" />, color: "from-emerald-400 to-teal-500", desc: t("Share your draft with classmates or teachers to gain valuable perspectives and constructive criticism."), image: "/images/learning/Review.jpg" }
    ];

    const heritageStats = [
        { year: t("Tip 1"), label: t("Analyze the Prompt"), icon: <Target className="w-6 h-6 text-amber-500" /> },
        { year: t("Tip 2"), label: t("Don't Edit While Drafting"), icon: <Feather className="w-6 h-6 text-indigo-500" /> },
        { year: t("Tip 3"), label: t("Read Aloud"), icon: <Mic className="w-6 h-6 text-rose-500" /> }
    ];

    const printSteps = [
        { title: t("Academic Essays"), desc: t("Structured, formal writing relying on research, thesis statements, and evidence-based arguments."), icon: <Book className="w-10 h-10" />, colorFront: "text-amber-500", bgBack: "bg-amber-500", iconBack: "bg-amber-600/50" },
        { title: t("Creative Stories"), desc: t("Imaginative writing focusing on narrative arcs, character development, and engaging settings."), icon: <Sparkles className="w-10 h-10" />, colorFront: "text-emerald-500", bgBack: "bg-emerald-500", iconBack: "bg-emerald-600/50" },
        { title: t("Reports & Journals"), desc: t("Informational or reflective writing meant to record observations, data, or personal learning."), icon: <FileText className="w-10 h-10" />, colorFront: "text-purple-500", bgBack: "bg-purple-500", iconBack: "bg-purple-600/50" }
    ];

    const footprintData = [
        { state: t("Phase 1: Prewriting"), schools: t("Planning"), students: t("Brainstorming"), focus: t("Who is my audience? What is my purpose? How will I organize my main points?") },
        { state: t("Phase 2: Drafting"), schools: t("Creating"), students: t("Writing"), focus: t("Letting ideas flow naturally. Constructing paragraphs without pausing to fix every typo.") },
        { state: t("Phase 3: Revising"), schools: t("Improving"), students: t("Restructuring"), focus: t("Adding, cutting, or moving text to ensure the argument makes sense and flows logically.") },
        { state: t("Phase 4: Editing"), schools: t("Polishing"), students: t("Correcting"), focus: t("Checking spelling, punctuation, grammar, and formatting before the final submission.") }
    ];

    return (
        <LearningLayout
            hero={{
                bgImage: "/images/learning/Writing-Process-Banner.jpg",
                icon: <PenTool className="w-5 h-5 text-blue-400" />,
                topTitle: t("A Student's Guide to Success"),
                mainTitlePart1: t("The Writing"),
                mainTitlePart2: t("Process"),
                description: t("Learn the step-by-step journey from a blank page to a submitted masterpiece. Master the method that all successful students use.")
            }}
            spark={{
                icon: <Quote className="w-5 h-5" />,
                topTitle: t("Understand the Method"),
                mainTitlePart1: t("What Is The"),
                mainTitlePart2: t("Writing Process?"),
                content: (
                    <>
                        <p>{t("Writing is rarely a one-step task. It is an iterative journey that requires time, patience, and strategy.")}</p>
                        <p>{t('For students, approaching an essay or story as a series of manageable steps takes the anxiety out of the assignment. ')}<strong>{t("It shifts the focus from \"I don't know what to write\" to \"What is my next step?\"")}</strong></p>
                        <p>{t("By mastering these phases, you empower yourself to produce high-quality work efficiently and confidently!")}</p>
                    </>
                ),
                image: "/images/learning/Writing-Process.jpg"
            }}
            legacy={{
                image: "/images/learning/Student-Success.jpg",
                icon: <CheckSquare className="w-5 h-5" />,
                topTitle: t("Academic Excellence"),
                mainTitlePart1: t("Why Follow"),
                mainTitlePart2: t("The Steps?"),
                content: (
                    <>
                        <p>{t("Following a structured process improves your grades and lowers your stress. It ensures you never miss a requirement from your grading rubric.")}</p>
                        <p>{t("When you divide your workload into distinct stages, you give your brain the chance to focus fully on one cognitive task at a time—generating ideas, drafting sentences, or checking grammar.")}</p>
                    </>
                ),
                quoteIcon: <BookOpen className="w-12 h-12 text-blue-500 mb-4 opacity-50 absolute top-4 right-4" />,
                quoteText: t("The secret to getting ahead is getting started. The secret to getting started is breaking your complex tasks into small manageable tasks.")
            }}
            benefits={{
                topTitle: t("Student Advantages"),
                mainTitle: t("Benefits of the Process"),
                description: t("Adopting a reliable methods allows you to tackle term papers, creative writing projects, and timed essays with equal confidence."),
                features: mentorshipFeatures,
                image: "/images/learning/Benefits-of-the-Process.jpg"
            }}
            timeline={{
                mainTitle: t("The 5 Core Phases"),
                description: t("These universal steps form the backbone of the writing journey. Learn to navigate them effectively!"),
                milestones: milestones
            }}
            habits={{
                topTitle: t("Student Toolkit"),
                mainTitlePart1: t("Strategies for"),
                mainTitlePart2: t("Success"),
                description: t("These tips will help you stay focused, avoid procrastination, and turn in assignments you are truly proud of."),
                stats: heritageStats,
                cards: [
                    { bgColor: "bg-gradient-to-br from-rose-500 to-indigo-600", icon: <BookOpen className="absolute top-10 right-10 w-20 h-20 text-white/20 group-hover:rotate-12 transition-transform" />, title: t("Schedule Time"), desc: t("Don't cram! Allocate specific days for prewriting, drafting, and editing separately."), titleColor: "", descColor: "text-white/80" },
                    { bgColor: "bg-white", borderClass: "border border-slate-800/10", icon: <Keyboard className="absolute top-10 right-10 w-20 h-20 text-slate-100 group-hover:-rotate-12 transition-transform" />, title: t("Embrace Mistakes"), desc: t("Your first draft will not be perfect, and that is exactly how it is supposed to be."), titleColor: "text-slate-900", descColor: "text-slate-500" }
                ]
            }}
            formats={{
                mainTitlePart1: t("Apply to Any"),
                mainTitlePart2: t("Assignment"),
                description: t("No matter what type of project you have, the core phases of the writing process remain your best tool."),
                steps: printSteps
            }}
            elements={{
                topTitle: t("Student Resources"),
                mainTitle: t("Key Preparation Steps"),
                members: teamMembers
            }}
            workflow={{
                topTitle: t("Interactive Guide"),
                mainTitle: t("Deep Dive"),
                description1: t("Let's look closer at what each phase actually entails for a student writer."),
                description2: t("Click through the phases to understand the specific mindset required for each step of your assignment."),
                data: footprintData,
                label1: t("Focus"),
                label2: t("Action")
            }}
            cta={{
                mainTitlePart1: t("Master Your"),
                mainTitlePart2: t("Assignments"),
                description: t("Now that you know the process, apply it to your next paper. Watch your confidence grow and your writing excel!"),
                buttonText: t("Begin Practice"),
                onButtonClick: () => navigate('/writer-pad'),
                image: "/images/learning/Master-Your-Assignments.jpg"
            }}
        />
    );
};

export default TheWritingProcess;
