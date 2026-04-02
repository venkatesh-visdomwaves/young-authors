import React from 'react';
import {
    PenTool, Lightbulb, Keyboard, BookOpen, Quote,
    Sparkles, Brain, Feather, Layers, Map, Stars, Star,
    MessageCircle, Type, Navigation, Target, ChevronRight,
    Mic, Video, Users, Heart, Smile, Frown
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import LearningLayout from '../../components/learning/LearningLayout';
import { useLanguage } from '../../utils/LanguageContext';

const IntroductionToStorytelling = () => {
    const navigate = useNavigate();
    const { t } = useLanguage();

    const milestones = [
        { year: t("Step 1"), title: t("Find Your Idea"), description: t("Every great tale begins with a spark. It could be an interesting character, a strange new world, or a simple 'what if'."), icon: <Lightbulb className="w-8 h-8 text-white" /> },
        { year: t("Step 2"), title: t("Build the World"), description: t("Imagine the setting where your tale unfolds. What does it look, sound, and feel like? Make it real for your audience."), icon: <Map className="w-8 h-8 text-white" /> },
        { year: t("Step 3"), title: t("Shape the Plot"), description: t("Decide the beginning, middle, and end. Give your characters a challenge to overcome and a journey to experience."), icon: <Navigation className="w-8 h-8 text-white" /> },
        { year: t("Step 4"), title: t("Find Your Voice"), description: t("Whether you're speaking, writing, or drawing, use your unique style to bring the characters and emotions alive."), icon: <Mic className="w-8 h-8 text-white" /> },
        { year: t("Step 5"), title: t("Refine the Tale"), description: t("Practice your pacing, adjust the details, and make sure the emotional impact hits just right."), icon: <Brain className="w-8 h-8 text-white" /> },
        { year: t("Step 6"), title: t("Captivate the Audience"), description: t("The magic happens when you share. Watch the reactions, listen to feedback, and connect with your listeners."), icon: <Stars className="w-8 h-8 text-white" /> }
    ];

    const mentorshipFeatures = [
        { title: t("Build Empathy and Connection"), description: t("Storytelling allows us to step into someone else's shoes, helping build deep connections and understanding between people.") },
        { title: t("Boost Confidence"), description: t("Learning how to tell a good story helps you speak more clearly and confidently in front of others.") },
        { title: t("Make Learning Memorable"), description: t("Facts are easy to forget, but a well-told story sticks in the mind forever. It's the best way to share knowledge.") }
    ];

    const teamMembers = [
        { name: t("Characters"), role: t("The Heart"), icon: <Users className="w-8 h-8 text-white" />, color: "from-blue-500 to-cyan-400", desc: t("The heroes, the villains, and the guides. Your audience needs someone to root for and relate to."), image: "/images/learning/story-character.jpg" },
        { name: t("Setting"), role: t("The Stage"), icon: <Map className="w-8 h-8 text-white" />, color: "from-purple-500 to-pink-500", desc: t("The vibrant backdrop of your tale. It sets the mood and grounds your audience in a specific time and place."), image: "/images/learning/sstory-setting.jpg" },
        { name: t("Plot"), role: t("The Journey"), icon: <Navigation className="w-8 h-8 text-white" />, color: "from-amber-400 to-orange-500", desc: t("The sequence of events, conflicts, and resolutions that keep the audience eagerly waiting to know 'what happens next?'."), image: "/images/learning/story-plot.jpg" },
        { name: t("Theme"), role: t("The Meaning"), icon: <Target className="w-8 h-8 text-white" />, color: "from-emerald-400 to-teal-500", desc: t("The underlying message or moral of the tale that leaves a lasting impact on the listener long after the story ends."), image: "/images/learning/story-theam.jpg" }
    ];

    const heritageStats = [
        { year: t("Rule 1"), label: t("Listen Actively"), icon: <Mic className="w-6 h-6 text-amber-500" /> },
        { year: t("Rule 2"), label: t("Observe the World"), icon: <Lightbulb className="w-6 h-6 text-indigo-500" /> },
        { year: t("Rule 3"), label: t("Practice Telling"), icon: <Users className="w-6 h-6 text-rose-500" /> }
    ];

    const printSteps = [
        { title: t("Oral Storytelling"), desc: t("The ancient art of using voice, expressions, and gestures to captivate listeners."), icon: <Mic className="w-10 h-10" />, colorFront: "text-amber-500", bgBack: "bg-amber-500", iconBack: "bg-amber-600/50" },
        { title: t("Visual Storytelling"), desc: t("Conveying narratives through images, film, sequential art, or expressive body language."), icon: <Video className="w-10 h-10" />, colorFront: "text-emerald-500", bgBack: "bg-emerald-500", iconBack: "bg-emerald-600/50" },
        { title: t("Written Storytelling"), desc: t("Crafting immersive worlds and compelling dialogues using carefully chosen words on paper."), icon: <BookOpen className="w-10 h-10" />, colorFront: "text-purple-500", bgBack: "bg-purple-500", iconBack: "bg-purple-600/50" }
    ];

    const footprintData = [
        { state: t("Imagining"), schools: t("Phase 1"), students: t("Dreaming"), focus: t("Closing your eyes and letting your mind wander. Gathering inspirations, emotions, and loose threads of ideas.") },
        { state: t("Structuring"), schools: t("Phase 2"), students: t("Outlining"), focus: t("Building the skeleton of your narrative. Deciding where the story starts, what the main conflict is, and how it resolves.") },
        { state: t("Narrating"), schools: t("Phase 3"), students: t("Expressing"), focus: t("Bringing the story out into the world. Using your voice, pen, or camera to let the tale take its physical form.") },
        { state: t("Listening"), schools: t("Phase 4"), students: t("Connecting"), focus: t("Paying attention to your audience's reactions. Adjusting the pace and delivery based on the energy in the room.") }
    ];

    return (
        <LearningLayout
            hero={{
                bgImage: "/images/learning/storyTalling-Banner.jpg",
                icon: <Mic className="w-5 h-5 text-blue-400" />,
                topTitle: t("Welcome to the Art of Narrative"),
                mainTitlePart1: t("Introduction to"),
                mainTitlePart2: t("Storytelling"),
                description: t("Discover the magic of weaving tales that captivate hearts. Learn how to turn ordinary moments into extraordinary adventures.")
            }}
            spark={{
                icon: <Quote className="w-5 h-5" />,
                topTitle: t("Engage Your Audience"),
                mainTitlePart1: t("What Exactly \nIs"),
                mainTitlePart2: t("Storytelling?"),
                content: (
                    <>
                        <p>{t("At its absolute core, storytelling is human connection. It is the timeless art of sharing experiences, emotions, and ideas through a narrative journey.")}</p>
                        <p>{t("Whether you're recounting a funny incident around a campfire, directing an epic sci-fi movie, or drawing a comic book, you are taking people on a voyage. It holds the power to shape beliefs and inspire action.")}</p>
                        <p>{t("Everyone has a tale to tell. You are the architect of the narrative!")}</p>
                    </>
                ),
                image: "/images/learning/Storytelling-Tools.jpg"
            }}
            legacy={{
                image: "/images/learning/impact-of-stories.jpg",
                icon: <Sparkles className="w-5 h-5" />,
                topTitle: t("Why We Share"),
                mainTitlePart1: t("The Impact of"),
                mainTitlePart2: t("Narratives"),
                content: (
                    <>
                        <p>{t("Stories are the very fabric of human history. For thousands of years, before books or the internet even existed, stories were how we passed down knowledge, traditions, and survival skills.")}</p>
                        <p>{t("When you master storytelling, you gain the ability to move people. You can change minds, spark movements, and bring comfort, laughter, and hope to those who listen.")}</p>
                    </>
                ),
                quoteIcon: <Users className="w-12 h-12 text-blue-500 mb-4 opacity-50 absolute top-4 right-4" />,
                quoteText: t("After nourishment, shelter and companionship, stories are the thing we need most in the world.")
            }}
            benefits={{
                topTitle: t("Benefits of Narrating"),
                mainTitle: t("Why Start Storytelling?"),
                description: t("Crafting narratives exercises your imagination and strengthens emotional intelligence. It transforms how you relate to the world and empowers you to share your unique perspective."),
                features: mentorshipFeatures,
                image: "/images/learning/Storytelling-engaging.jpg"
            }}
            timeline={{
                mainTitle: t("The Storytelling Journey"),
                description: t("No great story is woven overnight! Here is the process that master storytellers use to hook their audience from the first word to the very last."),
                milestones: milestones
            }}
            habits={{
                topTitle: t("Best Practices"),
                mainTitlePart1: t("Habits of Great"),
                mainTitlePart2: t("Storytellers"),
                description: t("Want to hold people spellbound with your words? Like acting or painting, storytelling is an art that thrives on practice. Develop these habits!"),
                stats: heritageStats,
                cards: [
                    { bgColor: "bg-gradient-to-br from-rose-500 to-indigo-600", icon: <Star className="absolute top-10 right-10 w-20 h-20 text-white/20 group-hover:rotate-12 transition-transform" />, title: t("Consume Stories"), desc: t("Read folklore, watch classic movies, and listen to podcasts. Learn from the masters!"), titleColor: "", descColor: "text-white/80" },
                    { bgColor: "bg-white", borderClass: "border border-slate-800/10", icon: <Users className="absolute top-10 right-10 w-20 h-20 text-slate-100 group-hover:-rotate-12 transition-transform" />, title: t("Study People"), desc: t("Watch how folks behave, speak, and react. Real life is the best inspiration."), titleColor: "text-slate-900", descColor: "text-slate-500" }
                ]
            }}
            formats={{
                mainTitlePart1: t("Choose Your"),
                mainTitlePart2: t("Medium"),
                description: t("Narratives come in many forms. Which of these storytelling mediums calls to you the most?"),
                steps: printSteps
            }}
            elements={{
                topTitle: t("The Pillars of Narrative"),
                mainTitle: t("Elements of a Story"),
                members: teamMembers
            }}
            workflow={{
                topTitle: t("The Process"),
                mainTitle: t("Phases of Storytelling"),
                description1: t("Crafting a narrative that resonates doesn't happen by accident. It's a journey of discovery, structuring, and connecting with others."),
                description2: t("Explore the distinct phases that transform a bare idea into a memorable experience."),
                data: footprintData,
                label1: t("Stage"),
                label2: t("Action")
            }}
            cta={{
                mainTitlePart1: t("Ready to Share"),
                mainTitlePart2: t("Your Tale?"),
                description: t("You've seen the mechanics, embraced the habits, and gathered the elements. The stage is set, and the audience is waiting for your unique narrative."),
                buttonText: t("Start Exploring"),
                onButtonClick: () => navigate('/writer-pad'),
                image: "/images/learning/Storytelling-Stage.jpg"
            }}
        />
    );
};

export default IntroductionToStorytelling;
