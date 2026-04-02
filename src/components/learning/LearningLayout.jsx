import React, { useState } from 'react';
import { Navigation, ChevronRight } from 'lucide-react';
import { useTheme } from "../../utils/ThemeContext";

const LearningLayout = ({
    hero,
    spark,
    legacy,
    benefits,
    timeline,
    habits,
    formats,
    elements,
    workflow,
    cta
}) => {
    const { theme } = useTheme();
    const [activeFootprint, setActiveFootprint] = useState(0);

    return (
        <div className={`pt-0 pb-20 min-h-screen font-sans transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950 text-slate-100" : "bg-[#F8FAFC] text-slate-900"}`}>
            {/* Hero Banner Section */}
            <div className="relative w-full bg-[#0F172A] py-36 md:py-45 px-4 overflow-hidden shadow-2xl">
                <div className="absolute inset-0 z-0">
                    <img
                        src={hero.bgImage}
                        alt="Banner"
                        className="w-full h-full object-cover opacity-60 mix-blend-screen"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/20 to-transparent"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/20 via-transparent to-[#0F172A]/20"></div>
                </div>

                <div className="relative z-10 max-w-5xl mx-auto text-center text-white mt-12">
                    <div className="inline-flex items-center gap-2 mb-8 border border-blue-500/30 bg-blue-500/10 px-6 py-2 rounded-full backdrop-blur-md">
                        {hero.icon}
                        <p className="text-blue-400 font-bold tracking-widest uppercase text-sm">{hero.topTitle}</p>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight drop-shadow-2xl">
                        {hero.mainTitlePart1} <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-blue-400 to-indigo-500">{hero.mainTitlePart2}</span>
                    </h1>
                    <p className="text-xl md:text-3xl text-slate-300 leading-relaxed font-light max-w-4xl mx-auto">
                        {hero.description}
                    </p>
                </div>
            </div>

            {/* The Founders' Spark (New Section) */}
            <div className="max-w-7xl mx-auto px-4 py-28">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Text Content */}
                    <div className="lg:w-1/2 w-full">
                        <div className="inline-flex items-center gap-2 mb-4 text-emerald-600 font-bold uppercase tracking-widest text-sm">
                            {spark.icon}
                            {spark.topTitle}
                        </div>
                        <h2 className={`text-5xl font-black mb-6 leading-tight transition-colors duration-300 ${theme === 'dark' ? "text-slate-100" : "text-slate-800"}`}>
                            {spark.mainTitlePart1} <br /><span className="text-emerald-500">{spark.mainTitlePart2}</span>
                        </h2>
                        <div className="w-20 h-2 bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full mb-8"></div>
                        <div className={`space-y-6 text-xl leading-relaxed font-light transition-colors duration-300 ${theme === 'dark' ? "text-slate-300" : "text-slate-600"}`}>
                            {spark.content}
                        </div>
                    </div>
                    {/* 3D Image Card */}
                    <div className="lg:w-1/2 w-full relative">
                        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-400 to-teal-400 rounded-[3rem] blur-3xl opacity-30"></div>
                        <div className={`relative p-4 rounded-[3rem] shadow-2xl border transition-colors duration-300 transform hover:scale-105 transition-transform duration-700 ${theme === 'dark' ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100"}`}>
                            <img
                                src={spark.image}
                                alt="Spark"
                                className="w-full h-[500px] rounded-[2.5rem] object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* A Legacy of Learning / Impact Section */}
            <div className={`py-24 border-y transition-colors duration-300 ${theme === 'dark' ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
                <div className="max-w-7xl mx-auto px-4 flex flex-col-reverse lg:flex-row items-center gap-16">
                    {/* 3D Image Card */}
                    <div className="lg:w-1/2 w-full relative group">
                        <div className="absolute inset-0 bg-gradient-to-tr from-blue-400 to-indigo-400 rounded-3xl blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                        <div className="relative bg-white p-4 rounded-3xl shadow-xl border border-slate-100 transform -rotate-2 group-hover:rotate-0 transition-transform duration-500">
                            <img
                                src={legacy.image}
                                alt="Legacy"
                                className="w-full h-[500px] rounded-2xl object-cover"
                            />
                        </div>
                    </div>

                    {/* Text Content */}
                    <div className="lg:w-1/2 w-full">
                        <div className="inline-flex items-center gap-2 mb-4 text-blue-500 font-bold uppercase tracking-widest text-sm">
                            {legacy.icon}
                            {legacy.topTitle}
                        </div>
                        <h2 className="text-5xl font-black text-slate-800 mb-6 leading-tight">{legacy.mainTitlePart1} <br /><span className="text-blue-500">{legacy.mainTitlePart2}</span></h2>
                        <div className="w-24 h-2 bg-gradient-to-r from-blue-500 to-indigo-400 rounded-full mb-8"></div>
                        <div className="space-y-6 text-xl text-slate-600 leading-relaxed font-light">
                            {legacy.content}
                        </div>
                        <div className="mt-10 p-8 bg-blue-50 shadow-inner rounded-3xl border border-blue-100 relative overflow-hidden">
                            {legacy.quoteIcon}
                            <p className="text-2xl font-bold text-slate-800 italic relative z-10">
                                "{legacy.quoteText}"
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Core Benefits Section */}
            <div className="bg-slate-900 py-28 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/images/about/story_team_3d_1772875597417.png')] bg-cover opacity-10 mix-blend-screen"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-900"></div>

                <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center gap-16">
                    <div className="md:w-1/2">
                        <p className="text-amber-400 font-bold tracking-widest uppercase mb-4 text-sm">{benefits.topTitle}</p>
                        <h2 className="text-5xl font-black mb-6">{benefits.mainTitle}</h2>
                        <div className="w-20 h-1 bg-amber-500 rounded-full mb-8"></div>
                        <p className="text-xl text-slate-300 font-light mb-10 leading-relaxed">
                            {benefits.description}
                        </p>
                        <div className="space-y-8">
                            {benefits.features.map((feature, i) => (
                                <div key={i} className="flex gap-6 items-start bg-slate-800/50 p-6 rounded-2xl border border-white/5 hover:bg-slate-800 transition-colors">
                                    <div className="mt-1 bg-gradient-to-br from-amber-400 to-orange-500 p-3 rounded-xl shadow-lg">
                                        <ChevronRight className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="text-2xl font-bold text-white mb-2">{feature.title}</h4>
                                        <p className="text-slate-400 text-lg leading-relaxed">{feature.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="md:w-1/2">
                        <img
                            src={benefits.image}
                            alt="Benefits"
                            className="w-full rounded-[3rem] drop-shadow-2xl border-8 border-slate-700/50 transform hover:-translate-y-4 transition-transform duration-700"
                        />
                    </div>
                </div>
            </div>

            {/* Timeline Section */}
            <div className={`py-32 transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950" : "bg-slate-50"}`}>
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-20">
                        <h2 className="text-5xl md:text-6xl font-black text-slate-800 mb-6">{timeline.mainTitle}</h2>
                        <div className="w-32 h-2 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full mb-8"></div>
                        <p className="text-xl text-slate-500 font-light max-w-3xl mx-auto leading-relaxed">
                            {timeline.description}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {timeline.milestones.map((milestone, index) => (
                            <div key={index} className="relative group perspective-[1000px] h-80">
                                <div className="relative w-full h-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                                    {/* Front */}
                                    <div className={`absolute inset-0 [backface-visibility:hidden] rounded-[2.5rem] p-10 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border flex flex-col items-center justify-center text-center transition-colors duration-300 ${theme === 'dark' ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100"}`}>
                                        <div className="w-20 h-20 bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl flex items-center justify-center mb-6 shadow-xl">
                                            {milestone.icon}
                                        </div>
                                        <h3 className="text-2xl font-black text-slate-400 mb-2 drop-shadow-sm">{milestone.year}</h3>
                                        <h4 className="text-2xl font-bold text-slate-800">{milestone.title}</h4>
                                    </div>
                                    {/* Back */}
                                    <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2.5rem] p-8 shadow-2xl flex flex-col items-center justify-center text-center border border-slate-700">
                                        <h4 className="text-2xl font-bold text-cyan-400 mb-4">{milestone.title}</h4>
                                        <p className="text-slate-300 text-lg leading-relaxed font-light">
                                            {milestone.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Good Habits Section */}
            <div className="bg-slate-900 py-28 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-600 rounded-full blur-[150px] opacity-10"></div>
                <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col lg:flex-row items-center gap-16">
                    <div className="lg:w-1/2">
                        <span className="text-rose-400 font-bold tracking-widest uppercase text-sm mb-4 block underline decoration-rose-500 underline-offset-8">{habits.topTitle}</span>
                        <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">{habits.mainTitlePart1} <br /><span className="text-rose-500">{habits.mainTitlePart2}</span></h2>
                        <p className="text-xl text-slate-300 font-light leading-relaxed mb-8">
                            {habits.description}
                        </p>

                        <div className="space-y-6">
                            {habits.stats.map((item, idx) => (
                                <div key={idx} className="flex items-center gap-6 p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                                    <div className="bg-slate-800 p-4 rounded-2xl shadow-xl">{item.icon}</div>
                                    <div>
                                        <p className="text-rose-400 font-bold text-sm tracking-widest">{item.year}</p>
                                        <h4 className="text-xl font-bold">{item.label}</h4>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {habits.cards.map((card, idx) => (
                            <div key={idx} className={`${card.bgColor} p-8 rounded-[3rem] shadow-2xl relative group overflow-hidden h-[300px] flex flex-col justify-end ${card.borderClass || ''}`}>
                                {card.icon}
                                <h4 className={`text-2xl font-black mb-2 ${card.titleColor}`}>{card.title}</h4>
                                <p className={`${card.descColor} font-light`}>{card.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Formats Section */}
            <div className={`py-28 relative overflow-hidden transition-colors duration-300 ${theme === 'dark' ? "bg-slate-900" : "bg-white"}`}>
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">{formats.mainTitlePart1} <span className="text-indigo-600">{formats.mainTitlePart2}</span></h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto font-light leading-relaxed">
                            {formats.description}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center text-slate-900">
                        {formats.steps.map((step, idx) => (
                            <div key={idx} className="relative group perspective-[1000px] h-96">
                                <div className="relative w-full h-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                                    {/* Front */}
                                    <div className="absolute inset-0 [backface-visibility:hidden] p-10 rounded-[3rem] bg-slate-50 border border-slate-100 flex flex-col items-center justify-center text-center shadow-lg">
                                        <div className={`w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center mx-auto mb-6 ${step.colorFront}`}>
                                            {step.icon}
                                        </div>
                                        <h3 className="text-2xl font-bold">{step.title}</h3>
                                    </div>
                                    {/* Back */}
                                    <div className={`absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] ${step.bgBack} rounded-[3rem] p-10 flex flex-col items-center justify-center text-center shadow-2xl`}>
                                        <div className={`w-16 h-16 ${step.iconBack} rounded-2xl flex items-center justify-center mx-auto mb-6 text-white`}>
                                            {step.icon}
                                        </div>
                                        <h4 className="text-2xl font-bold text-white mb-4">{step.title}</h4>
                                        <p className="text-white/90 font-light leading-relaxed text-lg">{step.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Elements Section */}
            <div className={`py-28 border-y transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950 border-slate-800" : "bg-slate-50 border-slate-200"}`}>
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <span className="text-purple-500 font-bold tracking-widest uppercase text-sm mb-4 block">{elements.topTitle}</span>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-6">{elements.mainTitle}</h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
                    </div>

                    <div className="flex flex-col md:flex-row gap-4 h-[600px] md:h-[400px]">
                        {elements.members.map((member, idx) => (
                            <div
                                key={idx}
                                className={`relative flex-1 rounded-[2rem] overflow-hidden group hover:flex-[3] transition-all duration-1000 ease-in-out cursor-pointer bg-slate-900 border border-slate-200`}
                            >
                                <div className="absolute inset-0">
                                    <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60 group-hover:opacity-100" />
                                </div>
                                <div className={`absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-700`}></div>
                                <div className={`absolute inset-0 bg-gradient-to-br ${member.color} opacity-20 group-hover:opacity-60 mix-blend-color transition-opacity duration-700`}></div>

                                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                    <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center mb-4 transition-colors duration-500 border border-white/20">
                                        {member.icon}
                                    </div>
                                    <h3 className="text-2xl font-black text-white whitespace-nowrap drop-shadow-lg">{member.name}</h3>
                                    <p className="text-white/80 font-medium mb-4 whitespace-nowrap drop-shadow-md">{member.role}</p>

                                    <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-700 ease-in-out opacity-0 group-hover:opacity-100">
                                        <div className="overflow-hidden">
                                            <p className="text-white font-light text-lg leading-relaxed pt-2 border-t border-white/20">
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

            {/* Workflow / Interactive Accordion Section */}
            <div className={`py-28 relative overflow-hidden transition-colors duration-300 ${theme === 'dark' ? "bg-slate-900" : "bg-white"}`}>
                <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-emerald-200 rounded-full blur-[120px] opacity-20 -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
                <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row gap-16 relative z-10">
                    <div className="lg:w-1/3">
                        <span className="text-emerald-500 font-bold tracking-widest uppercase text-sm mb-4 block">{workflow.topTitle}</span>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-6 leading-tight">{workflow.mainTitle}</h2>
                        <div className="w-20 h-1 bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full mb-8"></div>
                        <p className="text-lg text-slate-600 font-light leading-relaxed mb-6">
                            {workflow.description1}
                        </p>
                        <p className="text-lg text-slate-600 font-light leading-relaxed">
                            {workflow.description2 || null}
                        </p>
                    </div>

                    <div className="lg:w-2/3 flex flex-col gap-4">
                        {workflow.data.map((data, idx) => (
                            <div
                                key={idx}
                                onClick={() => setActiveFootprint(idx)}
                                className={`p-6 rounded-[2rem] border-2 cursor-pointer transition-all duration-500 overflow-hidden ${activeFootprint === idx
                                    ? 'bg-white border-emerald-400 shadow-[0_20px_50px_rgba(16,185,129,0.15)] shadow-emerald-500/20 md:scale-105 z-10'
                                    : 'bg-white/50 border-slate-200 hover:border-emerald-200 hover:bg-white z-0'
                                    }`}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className={`p-3 rounded-xl transition-colors duration-500 ${activeFootprint === idx ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                                            <Navigation className="w-6 h-6" />
                                        </div>
                                        <h3 className={`text-2xl font-bold transition-colors duration-500 ${activeFootprint === idx ? 'text-emerald-600' : 'text-slate-700'}`}>
                                            {data.state}
                                        </h3>
                                    </div>
                                    <div className={`transition-transform duration-500 ${activeFootprint === idx ? 'rotate-180' : 'rotate-0'}`}>
                                        <ChevronRight className={`w-6 h-6 ${activeFootprint === idx ? 'text-emerald-500' : 'text-slate-400'}`} />
                                    </div>
                                </div>

                                <div className={`grid transition-all duration-500 ease-in-out ${activeFootprint === idx ? 'grid-rows-[1fr] opacity-100 mt-6' : 'grid-rows-[0fr] opacity-0 mt-0'}`}>
                                    <div className="overflow-hidden">
                                        <div className="pt-6 border-t border-slate-100 grid grid-cols-2 gap-6 mb-6">
                                            <div>
                                                <p className="text-slate-400 font-medium uppercase text-xs mb-1">{workflow.label1 || 'Stage'}</p>
                                                <p className="text-3xl font-black text-slate-800">{data.schools}</p>
                                            </div>
                                            <div>
                                                <p className="text-slate-400 font-medium uppercase text-xs mb-1">{workflow.label2 || 'Action'}</p>
                                                <p className="text-3xl font-black text-slate-800">{data.students}</p>
                                            </div>
                                        </div>
                                        <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                                            <p className="text-emerald-800 font-light italic text-lg text-center">"{data.focus}"</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-indigo-950 py-32 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-cyan-500 rounded-full blur-[150px] opacity-10"></div>
                <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row-reverse items-center gap-20 relative z-10">
                    <div className="md:w-1/2">
                        <h2 className="text-5xl md:text-6xl font-black mb-8 leading-tight">{cta.mainTitlePart1} <span className="text-cyan-400">{cta.mainTitlePart2}</span></h2>
                        <div className="w-24 h-1 bg-cyan-400 mb-8"></div>
                        <p className="text-xl text-indigo-200 font-light mb-10 leading-relaxed">
                            {cta.description}
                        </p>
                        <button onClick={cta.onButtonClick} className="bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-900 font-extrabold py-5 px-12 rounded-full shadow-2xl transform hover:-translate-y-2 hover:shadow-cyan-500/30 transition-all duration-300 text-xl tracking-wide flex items-center gap-2 w-fit cursor-pointer">
                            {cta.buttonIcon && cta.buttonIcon}
                            {cta.buttonText}
                        </button>
                    </div>
                    <div className="md:w-1/2 relative">
                        <img
                            src={cta.image}
                            alt="CTA"
                            className="relative w-full max-w-lg rounded-2xl mx-auto drop-shadow-[0_0_80px_rgba(6,182,212,0.3)] transform hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                </div>
            </div>

        </div>
    );
};

export default LearningLayout;
