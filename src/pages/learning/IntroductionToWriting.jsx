import React from 'react';
import {
    PenTool, Lightbulb, Keyboard, BookOpen, Quote,
    Sparkles, Brain, Feather, Layers, Map, Stars, Star,
    MessageCircle, Type, Navigation, Target
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import LearningLayout from '../../components/learning/LearningLayout';
import { useLanguage } from '../../utils/LanguageContext';

const IntroductionToWriting = () => {
    const navigate = useNavigate();
    const { t } = useLanguage();

    const milestones = [
        { year: t("Step 1"), title: t("Find Your Spark"), description: t("Writing begins with a single idea. It could be a dream, a memory, or a 'what if' question that pops into your head while daydreaming."), icon: <Lightbulb className="w-8 h-8 text-white" /> },
        { year: t("Step 2"), title: t("Plan Your World"), description: t("Before you start typing, imagine who lives in your story, where they are, and what exciting problem they need to solve."), icon: <Map className="w-8 h-8 text-white" /> },
        { year: t("Step 3"), title: t("The First Draft"), description: t("Just write! Don't worry about spelling or grammar yet. Let your imagination run wild and get your ideas out of your head and onto the paper."), icon: <PenTool className="w-8 h-8 text-white" /> },
        { year: t("Step 4"), title: t("Review & Refine"), description: t("Read your story out loud. Add sensory details, fix any plot holes, and make your characters shine even brighter."), icon: <Brain className="w-8 h-8 text-white" /> },
        { year: t("Step 5"), title: t("Polishing"), description: t("This is where you check your punctuation, capitalization, and grammar to make sure your story is easy for others to read."), icon: <Type className="w-8 h-8 text-white" /> },
        { year: t("Step 6"), title: t("Share with the World"), description: t("The best part of writing is sharing it! Show it to a friend, read it to your family, or publish it for everyone to enjoy."), icon: <Stars className="w-8 h-8 text-white" /> }
    ];

    const mentorshipFeatures = [
        { title: t("Express Your True Self"), description: t("Writing is a superpower that lets you share exactly what you're thinking and feeling, building confidence in your own unique voice.") },
        { title: t("Organize Your Thoughts"), description: t("Putting words on paper helps clear your mind and arrange messy, complicated ideas into clear, logical stories and arguments.") },
        { title: t("Create Infinite Worlds"), description: t("With nothing but a pen and paper or a keyboard, you can build entire universes that didn't exist a minute ago.") }
    ];

    const teamMembers = [
        { name: t("Characters"), role: t("The Who"), icon: <MessageCircle className="w-8 h-8 text-white" />, color: "from-blue-500 to-cyan-400", desc: t("The heroes, the villains, and the friends. Every great story needs interesting people (or aliens, or animals!) to follow."), image: "/images/learning/Elements-of-story-character.jpg" },
        { name: t("Setting"), role: t("The Where & When"), icon: <Map className="w-8 h-8 text-white" />, color: "from-purple-500 to-pink-500", desc: t("A spooky castle, an underwater city, or a normal middle school. This is the stage where your story happens."), image: "/images/learning/Element_of-stort-Setting.jpg" },
        { name: t("Plot"), role: t("The What Happens"), icon: <Navigation className="w-8 h-8 text-white" />, color: "from-amber-400 to-orange-500", desc: t("The thrilling events, the big problem, and the exciting climax. It's the journey your characters go on."), image: "/images/learning/Elements-of-story-plot.jpg" },
        { name: t("Theme"), role: t("The Big Idea"), icon: <Target className="w-8 h-8 text-white" />, color: "from-emerald-400 to-teal-500", desc: t("The hidden lesson or meaning in your story, like 'friendship conquers all' or 'bravery comes in small packages'."), image: "/images/learning/Element-of-story-theam.jpg" }
    ];

    const heritageStats = [
        { year: t("Rule 1"), label: t("Read Every Day"), icon: <BookOpen className="w-6 h-6 text-amber-500" /> },
        { year: t("Rule 2"), label: t("Keep a Journal"), icon: <Feather className="w-6 h-6 text-indigo-500" /> },
        { year: t("Rule 3"), label: t("Don't Fear Mistakes"), icon: <Layers className="w-6 h-6 text-rose-500" /> }
    ];

    const printSteps = [
        { title: t("Fiction"), desc: t("Stories built entirely from imagination, like fantasy and sci-fi."), icon: <Sparkles className="w-10 h-10" />, colorFront: "text-amber-500", bgBack: "bg-amber-500", iconBack: "bg-amber-600/50" },
        { title: t("Non-Fiction"), desc: t("Writing based on true facts, real people, and actual events."), icon: <BookOpen className="w-10 h-10" />, colorFront: "text-emerald-500", bgBack: "bg-emerald-500", iconBack: "bg-emerald-600/50" },
        { title: t("Poetry"), desc: t("Creative writing using rhythm, rhyme, and beautiful imagery."), icon: <Feather className="w-10 h-10" />, colorFront: "text-purple-500", bgBack: "bg-purple-500", iconBack: "bg-purple-600/50" }
    ];

    const footprintData = [
        { state: t("Brainstorming"), schools: t("Phase 1"), students: t("Ideas"), focus: t("Mind maps, lists, and doodles. This is where you catch your ideas before they fly away! Every wild thought is welcome here.") },
        { state: t("Drafting"), schools: t("Phase 2"), students: t("Writing"), focus: t("Putting sentences together to form paragraphs. It doesn't have to be perfect; the goal is simply to get the story out.") },
        { state: t("Revising"), schools: t("Phase 3"), students: t("Improving"), focus: t("Making big changes. Moving paragraphs around, adding more details, or changing the ending to make it more exciting.") },
        { state: t("Editing"), schools: t("Phase 4"), students: t("Fixing"), focus: t("The cleanup crew! Fixing spelling, checking punctuation, and making sure the grammar is correct before anyone reads it.") }
    ];

    return (
        <LearningLayout
            hero={{
                bgImage: "/images/learning/Writing-Banner.jpg",
                icon: <PenTool className="w-5 h-5 text-blue-400" />,
                topTitle: t("Welcome to the World of Words"),
                mainTitlePart1: t("Introduction to"),
                mainTitlePart2: t("Writing"),
                description: t("Discover the magic of putting your imagination onto paper. Learn how ordinary words can build extraordinary worlds.")
            }}
            spark={{
                icon: <Quote className="w-5 h-5" />,
                topTitle: t("Discover Your Voice"),
                mainTitlePart1: t("What Exactly"),
                mainTitlePart2: t("Is Writing?"),
                content: (
                    <>
                        <p>{t("At its core, writing is simply thinking on paper. It is the ability to take the invisible thoughts swirling around in your mind and make them visible for the rest of the world.")}</p>
                        <p>{t("Whether you're making up a thrilling story about dragons, keeping a diary about your day, or explaining how a volcano works for a science project, writing is your most powerful tool to communicate.")} <strong>{t("It gives you a voice that can travel across time and space.")}</strong></p>
                        <p>{t("There's no single \"right way\" to write a story. You are the boss of the blank page!")}</p>
                    </>
                ),
                image: "/images/learning/Writing-Tools.jpg"
            }}
            legacy={{
                image: "/images/learning/powerOfWords.jpg",
                icon: <Sparkles className="w-5 h-5" />,
                topTitle: t("Why We Write"),
                mainTitlePart1: t("The Power of"),
                mainTitlePart2: t("Words"),
                content: (
                    <>
                        <p>{t("Writing is more than just passing English class. It is the foundation of almost everything we do. From the code that built your favorite video game, to the script of the movie you watched last weekend, someone had to write it first.")}</p>
                        <p>{t("When you write, you become an active creator rather than just a consumer. Instead of just playing games or watching TV, you're making something completely new that belongs entirely to you.")}</p>
                    </>
                ),
                quoteIcon: <BookOpen className="w-12 h-12 text-blue-500 mb-4 opacity-50 absolute top-4 right-4" />,
                quoteText: t("A reader lives a thousand lives before he dies. But a writer is the one who created all those lives for them.")
            }}
            benefits={{
                topTitle: t("Benefits of Writing"),
                mainTitle: t("Why Start Writing?"),
                description: t("Writing frequently does more than just make you a better speller. It actually changes how your brain processes the world around you, making you a better thinker, speaker, and problem-solver."),
                features: mentorshipFeatures,
                image: "/images/learning/Why-Start-Writing.jpg"
            }}
            timeline={{
                mainTitle: t("The Writing Journey"),
                description: t("No one writes a perfect book on their first try! Here is the step-by-step process that every author uses, from beginners to famous professionals."),
                milestones: milestones
            }}
            habits={{
                topTitle: t("Best Practices"),
                mainTitlePart1: t("Habits of Great"),
                mainTitlePart2: t("Writers"),
                description: t("Want to become a master storyteller? Like any skill, such as playing basketball or learning the piano, writing takes practice. Try setting up these healthy habits!"),
                stats: heritageStats,
                cards: [
                    { bgColor: "bg-gradient-to-br from-rose-500 to-indigo-600", icon: <Star className="absolute top-10 right-10 w-20 h-20 text-white/20 group-hover:rotate-12 transition-transform" />, title: t("Read A Lot"), desc: t("The secret formula to great writing? Reading books by great writers!"), titleColor: "", descColor: "text-white/80" },
                    { bgColor: "bg-white", borderClass: "border border-slate-800/10", icon: <BookOpen className="absolute top-10 right-10 w-20 h-20 text-slate-100 group-hover:-rotate-12 transition-transform" />, title: t("Be Observant"), desc: t("Look closely at the world around you. Notice sounds, smells, and colors."), titleColor: "text-slate-900", descColor: "text-slate-500" }
                ]
            }}
            formats={{
                mainTitlePart1: t("Choose Your"),
                mainTitlePart2: t("Genre"),
                description: t("There are many different paths a writer can take. Which one of these styles excites you the most?"),
                steps: printSteps
            }}
            elements={{
                topTitle: t("The Pieces of the Puzzle"),
                mainTitle: t("Elements of a Story"),
                members: teamMembers
            }}
            workflow={{
                topTitle: t("How We Work"),
                mainTitle: t("Phases of Writing"),
                description1: t("Did you know that writers actually spend more time editing and revising than they do coming up with the first draft? It's true!"),
                description2: t("Click on each phase to discover what happens during the different stages of creating a book."),
                data: footprintData,
                label1: t("Stage"),
                label2: t("Action")
            }}
            cta={{
                mainTitlePart1: t("Ready to Begin"),
                mainTitlePart2: t("Your Story?"),
                description: t("You've learned the basics, explored the process, and discovered the elements of story. The blank page is waiting for your unique voice and brilliant ideas."),
                buttonText: t("Open The Writer Pad"),
                onButtonClick: () => navigate('/writer-pad'),
                image: "/images/learning/Ready-to-Begin.jpg"
            }}
        />
    );
};

export default IntroductionToWriting;
