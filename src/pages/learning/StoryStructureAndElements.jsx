import React from 'react';
import {
    PenTool, Lightbulb, Keyboard, BookOpen, Quote,
    Sparkles, Brain, Feather, Layers, Map, Stars, Star,
    MessageCircle, Type, Navigation, Target, ChevronRight,
    Mic, Video, Users, CheckCircle, Edit3, AlignLeft, FileText,
    Heart, Compass, Eye, Image
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import LearningLayout from '../../components/learning/LearningLayout';
import { useLanguage } from '../../utils/LanguageContext';

const StoryStructureAndElements = () => {
    const navigate = useNavigate();
    const { t } = useLanguage();

    const milestones = [
        {
            year: t("Element 1"),
            title: t("Characters"),
            description: t("The people, animals, or beings in your story. Without compelling characters, readers have no one to root for."),
            icon: <Users className="w-8 h-8 text-white" />
        },
        {
            year: t("Element 2"),
            title: t("Setting"),
            description: t("The time and place where the story occurs. It builds the atmosphere and grounds your narrative in a believable world."),
            icon: <Map className="w-8 h-8 text-white" />
        },
        {
            year: t("Element 3"),
            title: t("Plot"),
            description: t("The sequence of events that make up the story. It includes the inciting incident, rising action, climax, and resolution."),
            icon: <Layers className="w-8 h-8 text-white" />
        },
        {
            year: t("Element 4"),
            title: t("Conflict"),
            description: t("The challenge or problem the protagonist faces. Conflict drives the plot forward and creates tension."),
            icon: <Target className="w-8 h-8 text-white" />
        },
        {
            year: t("Element 5"),
            title: t("Theme"),
            description: t("The underlying central idea or message of the story (e.g., love, courage, friendship, coming of age)."),
            icon: <Lightbulb className="w-8 h-8 text-white" />
        },
        {
            year: t("Element 6"),
            title: t("Point of View"),
            description: t("The perspective from which the story is told. It filters how the reader receives the events and understands the characters."),
            icon: <Eye className="w-8 h-8 text-white" />
        }
    ];

    const mentorshipFeatures = [
        {
            title: t("Engages the Reader's Emotion"),
            description: t("Strong elements make a story immersive. When readers care about characters and conflicts, they can't put the book down.")
        },
        {
            title: t("Creates Meaningful Narratives"),
            description: t("By weaving themes through a well-structured plot, students learn to convey deeper meanings and life lessons.")
        },
        {
            title: t("Builds Structural Logic"),
            description: t("Understanding story arcs helps students organize their creativity, ensuring the beginning, middle, and end connect logically.")
        }
    ];

    const teamMembers = [
        { name: t("Character"), role: t("The Cast"), icon: <Users className="w-8 h-8 text-white" />, color: "from-blue-500 to-cyan-400", desc: t("Crafting protagonists with desires and flaws, and antagonists that challenge them."), image: "/images/learning/Elements-of-story-character.jpg" },
        { name: t("Setting"), role: t("The World"), icon: <Map className="w-8 h-8 text-white" />, color: "from-purple-500 to-pink-500", desc: t("Painting a vivid backdrop that influences the mood and choices of the characters."), image: "/images/learning/Element_of-stort-Setting.jpg" },
        { name: t("Plot"), role: t("The Journey"), icon: <Layers className="w-8 h-8 text-white" />, color: "from-amber-400 to-orange-500", desc: t("Designing a roller-coaster of events that build tension up to a thrilling climax."), image: "/images/learning/Elements-of-story-plot.jpg" },
        { name: t("Theme"), role: t("The Message"), icon: <Lightbulb className="w-8 h-8 text-white" />, color: "from-emerald-400 to-teal-500", desc: t("Subtly integrating the universal lessons and ideas your story seeks to communicate."), image: "/images/learning/Element-of-story-theam.jpg" }
    ];

    const heritageStats = [
        { year: t("Rule 1"), label: t("Show, Don't Tell"), icon: <Image className="w-6 h-6 text-amber-500" /> },
        { year: t("Rule 2"), label: t("Raise the Stakes"), icon: <Target className="w-6 h-6 text-indigo-500" /> },
        { year: t("Rule 3"), label: t("Know Your Ending"), icon: <Compass className="w-6 h-6 text-rose-500" /> }
    ];

    const printSteps = [
        { title: t("Man vs. Man"), desc: t("A character faces opposition from another character, creating interpersonal drama."), icon: <Users className="w-10 h-10" />, colorFront: "text-amber-500", bgBack: "bg-amber-500", iconBack: "bg-amber-600/50" },
        { title: t("Man vs. Nature"), desc: t("A character struggles against the forces of nature, fighting for survival."), icon: <Map className="w-10 h-10" />, colorFront: "text-emerald-500", bgBack: "bg-emerald-500", iconBack: "bg-emerald-600/50" },
        { title: t("Man vs. Self"), desc: t("Internal conflict where a character battles their own fears, flaws, or moral dilemmas."), icon: <Brain className="w-10 h-10" />, colorFront: "text-purple-500", bgBack: "bg-purple-500", iconBack: "bg-purple-600/50" }
    ];

    const footprintData = [
        { state: t("Introduction"), schools: t("Act 1"), students: t("Exposition"), focus: t("Introduce the main characters, establish the setting, and present the normal world before the inciting incident disrupts it.") },
        { state: t("Rising Action"), schools: t("Act 2"), students: t("Complications"), focus: t("The protagonist pursues their goal but faces increasingly difficult obstacles, building tension and developing character relationships.") },
        { state: t("The Climax"), schools: t("Act 3"), students: t("Turning Point"), focus: t("The moment of highest tension! The protagonist faces their biggest challenge and the outcome of the story is decided here.") },
        { state: t("Resolution"), schools: t("Act 4"), students: t("Denouement"), focus: t("Tying up loose ends, showing the aftermath of the climax, and revealing how the characters have changed (the new normal).") }
    ];

    return (
        <LearningLayout
            hero={{
                bgImage: "/images/learning/Storytelling-Banner.jpg",
                icon: <Sparkles className="w-5 h-5 text-blue-400" />,
                topTitle: t("The Anatomy of a Story"),
                mainTitlePart1: t("Story Structure"),
                mainTitlePart2: t("& Elements"),
                description: t("Discover the essential building blocks that transform a random sequence of events into a captivating, emotional journey.")
            }}
            spark={{
                icon: <Quote className="w-5 h-5" />,
                topTitle: t("Constructing Narratives"),
                mainTitlePart1: t("What Makes a"),
                mainTitlePart2: t("Good Story?"),
                content: (
                    <>
                        <p>{t("At its absolute core, a story is about a character who wants something badly and faces obstacles trying to get it. How you arrange those obstacles is your story's structure.")}</p>
                        <p>{t("Every compelling book, movie, and play relies on specific elements: ")}<strong>{t("Characters, Setting, Plot, Conflict, and Theme.")}</strong></p>
                        <p>{t("When these elements are woven together creatively on a solid structural framework, you have the power to captivate an audience!")}</p>
                    </>
                ),
                image: "/images/learning/Makes-A-Good-story.jpg"
            }}
            legacy={{
                image: "/images/learning/Structure-Metter.jpg",
                icon: <Sparkles className="w-5 h-5" />,
                topTitle: t("The Magic of Structure"),
                mainTitlePart1: t("Why Structure"),
                mainTitlePart2: t("Matters"),
                content: (
                    <>
                        <p>{t("The human brain is hardwired for stories. However, if a story meanders without direction, the reader will quickly lose interest.")}</p>
                        <p>{t("Structure acts as the skeleton of your narrative. It ensures pacing is maintained, tension builds appropriately, and the emotional payoff at the end feels earned and satisfying.")}</p>
                    </>
                ),
                quoteIcon: <BookOpen className="w-12 h-12 text-blue-500 mb-4 opacity-50 absolute top-4 right-4" />,
                quoteText: t("There is no greater agony than bearing an untold story inside you. Learning the structure provides the vessel to pour that story into.")
            }}
            benefits={{
                topTitle: t("Creative Power"),
                mainTitle: t("Why Master Context?"),
                description: t("A great plot isn't just about explosions and magic; it's about meaningful change. Mastering story elements enables you to craft unforgettable tales."),
                features: mentorshipFeatures,
                image: "/images/learning/Why-Master-Context.jpg"
            }}
            timeline={{
                mainTitle: t("The 6 Elements of Story"),
                description: t("Every piece of fiction relies on these fundamental building blocks to come alive. Use them wisely!"),
                milestones: milestones
            }}
            habits={{
                topTitle: t("Author Advice"),
                mainTitlePart1: t("Rules for Great"),
                mainTitlePart2: t("Storytelling"),
                description: t("Want to write unforgettable fiction? Keep these golden rules in mind as you develop your plots and characters."),
                stats: heritageStats,
                cards: [
                    { bgColor: "bg-gradient-to-br from-rose-500 to-indigo-600", icon: <BookOpen className="absolute top-10 right-10 w-20 h-20 text-white/20 group-hover:rotate-12 transition-transform" />, title: t("Give Agency"), desc: t("Characters should drive the plot through their choices, rather than having things just happen to them."), titleColor: "", descColor: "text-white/80" },
                    { bgColor: "bg-white", borderClass: "border border-slate-800/10", icon: <Heart className="absolute top-10 right-10 w-20 h-20 text-slate-100 group-hover:-rotate-12 transition-transform" />, title: t("Make it Emotional"), desc: t("Facts deliver information, but stories deliver emotion. Connect with the reader's heart."), titleColor: "text-slate-900", descColor: "text-slate-500" }
                ]
            }}
            formats={{
                mainTitlePart1: t("Explore"),
                mainTitlePart2: t("Conflict"),
                description: t("Conflict is the engine of your story. Every gripping plot relies on one of these core types of struggles."),
                steps: printSteps
            }}
            elements={{
                topTitle: t("The Core Ingredients"),
                mainTitle: t("Visualizing Structure"),
                members: teamMembers
            }}
            workflow={{
                topTitle: t("The Narrative Arc"),
                mainTitle: t("The Plot Mountain"),
                description1: t("Most great stories follow a familiar pattern of rising and falling tension."),
                description2: t("Click through the phases of the classic Narrative Arc to learn how a plot should unfold from beginning to end."),
                data: footprintData,
                label1: t("Standard Arc"),
                label2: t("Role")
            }}
            cta={{
                mainTitlePart1: t("Ready to Tell Your"),
                mainTitlePart2: t("Tale?"),
                description: t("You have the blueprint. You know the elements. Now it's time to build your own literary world."),
                buttonText: t("Start Shaping Stories"),
                onButtonClick: () => navigate('/writer-pad'),
                image: "/images/learning/Ready-to-Tell-Your-Tale.jpg"
            }}
        />
    );
};

export default StoryStructureAndElements;
