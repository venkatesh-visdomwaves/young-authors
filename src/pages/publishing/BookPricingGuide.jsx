import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { IndianRupee, PieChart, BookOpen, Calculator, Info, CheckCircle2, TrendingUp, Sparkles, Target } from 'lucide-react';
import { useTheme } from "../../utils/ThemeContext";
import { Link } from 'react-router-dom';

const BookPricingGuide = () => {
    const { theme } = useTheme();
    const [calcPrice, setCalcPrice] = useState(200);

    const platformFeePercentage = 20;
    const platformFee = Math.round(calcPrice * (platformFeePercentage / 100));
    const authorEarnings = calcPrice - platformFee;

    const fadeIn = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <div className={`min-h-screen pt-24 pb-20 font-sans transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-800"}`}>
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white py-20 px-4">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto text-center relative z-10"
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-white/20 text-white text-sm font-semibold tracking-wider mb-6 flex items-center justify-center gap-2 mx-auto w-max">
                        <Sparkles size={16} /> EDUCATIONAL GUIDE
                    </span>
                    <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
                        The Ultimate Guide to <br className="hidden md:block" />
                        <span className="text-yellow-300">Pricing Your Book</span>
                    </h1>
                    <p className="text-lg md:text-xl text-indigo-100 font-light max-w-2xl mx-auto mb-8">
                        Learn how to choose the right price for your masterpiece, understand how you earn money, and find the sweet spot for student authors.
                    </p>
                </motion.div>
                
                {/* Decorative floating shapes */}
                <motion.div animate={{ y: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="absolute top-10 left-10 text-white/20">
                    <Target size={64} />
                </motion.div>
                <motion.div animate={{ y: [0, 20, 0] }} transition={{ repeat: Infinity, duration: 5 }} className="absolute bottom-10 right-10 text-white/20">
                    <TrendingUp size={80} />
                </motion.div>
            </section>

            {/* Main Content */}
            <div className="max-w-6xl mx-auto px-4 -mt-10 relative z-20">
                
                {/* Why Pricing Matters */}
                <motion.section 
                    variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
                    className={`rounded-3xl shadow-xl p-8 md:p-12 mb-12 flex flex-col md:flex-row items-center gap-10 border transition-all duration-300 ${theme === 'dark' ? "bg-slate-900 border-white/5" : "bg-white border-slate-100"}`}
                >
                    <div className="md:w-1/2">
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300 ${theme === 'dark' ? "bg-blue-500/10 text-blue-400" : "bg-blue-100 text-blue-600"}`}>
                            <BookOpen size={32} />
                        </div>
                        <h2 className={`text-3xl font-bold mb-4 transition-colors duration-300 ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>Why Book Pricing Matters</h2>
                        <p className={`leading-relaxed mb-4 text-lg transition-colors duration-300 ${theme === 'dark' ? "text-slate-400" : "text-slate-600"}`}>
                            Pricing isn't just a number—it determines how many readers will discover and buy your book. Finding the right balance is key to your success as a young author.
                        </p>
                        <ul className="space-y-3 mt-6">
                            <li className="flex items-start gap-3">
                                <div className="mt-1 text-red-500"><TrendingUp size={20} className="rotate-180" /></div>
                                <div className={`transition-colors duration-300 ${theme === 'dark' ? "text-slate-400" : "text-slate-600"}`}><strong className={`transition-colors duration-300 ${theme === 'dark' ? "text-slate-200" : "text-slate-700"}`}>If the price is too high:</strong> Readers might hesitate to buy it.</div>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="mt-1 text-yellow-500"><TrendingUp size={20} className="rotate-90" /></div>
                                <div className={`transition-colors duration-300 ${theme === 'dark' ? "text-slate-400" : "text-slate-600"}`}><strong className={`transition-colors duration-300 ${theme === 'dark' ? "text-slate-200" : "text-slate-700"}`}>If the price is too low:</strong> You earn less for your hard work.</div>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="mt-1 text-green-500"><CheckCircle2 size={20} /></div>
                                <div className={`transition-colors duration-300 ${theme === 'dark' ? "text-slate-400" : "text-slate-600"}`}><strong className={`transition-colors duration-300 ${theme === 'dark' ? "text-slate-200" : "text-slate-700"}`}>The perfect price:</strong> Happy readers and great earnings for you!</div>
                            </li>
                        </ul>
                    </div>
                    <div className="md:w-1/2 w-full flex justify-center">
                        <div className={`w-full max-w-sm aspect-square rounded-full flex items-center justify-center shadow-inner border-[8px] transition-all duration-300 ${theme === 'dark' ? "bg-slate-800 border-slate-700 ring-slate-900" : "bg-gradient-to-tr from-indigo-100 to-purple-50 border-white ring-indigo-50"} ring-4 relative`}>
                             <div className="absolute inset-0 flex items-center justify-center flex-col gap-4 text-indigo-400">
                                 <IndianRupee size={80} className={`drop-shadow-md transition-colors duration-300 ${theme === 'dark' ? "text-indigo-500" : "text-indigo-400"}`} />
                                 <span className={`font-bold text-lg px-4 py-1 rounded-full backdrop-blur transition-all duration-300 ${theme === 'dark' ? "text-indigo-400 bg-slate-900/60" : "text-indigo-500 bg-white/60"}`}>Balance is key</span>
                             </div>
                        </div>
                    </div>
                </motion.section>

                <div className="grid md:grid-cols-2 gap-12 mb-12">
                    {/* How Authors Earn */}
                    <motion.section 
                        variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}
                        className={`rounded-3xl shadow-xl p-8 border transition-all duration-300 ${theme === 'dark' ? "bg-slate-900 border-white/5" : "bg-white border-slate-100"}`}
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 ${theme === 'dark' ? "bg-emerald-500/10 text-emerald-400" : "bg-green-100 text-green-600"}`}>
                                <PieChart size={24} />
                            </div>
                            <h2 className={`text-2xl font-bold transition-colors duration-300 ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>How Authors Earn</h2>
                        </div>
                        <p className={`mb-8 border-b transition-all duration-300 ${theme === 'dark' ? "text-slate-400 border-slate-800 pb-6" : "text-slate-600 border-slate-100 pb-6"}`}>
                            When someone buys your book, the revenue is shared. You keep the majority, while a small portion helps keep the platform running.
                        </p>
                        
                        <div className="flex flex-col gap-4">
                            <div className={`flex justify-between items-center p-4 rounded-xl border transition-all duration-300 ${theme === 'dark' ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-100"}`}>
                                <span className={`font-semibold transition-colors duration-300 ${theme === 'dark' ? "text-slate-300" : "text-slate-700"}`}>Example Book Price</span>
                                <span className={`text-xl font-bold transition-colors duration-300 ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>₹200</span>
                            </div>
                            <div className={`flex justify-between items-center p-4 rounded-xl border transition-all duration-300 ${theme === 'dark' ? "bg-red-500/10 text-red-400 border-red-500/20" : "bg-red-50/50 text-red-700 border-red-100"}`}>
                                <span className="flex items-center gap-2"><Info size={16}/> Platform Commission (20%)</span>
                                <span className="font-semibold">- ₹40</span>
                            </div>
                            <div className={`flex justify-between items-center p-5 rounded-xl border shadow-sm relative overflow-hidden group transition-all duration-300 ${theme === 'dark' ? "bg-emerald-500/5 text-emerald-400 border-emerald-500/20" : "bg-green-50 text-green-700 border-green-200"}`}>
                                <div className={`absolute top-0 right-0 w-16 h-16 opacity-20 rounded-bl-full transform transition-transform group-hover:scale-150 transition-colors duration-300 ${theme === 'dark' ? "bg-emerald-500" : "bg-green-400"}`}></div>
                                <span className="font-bold text-lg z-10">Your Earnings</span>
                                <span className={`text-2xl font-black z-10 drop-shadow-sm transition-colors duration-300 ${theme === 'dark' ? "text-emerald-400" : "text-green-600"}`}>₹160</span>
                            </div>
                        </div>
                    </motion.section>

                    {/* Revenue Calculator */}
                    <motion.section 
                        variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}
                        className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl shadow-xl p-8 border border-indigo-100 relative overflow-hidden"
                    >
                        <div className="absolute -right-10 -top-10 w-40 h-40 bg-purple-200 rounded-full blur-3xl opacity-50"></div>
                        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-indigo-200 rounded-full blur-3xl opacity-50"></div>
                        
                        <div className="relative z-10">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-indigo-200">
                                    <Calculator size={24} />
                                </div>
                                <h2 className="text-2xl font-bold text-indigo-900">Revenue Calculator</h2>
                            </div>
                            <p className="text-indigo-700/80 mb-6 font-medium">
                                Try entering different prices to see how much you would earn per sale!
                            </p>

                            <div className="mb-8 relative group">
                                <label className="block text-xs font-bold text-indigo-900 mb-2 mt-4 uppercase tracking-wider">Enter Book Price (₹)</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <IndianRupee size={22} className="text-indigo-400 group-focus-within:text-indigo-600 transition-colors" />
                                    </div>
                                    <input 
                                        type="number" 
                                        value={calcPrice}
                                        onChange={(e) => setCalcPrice(Math.max(0, parseInt(e.target.value) || 0))}
                                        className="block w-full pl-12 pr-4 py-4 text-2xl font-black text-indigo-900 bg-white border-2 border-indigo-200 rounded-2xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all outline-none shadow-sm"
                                        placeholder="200"
                                    />
                                    <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-indigo-300 font-medium">
                                        Amount
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4 relative">
                                <div className="absolute left-[20px] top-6 bottom-6 w-0.5 bg-indigo-200 z-0 hidden lg:block"></div>
                                <div className="flex items-center justify-between gap-4 relative z-10 bg-white/80 backdrop-blur p-4 rounded-xl shadow-sm border border-indigo-50">
                                    <div className="text-slate-600 font-medium text-sm lg:text-base">Platform Fee (20%)</div>
                                    <div className="font-semibold text-slate-700">₹{platformFee}</div>
                                </div>
                                <div className="flex items-center justify-between gap-4 relative z-10 bg-indigo-600 text-white p-5 rounded-2xl shadow-lg shadow-indigo-600/30 overflow-hidden group">
                                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay"></div>
                                    <div className="font-bold text-lg z-10 flex items-center gap-2"><Sparkles size={18} className="text-yellow-300"/> Author Earnings</div>
                                    <motion.div 
                                        key={authorEarnings}
                                        initial={{ scale: 1.2, color: '#fef08a' }}
                                        animate={{ scale: 1, color: '#ffffff' }}
                                        className="font-black text-3xl z-10"
                                    >
                                        ₹{authorEarnings}
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </motion.section>
                </div>

                {/* Suggested Pricing & Examples */}
                <motion.section 
                    variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}
                    className="mb-16"
                >
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">Suggested Pricing Guidelines</h2>
                        <p className="text-slate-500 mt-2 font-medium">Find the right tier based on your book's length and format.</p>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
                        {/* Tier 1 */}
                        <motion.div whileHover={{ y: -5 }} className={`p-8 rounded-[2rem] shadow-lg border text-center relative overflow-hidden group flex flex-col items-center transition-all duration-300 ${theme === 'dark' ? "bg-slate-900 border-white/5 shadow-slate-950/50" : "bg-white border-slate-100 shadow-blue-900/5"}`}>
                           <div className="absolute top-0 left-0 w-full h-1 bg-blue-400 transition-all group-hover:h-2"></div>
                           <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 mt-2 transition-colors duration-300 ${theme === 'dark' ? "bg-blue-500/10 text-blue-400" : "bg-blue-50 text-blue-500"}`}>
                               <BookOpen size={28} />
                           </div>
                           <h3 className={`text-xl font-bold mb-2 transition-colors duration-300 ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>Short Stories</h3>
                           <p className={`text-sm mb-6 h-10 px-2 transition-colors duration-300 ${theme === 'dark' ? "text-slate-400" : "text-slate-500"}`}>Perfect for quick reads and picture books.</p>
                           <div className={`text-3xl font-black mb-6 py-3 px-6 rounded-2xl border w-full transition-all duration-300 ${theme === 'dark' ? "text-blue-400 bg-blue-500/5 border-blue-900/50" : "text-blue-600 bg-blue-50/50 border-blue-100"}`}>₹49 – ₹99</div>
                           <ul className={`text-sm space-y-3 text-left w-full px-4 transition-colors duration-300 ${theme === 'dark' ? "text-slate-400" : "text-slate-600"}`}>
                               <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-blue-500"/> ~20-50 pages</li>
                               <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-blue-500"/> Poems & small tales</li>
                           </ul>
                        </motion.div>

                        {/* Tier 2 */}
                        <motion.div whileHover={{ y: -5 }} className={`p-8 rounded-[2rem] shadow-xl border-2 text-center relative overflow-hidden group flex flex-col items-center transform md:-translate-y-4 transition-all duration-300 ${theme === 'dark' ? "bg-slate-900 border-indigo-500 shadow-indigo-500/10" : "bg-white border-indigo-500 shadow-indigo-900/10"}`}>
                           <div className="absolute top-0 right-0 bg-indigo-500 text-white text-[10px] font-black tracking-widest px-4 py-1.5 rounded-bl-xl shadow-sm z-10">POPULAR</div>
                           <div className={`absolute top-0 left-0 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity ${theme === 'dark' ? "bg-gradient-to-b from-indigo-500/10" : "bg-gradient-to-b from-indigo-50/50"} to-transparent`}></div>
                           <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 mt-2 relative z-10 transition-colors duration-300 ${theme === 'dark' ? "bg-indigo-500/10 text-indigo-400" : "bg-indigo-100 text-indigo-600"}`}>
                               <BookOpen size={28} />
                           </div>
                           <h3 className={`text-xl font-bold mb-2 relative z-10 transition-colors duration-300 ${theme === 'dark' ? "text-indigo-200" : "text-indigo-900"}`}>Story Collections</h3>
                           <p className={`text-sm mb-6 h-10 px-2 relative z-10 transition-colors duration-300 ${theme === 'dark' ? "text-slate-400" : "text-slate-500"}`}>Great for anthologies and chapter books.</p>
                           <div className={`text-4xl font-black mb-6 py-4 px-6 rounded-2xl shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)] border w-full relative z-10 transition-all duration-300 ${theme === 'dark' ? "text-indigo-400 bg-indigo-500/10 border-indigo-900/50" : "text-indigo-600 bg-indigo-50 border-indigo-100"}`}>₹99 – ₹199</div>
                           <ul className={`text-sm space-y-3 text-left w-full px-4 relative z-10 transition-colors duration-300 ${theme === 'dark' ? "text-slate-400" : "text-slate-600"}`}>
                               <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-indigo-500"/> ~50-150 pages</li>
                               <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-indigo-500"/> Standard novellas</li>
                           </ul>
                        </motion.div>

                        {/* Tier 3 */}
                        <motion.div whileHover={{ y: -5 }} className={`p-8 rounded-[2rem] shadow-lg border text-center relative overflow-hidden group flex flex-col items-center transition-all duration-300 ${theme === 'dark' ? "bg-slate-900 border-white/5 shadow-slate-950/50" : "bg-white border-slate-100 shadow-purple-900/5"}`}>
                           <div className="absolute top-0 left-0 w-full h-1 bg-purple-400 transition-all group-hover:h-2"></div>
                           <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 mt-2 transition-colors duration-300 ${theme === 'dark' ? "bg-purple-500/10 text-purple-400" : "bg-purple-50 text-purple-500"}`}>
                               <BookOpen size={28} />
                           </div>
                           <h3 className={`text-xl font-bold mb-2 transition-colors duration-300 ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>Large Books</h3>
                           <p className={`text-sm mb-6 h-10 px-2 transition-colors duration-300 ${theme === 'dark' ? "text-slate-400" : "text-slate-500"}`}>For complete novels and comprehensive guides.</p>
                           <div className={`text-3xl font-black mb-6 py-3 px-6 rounded-2xl border w-full transition-all duration-300 ${theme === 'dark' ? "text-purple-400 bg-purple-500/10 border-purple-900/50" : "text-purple-600 bg-purple-50/50 border-purple-100"}`}>₹199 – ₹299</div>
                           <ul className={`text-sm space-y-3 text-left w-full px-4 transition-colors duration-300 ${theme === 'dark' ? "text-slate-400" : "text-slate-600"}`}>
                               <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-purple-500"/> 150+ pages</li>
                               <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-purple-500"/> Full-length fiction</li>
                           </ul>
                        </motion.div>
                    </div>
                </motion.section>

                {/* Pricing Table */}
                <motion.section 
                    variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}
                    className={`rounded-3xl shadow-xl overflow-hidden border mb-12 max-w-4xl mx-auto transition-all duration-300 ${theme === 'dark' ? "bg-slate-900 border-white/5 shadow-slate-950/50" : "bg-white border-slate-100 shadow-slate-200"}`}
                >
                    <div className={`p-6 md:p-8 border-b flex items-center gap-4 transition-colors duration-300 ${theme === 'dark' ? "bg-slate-800/50 border-slate-800" : "bg-slate-50/50 border-slate-100"}`}>
                        <div className={`p-2 rounded-lg transition-colors duration-300 ${theme === 'dark' ? "bg-slate-700 text-slate-400" : "bg-slate-200 text-slate-600"}`}><Info size={20}/></div>
                        <div>
                            <h2 className={`text-2xl font-bold transition-colors duration-300 ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>Quick Examples</h2>
                            <p className="text-slate-500 text-sm font-medium">Standard pricing tiers reference</p>
                        </div>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className={`text-xs md:text-sm uppercase tracking-wider transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950/40 text-slate-500" : "bg-slate-100/50 text-slate-500"}`}>
                                    <th className="p-4 pl-6 md:pl-8 font-bold">Book Price</th>
                                    <th className="p-4 font-bold text-slate-500">Platform Fee (20%)</th>
                                    <th className="p-4 pr-6 md:pr-8 font-bold text-green-600 text-right">Author Earns</th>
                                </tr>
                            </thead>
                            <tbody className={`divide-y text-base md:text-lg transition-colors duration-300 ${theme === 'dark' ? "divide-slate-800" : "divide-slate-100"}`}>
                                {[
                                    { p: 100, f: 20, e: 80 },
                                    { p: 200, f: 40, e: 160 },
                                    { p: 300, f: 60, e: 240 },
                                    { p: 500, f: 100, e: 400 }
                                ].map((item, idx) => (
                                    <tr key={idx} className={`transition-colors group cursor-default ${theme === 'dark' ? "hover:bg-indigo-500/5" : "hover:bg-indigo-50/30"}`}>
                                        <td className={`p-4 pl-6 md:pl-8 font-bold transition-colors duration-300 ${theme === 'dark' ? "text-slate-200" : "text-slate-800"}`}>₹{item.p}</td>
                                        <td className={`p-4 transition-colors duration-300 ${theme === 'dark' ? "text-slate-500 group-hover:text-slate-400" : "text-slate-500 group-hover:text-slate-700"}`}>₹{item.f}</td>
                                        <td className="p-4 pr-6 md:pr-8 font-black text-green-600 text-right">₹{item.e}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.section>

                <div className="text-center mt-16 pb-16">
                    <p className={`mb-6 shadow-sm border inline-block px-6 py-2 rounded-full font-medium text-sm transition-all duration-300 ${theme === 'dark' ? "bg-slate-900 border-white/5 text-slate-400" : "bg-white border-slate-100 text-slate-500"}`}>
                        Ready to share your story with the world?
                    </p>
                    <br/>
                    <Link to="/publishing/publish-your-book" className="inline-flex items-center gap-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-4 px-10 rounded-full shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all hover:-translate-y-1 hover:scale-105 active:scale-95 group">
                        <BookOpen size={20} className="group-hover:rotate-12 transition-transform" />
                        <span>Go to Publish Your Book</span>
                        <Target size={20} className="opacity-50 group-hover:opacity-100 transition-opacity" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default BookPricingGuide;