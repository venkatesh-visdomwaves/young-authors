import React from 'react';
import {
    Briefcase, Target, Monitor, FileText, CheckCircle,
    Clock, Users, MessageSquare, Send, Zap,
    Navigation, Edit3, Award, TrendingUp, Presentation,
    Mail, Layout, BookOpen
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import LearningLayout from '../../components/learning/LearningLayout';

const ProfessionalWritingTips = () => {
    const navigate = useNavigate();

    const milestones = [
        { year: "Step 1", title: "Audience Analysis", description: "Determine who will read your document. Tailor your tone, vocabulary, and level of detail to their expectations and knowledge.", icon: <Users className="w-8 h-8 text-white" /> },
        { year: "Step 2", title: "Clear Objective", description: "Define the primary goal of your communication. Are you trying to inform, persuade, or request action? Make it obvious early on.", icon: <Target className="w-8 h-8 text-white" /> },
        { year: "Step 3", title: "Structuring", description: "Organize your points logically. Use headings, bullet points, and short paragraphs to make the document skimmable and highly readable.", icon: <Layout className="w-8 h-8 text-white" /> },
        { year: "Step 4", title: "Drafting", description: "Write your initial version focusing on getting all necessary information down. Keep sentences concise and use active voice.", icon: <FileText className="w-8 h-8 text-white" /> },
        { year: "Step 5", title: "Refining", description: "Review your draft. Cut out jargon, unnecessary words, and passive constructions. Ensure a professional, objective tone.", icon: <Edit3 className="w-8 h-8 text-white" /> },
        { year: "Step 6", title: "Proofreading", description: "Check carefully for spelling, grammar, and formatting errors. A flawless document builds trust and credibility.", icon: <CheckCircle className="w-8 h-8 text-white" /> }
    ];

    const mentorshipFeatures = [
        { title: "Build Professional Credibility", description: "Clear, error-free writing demonstrates competence and attention to detail, establishing you as a reliable professional in your field." },
        { title: "Drive Results and Action", description: "Persuasive and concise communication ensures your requests are understood quickly, leading to faster decisions and better outcomes." },
        { title: "Prevent Miscommunication", description: "Precise writing eliminates ambiguity, saving time and preventing costly errors in the workplace." }
    ];

    const teamMembers = [
        { name: "Clarity", role: "The Goal", icon: <Target className="w-8 h-8 text-white" />, color: "from-blue-500 to-cyan-400", desc: "Using simple, direct language so your message is understood immediately on the first read.", image: "/images/learning/Clarity-The-Goal.jpg" },
        { name: "Conciseness", role: "The Method", icon: <Zap className="w-8 h-8 text-white" />, color: "from-purple-500 to-pink-500", desc: "Expressing your ideas in the fewest possible words without sacrificing meaning or courtesy.", image: "/images/learning/Conciseness-The-Method.jpg" },
        { name: "Tone", role: "The Attitude", icon: <MessageSquare className="w-8 h-8 text-white" />, color: "from-amber-400 to-orange-500", desc: "Maintaining a respectful, objective, and professional voice appropriate for the workplace context.", image: "/images/learning/Tone-The-Attitude.jpg" },
        { name: "Formatting", role: "The Appearance", icon: <Layout className="w-8 h-8 text-white" />, color: "from-emerald-400 to-teal-500", desc: "Using white space, bold text, and lists to make your document visually appealing and easy to scan.", image: "/images/learning/Formatting-The-Appearance.jpg" }
    ];

    const heritageStats = [
        { year: "Habit 1", label: "Bottom Line Up Front", icon: <TrendingUp className="w-6 h-6 text-amber-500" /> },
        { year: "Habit 2", label: "Use Active Voice", icon: <Zap className="w-6 h-6 text-indigo-500" /> },
        { year: "Habit 3", label: "Proofread Twice", icon: <CheckCircle className="w-6 h-6 text-rose-500" /> }
    ];

    const printSteps = [
        { title: "Emails", desc: "The backbone of daily communication. Keep them focused, with clear subject lines and actionable requests.", icon: <Mail className="w-10 h-10" />, colorFront: "text-amber-500", bgBack: "bg-amber-500", iconBack: "bg-amber-600/50" },
        { title: "Reports", desc: "Detailed documents providing facts, analysis, and recommendations for informed decision-making.", icon: <FileText className="w-10 h-10" />, colorFront: "text-emerald-500", bgBack: "bg-emerald-500", iconBack: "bg-emerald-600/50" },
        { title: "Proposals", desc: "Persuasive documents designed to pitch an idea, project, or service to internal or external stakeholders.", icon: <Presentation className="w-10 h-10" />, colorFront: "text-purple-500", bgBack: "bg-purple-500", iconBack: "bg-purple-600/50" }
    ];

    const footprintData = [
        { state: "Preparation", schools: "Phase 1", students: "Planning", focus: "Understanding the receiver's needs and clearly defining the action you want them to take." },
        { state: "Drafting", schools: "Phase 2", students: "Writing", focus: "Putting information into a logical order, using clear headings and bullet points for readability." },
        { state: "Reviewing", schools: "Phase 3", students: "Editing", focus: "Checking for tone, conciseness, and clarity. Removing any emotional or unprofessional language." },
        { state: "Finalizing", schools: "Phase 4", students: "Proofing", focus: "Verifying formatting, checking attachments, and eliminating typos before hitting send." }
    ];

    return (
        <LearningLayout
            hero={{
                bgImage: "/images/learning/Professional-Writing-Banner.jpg",
                icon: <Briefcase className="w-5 h-5 text-blue-400" />,
                topTitle: "Master Workplace Communication",
                mainTitlePart1: "Professional",
                mainTitlePart2: "Writing Tips",
                description: "Elevate your career with powerful communication. Learn how to write clearly, concisely, and persuasively in any professional setting."
            }}
            spark={{
                icon: <Monitor className="w-5 h-5" />,
                topTitle: "Business Communication",
                mainTitlePart1: "What makes it",
                mainTitlePart2: "Professional?",
                content: (
                    <>
                        <p>Unlike creative or academic writing, professional writing is highly pragmatic. Its primary purpose is to convey information quickly and effectively to facilitate business operations.</p>
                        <p>In the workplace, time is a premium. The best professional writing respects the reader's time by being <strong>clear, concise, and structured for easy scanning.</strong></p>
                        <p>Whether you're messaging a colleague or proposing a strategy to executives, your writing represents your professional brand.</p>
                    </>
                ),
                image: "/images/learning/Professional-Workspace.jpg"
            }}
            legacy={{
                image: "/images/learning/Business-Impact.jpg",
                icon: <TrendingUp className="w-5 h-5" />,
                topTitle: "Career Advancement",
                mainTitlePart1: "The ROI of",
                mainTitlePart2: "Great Communication",
                content: (
                    <>
                        <p>Poor communication costs organizations millions of dollars annually in lost productivity and errors. Strong writing skills are highly sought after by employers.</p>
                        <p>When you master professional writing, you stand out. You become the go-to person for important presentations, crucial client emails, and strategic proposals.</p>
                    </>
                ),
                quoteIcon: <Award className="w-12 h-12 text-blue-500 mb-4 opacity-50 absolute top-4 right-4" />,
                quoteText: "Clear writing means clear thinking. You can have all the great ideas in the world, but if you can't communicate them, nobody will hear them."
            }}
            benefits={{
                topTitle: "Professional Edge",
                mainTitle: "Why Polish Your Skills?",
                description: "Developing a sharp professional writing style directly impacts your efficiency, your team's alignment, and your overall career trajectory.",
                features: mentorshipFeatures,
                image: "/images/learning/Professional-Discussion.jpg   "
            }}
            timeline={{
                mainTitle: "The Professional Process",
                description: "Structured communication is effective communication. Follow this systematic approach to compose high-quality business documents.",
                milestones: milestones
            }}
            habits={{
                topTitle: "Daily Execution",
                mainTitlePart1: "Habits of Effective",
                mainTitlePart2: "Professionals",
                description: "In corporate settings, speed and clarity are key. Develop these habits to ensure your messages hit the mark every time.",
                stats: heritageStats,
                cards: [
                    { bgColor: "bg-gradient-to-br from-rose-500 to-indigo-600", icon: <Clock className="absolute top-10 right-10 w-20 h-20 text-white/20 group-hover:rotate-12 transition-transform" />, title: "Respect Time", desc: "Get straight to the point. Make your main request or conclusion visible in the first sentences.", titleColor: "", descColor: "text-white/80" },
                    { bgColor: "bg-white", borderClass: "border border-slate-800/10", icon: <CheckCircle className="absolute top-10 right-10 w-20 h-20 text-slate-100 group-hover:-rotate-12 transition-transform" />, title: "Double Check", desc: "Never send immediately. Verify attachments, recipients, and tone before hitting send.", titleColor: "text-slate-900", descColor: "text-slate-500" }
                ]
            }}
            formats={{
                mainTitlePart1: "Common Business",
                mainTitlePart2: "Formats",
                description: "Different situations call for different mediums. Master these core document types used in modern workplaces.",
                steps: printSteps
            }}
            elements={{
                topTitle: "The Fundamentals",
                mainTitle: "Pillars of Professional Copy",
                members: teamMembers
            }}
            workflow={{
                topTitle: "The Workflow",
                mainTitle: "Drafting Workflow",
                description1: "Implementing a structured workflow ensures your business documents are generated efficiently without missing key details.",
                description2: "Navigate through the crucial phases of professional drafting.",
                data: footprintData,
                label1: "Stage",
                label2: "Action"
            }}
            cta={{
                mainTitlePart1: "Ready to",
                mainTitlePart2: "Apply the Tips?",
                description: "Put your professional writing skills to the test. Draft your emails, polish your memos, and master workplace communication.",
                buttonText: "Open The Writer Pad",
                buttonIcon: <Send className="w-6 h-6" />,
                onButtonClick: () => navigate('/writer-pad'),
                image: "/images/learning/Professional-Action.jpg"
            }}
        />
    );
};

export default ProfessionalWritingTips;
