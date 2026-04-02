import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from "../../utils/ThemeContext";
import { 
    Upload, Book, FileText, Image as ImageIcon, IndianRupee, 
    ShieldCheck, Tag, Send, CheckCircle2, PenTool, 
    ChevronRight, Sparkles, BookOpen, Calculator, Info
} from 'lucide-react';

const PublishYourBook = () => {
    const { theme } = useTheme();
    // State
    const [publishType, setPublishType] = useState('platform'); // 'platform' | 'external'
    const [status, setStatus] = useState('Draft'); // 'Draft' | 'Pending Review'

    const [bookFile, setBookFile] = useState(null);
    const [coverImage, setCoverImage] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [formData, setFormData] = useState({
        projectId: '',
        title: '',
        subtitle: '',
        author: '',
        category: '',
        genre: '',
        language: '',
        ageGroup: '',
        description: '',
        keywords: '',
        pricingType: 'paid',
        price: 200,
        copyrightAgreed: false,
        termsAgreed: false
    });

    // Handle Input Change
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    // Platform calculation
    const platformFeePercentage = 20;
    const platformFee = Math.round(formData.price * (platformFeePercentage / 100));
    const authorEarnings = formData.price - platformFee;

    const handleFileChange = (e, type) => {
        const file = e.target.files[0];
        if (file) {
            if (type === 'book') setBookFile(file);
            if (type === 'cover') {
                setCoverImage(file);
                const url = URL.createObjectURL(file);
                setPreviewUrl(url);
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            // --- 🔒 BACKEND INTEGRATION STARTS HERE ---
            // Creating a modern FormData object securely containing all text fields & files
            const uploadData = new FormData();
            
            Object.keys(formData).forEach(key => {
                uploadData.append(key, formData[key]);
            });
            uploadData.append('publishSource', publishType); 

            if (publishType === 'external' && bookFile) {
                uploadData.append('bookFile', bookFile);
            }
            if (coverImage) {
                uploadData.append('coverImage', coverImage);
            }

            /*
            // 🚀 UNCOMMENT THIS BLOCK WHEN YOUR NODE + MONGODB BACKEND IS READY
            // Replace '/api/books/publish' with your actual backend route

            const response = await fetch('/api/books/publish', {
                method: 'POST',
                // Authorization headers can be passed here (e.g. JWT)
                // headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` },
                body: uploadData, // Note: fetch automatically handles Content-Type for FormData
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to submit the book.');
            }

            const responseData = await response.json();
            console.log('Book successfully sent to backend:', responseData);
            */

            // Simulating a backend processing delay for frontend testing
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            setStatus('Pending Review');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } catch (err) {
            console.error("Publishing error:", err);
            setError(err.message || 'Something went wrong connecting to the server.');
        } finally {
            setLoading(false);
        }
    };

    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    // Mock platform projects
    const platformProjects = [
        { id: '1', name: 'The Magic Forest' },
        { id: '2', name: 'Space Adventure' },
        { id: '3', name: 'Mystery Island' }
    ];

    if (status === 'Pending Review') {
        return (
            <div className={`min-h-screen pt-32 pb-20 px-4 flex items-center justify-center font-sans transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-800"}`}>
                <motion.div initial="hidden" animate="visible" variants={fadeIn} className={`p-10 rounded-3xl shadow-xl max-w-lg w-full text-center border transition-all duration-300 ${theme === 'dark' ? "bg-slate-900 border-slate-800 shadow-slate-950/50" : "bg-white border-slate-100 shadow-slate-200"}`}>
                    <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 transition-colors duration-300 ${theme === 'dark' ? "bg-emerald-500/10 text-emerald-400" : "bg-green-100 text-green-500"}`}>
                        <CheckCircle2 size={48} />
                    </div>
                    <h1 className={`text-3xl font-black mb-4 transition-colors duration-300 ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>Book Submitted!</h1>
                    <p className={`mb-8 text-lg transition-colors duration-300 ${theme === 'dark' ? "text-slate-400" : "text-slate-600"}`}>
                        Your book <strong className={`transition-colors duration-300 ${theme === 'dark' ? "text-indigo-400" : "text-indigo-600"}`}>{formData.title || 'Untitled'}</strong> has been successfully submitted and is now <strong className={`px-2 rounded-md transition-colors duration-300 ${theme === 'dark' ? "bg-amber-500/20 text-amber-400" : "bg-yellow-100 text-yellow-700"}`}>Pending Review</strong>. 
                        Our team will review it shortly before it appears in the marketplace.
                    </p>
                    <button 
                        onClick={() => setStatus('Draft')}
                        className={`font-bold py-3 px-8 rounded-full transition-all duration-300 ${theme === 'dark' ? "bg-slate-800 hover:bg-slate-700 text-slate-200" : "bg-slate-100 hover:bg-slate-200 text-slate-700"}`}
                    >
                        Publish Another Book
                    </button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className={`min-h-screen pt-24 pb-20 font-sans transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-800"}`}>
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20 px-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                
                <motion.div initial="hidden" animate="visible" variants={fadeIn} className="max-w-4xl mx-auto text-center relative z-10">
                    <h1 className="text-5xl md:text-6xl font-black mb-6 drop-shadow-sm">
                        Publish Your Book <br/> <span className="text-yellow-300">Share Your Story</span>
                    </h1>
                    <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                        You wrote a story. Now it's time to publish it. Upload your book or publish one you created on our platform to reach readers worldwide.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button 
                            onClick={() => { setPublishType('platform'); document.getElementById('publish-form').scrollIntoView({behavior: 'smooth'}) }} 
                            className={`flex items-center gap-2 font-bold py-4 px-8 rounded-full shadow-lg transition-all hover:scale-105 active:scale-95 ${publishType === 'platform' ? 'bg-white text-indigo-600 ring-4 ring-white/30' : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-md'}`}
                        >
                            <PenTool size={20} /> Publish Platform Book
                        </button>
                        <button 
                            onClick={() => { setPublishType('external'); document.getElementById('publish-form').scrollIntoView({behavior: 'smooth'}) }} 
                            className={`flex items-center gap-2 font-bold py-4 px-8 rounded-full shadow-lg transition-all hover:scale-105 active:scale-95 ${publishType === 'external' ? 'bg-white text-indigo-600 ring-4 ring-white/30' : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-md'}`}
                        >
                            <Upload size={20} /> Upload External Book
                        </button>
                    </div>
                </motion.div>
            </section>

            {/* Form Container */}
            <div id="publish-form" className="max-w-4xl mx-auto px-4 -mt-10 relative z-20">
                <form onSubmit={handleSubmit} className="space-y-8">
                    
                    {/* Choose Publish Type Indicator */}
                    <motion.div variants={fadeIn} initial="hidden" animate="visible" className={`p-8 rounded-[2rem] shadow-xl border transition-all duration-300 ${theme === 'dark' ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100"}`}>
                        <h2 className={`text-2xl font-bold flex items-center gap-3 mb-6 pb-4 border-b transition-colors duration-300 ${theme === 'dark' ? "border-slate-800 text-white" : "border-slate-100 text-slate-800"}`}>
                            <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-black transition-colors duration-300 ${theme === 'dark' ? "bg-indigo-500 text-white" : "bg-indigo-100 text-indigo-600"}`}>1</span>
                            Book Source
                        </h2>
                        
                        {publishType === 'platform' ? (
                            <div className="space-y-4">
                                <label className={`block text-sm font-bold transition-colors duration-300 ${theme === 'dark' ? "text-slate-300" : "text-slate-700"}`}>Select Document from My Projects</label>
                                <select 
                                    name="projectId" 
                                    value={formData.projectId} 
                                    onChange={handleChange}
                                    className={`w-full rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all duration-300 ${theme === 'dark' ? "bg-slate-800 border-slate-700 text-slate-200" : "bg-slate-50 border-slate-200 text-slate-700"}`}
                                    required
                                >
                                    <option value="" disabled>-- Select a project --</option>
                                    {platformProjects.map(proj => (
                                        <option key={proj.id} value={proj.id}>{proj.name}</option>
                                    ))}
                                </select>
                                <p className={`text-xs flex items-center gap-2 mt-2 transition-colors duration-300 ${theme === 'dark' ? "text-slate-500" : "text-slate-500"}`}><Info size={14}/> We will automatically compile your chapters into a book.</p>
                            </div>
                        ) : (
                            <div className={`p-4 rounded-xl flex gap-3 text-sm transition-colors duration-300 ${theme === 'dark' ? "bg-blue-900/10 text-blue-400 border border-blue-900/20" : "bg-blue-50 text-blue-700"}`}>
                                <Info className="shrink-0" />
                                <p>You have chosen to upload an external book (PDF, EPUB). You will be prompted to upload files in step 3.</p>
                            </div>
                        )}
                    </motion.div>

                    {/* Book Details */}
                    <motion.div variants={fadeIn} initial="hidden" animate="visible" className={`p-8 rounded-[2rem] shadow-xl border transition-all duration-300 ${theme === 'dark' ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100"}`}>
                        <h2 className={`text-2xl font-bold flex items-center gap-3 mb-6 pb-4 border-b transition-colors duration-300 ${theme === 'dark' ? "border-slate-800 text-white" : "border-slate-100 text-slate-800"}`}>
                            <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-black transition-colors duration-300 ${theme === 'dark' ? "bg-indigo-500 text-white" : "bg-indigo-100 text-indigo-600"}`}>2</span>
                            Book Details
                        </h2>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className={`text-sm font-bold transition-colors duration-300 ${theme === 'dark' ? "text-slate-300" : "text-slate-700"}`}>Book Title *</label>
                                <input type="text" name="title" value={formData.title} onChange={handleChange} required placeholder="E.g., The Magic Forest" className={`w-full rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all duration-300 ${theme === 'dark' ? "bg-slate-800 border-slate-700 text-slate-200 placeholder-slate-500" : "bg-slate-50 border-slate-200 text-slate-700"}`} />
                            </div>
                            <div className="space-y-2">
                                <label className={`text-sm font-bold transition-colors duration-300 ${theme === 'dark' ? "text-slate-300" : "text-slate-700"}`}>Subtitle (Optional)</label>
                                <input type="text" name="subtitle" value={formData.subtitle} onChange={handleChange} placeholder="A tale of mystery" className={`w-full rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all duration-300 ${theme === 'dark' ? "bg-slate-800 border-slate-700 text-slate-200 placeholder-slate-500" : "bg-slate-50 border-slate-200 text-slate-700"}`} />
                            </div>
                            <div className="space-y-2">
                                <label className={`text-sm font-bold transition-colors duration-300 ${theme === 'dark' ? "text-slate-300" : "text-slate-700"}`}>Author Name *</label>
                                <input type="text" name="author" value={formData.author} onChange={handleChange} required placeholder="Your pen name" className={`w-full rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all duration-300 ${theme === 'dark' ? "bg-slate-800 border-slate-700 text-slate-200 placeholder-slate-500" : "bg-slate-50 border-slate-200 text-slate-700"}`} />
                            </div>
                            <div className="space-y-2">
                                <label className={`text-sm font-bold transition-colors duration-300 ${theme === 'dark' ? "text-slate-300" : "text-slate-700"}`}>Category *</label>
                                <select name="category" value={formData.category} onChange={handleChange} required className={`w-full rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all duration-300 ${theme === 'dark' ? "bg-slate-800 border-slate-700 text-slate-200" : "bg-slate-50 border-slate-200 text-slate-700"}`}>
                                    <option value="" disabled>Select category</option>
                                    <option value="Fiction">Fiction</option>
                                    <option value="Non-Fiction">Non-Fiction</option>
                                    <option value="Poetry">Poetry</option>
                                    <option value="Education">Education</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className={`text-sm font-bold transition-colors duration-300 ${theme === 'dark' ? "text-slate-300" : "text-slate-700"}`}>Genre *</label>
                                <input type="text" name="genre" value={formData.genre} onChange={handleChange} required placeholder="E.g., Fantasy, Sci-Fi" className={`w-full rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all duration-300 ${theme === 'dark' ? "bg-slate-800 border-slate-700 text-slate-200 placeholder-slate-500" : "bg-slate-50 border-slate-200 text-slate-700"}`} />
                            </div>
                            <div className="space-y-2">
                                <label className={`text-sm font-bold transition-colors duration-300 ${theme === 'dark' ? "text-slate-300" : "text-slate-700"}`}>Language *</label>
                                <select name="language" value={formData.language} onChange={handleChange} required className={`w-full rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all duration-300 ${theme === 'dark' ? "bg-slate-800 border-slate-700 text-slate-200" : "bg-slate-50 border-slate-200 text-slate-700"}`}>
                                    <option value="" disabled>Select language</option>
                                    <option value="English">English</option>
                                    <option value="Hindi">Hindi</option>
                                    <option value="Spanish">Spanish</option>
                                    <option value="French">French</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className={`text-sm font-bold transition-colors duration-300 ${theme === 'dark' ? "text-slate-300" : "text-slate-700"}`}>Target Age Group *</label>
                                <select name="ageGroup" value={formData.ageGroup} onChange={handleChange} required className={`w-full rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all duration-300 ${theme === 'dark' ? "bg-slate-800 border-slate-700 text-slate-200" : "bg-slate-50 border-slate-200 text-slate-700"}`}>
                                    <option value="" disabled>Select age group</option>
                                    <option value="3-5">3 - 5 Years (Toddlers)</option>
                                    <option value="6-8">6 - 8 Years (Early Readers)</option>
                                    <option value="8-12">8 - 12 Years (Middle Grade)</option>
                                    <option value="13-18">13 - 18 Years (Young Adult)</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className={`text-sm font-bold transition-colors duration-300 ${theme === 'dark' ? "text-slate-300" : "text-slate-700"}`}>Keywords (Comma separated)</label>
                                <input type="text" name="keywords" value={formData.keywords} onChange={handleChange} placeholder="magic, forest, adventure" className={`w-full rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all duration-300 ${theme === 'dark' ? "bg-slate-800 border-slate-700 text-slate-200 placeholder-slate-500" : "bg-slate-50 border-slate-200 text-slate-700"}`} />
                            </div>
                        </div>

                        <div className="mt-6 space-y-2">
                            <label className={`text-sm font-bold transition-colors duration-300 ${theme === 'dark' ? "text-slate-300" : "text-slate-700"}`}>Book Description *</label>
                            <textarea name="description" value={formData.description} onChange={handleChange} required placeholder="Write a catchy summary of what your book is about..." rows="4" className={`w-full rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all duration-300 ${theme === 'dark' ? "bg-slate-800 border-slate-700 text-slate-200 placeholder-slate-500" : "bg-slate-50 border-slate-200 text-slate-700"}`}></textarea>
                        </div>
                    </motion.div>

                    {/* Upload Files Section */}
                    {publishType === 'external' ? (
                        <motion.div variants={fadeIn} initial="hidden" animate="visible" className={`p-8 rounded-[2rem] shadow-xl border transition-all duration-300 ${theme === 'dark' ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100"}`}>
                            <h2 className={`text-2xl font-bold flex items-center gap-3 mb-6 pb-4 border-b transition-colors duration-300 ${theme === 'dark' ? "border-slate-800 text-white" : "border-slate-100 text-slate-800"}`}>
                                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-black transition-colors duration-300 ${theme === 'dark' ? "bg-indigo-500 text-white" : "bg-indigo-100 text-indigo-600"}`}>3</span>
                                Upload Files
                            </h2>

                            <div className="grid md:grid-cols-2 gap-8">
                                {/* Book File */}
                                <div className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 cursor-pointer relative group ${theme === 'dark' ? "border-indigo-900/50 bg-indigo-950/20 hover:bg-indigo-950/40" : "border-indigo-200 bg-indigo-50/50 hover:bg-indigo-50"}`}>
                                    <input type="file" onChange={(e) => handleFileChange(e, 'book')} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" accept=".pdf,.epub,.docx" required />
                                    <FileText size={40} className={`mx-auto mb-4 group-hover:scale-110 transition-transform ${theme === 'dark' ? "text-indigo-400" : "text-indigo-500"}`} />
                                    <h3 className={`font-bold transition-colors duration-300 ${theme === 'dark' ? "text-slate-200" : "text-slate-800"}`}>{bookFile ? bookFile.name : 'Upload Book File *'}</h3>
                                    <p className={`text-xs font-semibold mt-2 ${theme === 'dark' ? "text-indigo-400" : "text-indigo-600"}`}>{bookFile ? 'File prepared to send to backend' : 'Accepted formats: PDF, EPUB, DOCX'}</p>
                                </div>

                                {/* Cover Image */}
                                <div className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 cursor-pointer relative group overflow-hidden ${theme === 'dark' ? "border-slate-700 bg-slate-800/50 hover:bg-slate-800" : "border-slate-200 bg-slate-50 hover:bg-slate-100"}`}>
                                    <input type="file" onChange={(e) => handleFileChange(e, 'cover')} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" accept="image/*" />
                                    {previewUrl ? (
                                        <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{backgroundImage: `url(${previewUrl})`}}></div>
                                    ) : null}
                                    <ImageIcon size={40} className={`mx-auto mb-4 group-hover:scale-110 transition-transform relative z-0 ${theme === 'dark' ? "text-slate-500" : "text-slate-400"}`} />
                                    <h3 className={`font-bold relative z-0 transition-colors duration-300 ${theme === 'dark' ? "text-slate-200" : "text-slate-800"}`}>{coverImage ? coverImage.name : 'Upload Cover Image (Optional)'}</h3>
                                    <p className={`text-xs font-semibold mt-2 relative z-0 ${theme === 'dark' ? "text-emerald-400" : "text-green-600"}`}>{coverImage ? 'Cover image ready' : 'Recommended size: 1600x2560px (JPG/PNG)'}</p>
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div variants={fadeIn} initial="hidden" animate="visible" className={`p-8 rounded-[2rem] shadow-xl border transition-all duration-300 ${theme === 'dark' ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100"}`}>
                            <h2 className={`text-2xl font-bold flex items-center gap-3 mb-6 pb-4 border-b transition-colors duration-300 ${theme === 'dark' ? "border-slate-800 text-white" : "border-slate-100 text-slate-800"}`}>
                                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-black transition-colors duration-300 ${theme === 'dark' ? "bg-indigo-500 text-white" : "bg-indigo-100 text-indigo-600"}`}>3</span>
                                Upload Cover Image
                            </h2>
                            <div className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 cursor-pointer relative group max-w-sm mx-auto overflow-hidden ${theme === 'dark' ? "border-slate-700 bg-slate-800/50 hover:bg-slate-800" : "border-slate-200 bg-slate-50 hover:bg-slate-100"}`}>
                                <input type="file" onChange={(e) => handleFileChange(e, 'cover')} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" accept="image/*" required />
                                {previewUrl ? (
                                    <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{backgroundImage: `url(${previewUrl})`}}></div>
                                ) : null}
                                <ImageIcon size={40} className={`mx-auto mb-4 group-hover:scale-110 transition-transform relative z-0 ${theme === 'dark' ? "text-slate-500" : "text-slate-400"}`} />
                                <h3 className={`font-bold relative z-0 transition-colors duration-300 ${theme === 'dark' ? "text-slate-200" : "text-slate-800"}`}>{coverImage ? coverImage.name : 'Upload Cover Image *'}</h3>
                                <p className={`text-xs font-semibold mt-2 relative z-0 ${theme === 'dark' ? "text-emerald-400" : "text-green-600"}`}>{coverImage ? 'Cover image ready' : 'JPG/PNG format. We will extract text from your platform project.'}</p>
                            </div>
                        </motion.div>
                    )}

                    {/* Book Preview */}
                    <motion.div variants={fadeIn} initial="hidden" animate="visible" className={`p-8 rounded-[2rem] shadow-xl border transition-all duration-300 ${theme === 'dark' ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100"}`}>
                        <h2 className={`text-2xl font-bold flex items-center gap-3 mb-6 pb-4 border-b transition-colors duration-300 ${theme === 'dark' ? "border-slate-800 text-white" : "border-slate-100 text-slate-800"}`}>
                            <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-black transition-colors duration-300 ${theme === 'dark' ? "bg-indigo-500 text-white" : "bg-indigo-100 text-indigo-600"}`}>4</span>
                            Book Preview
                        </h2>
                        
                        {previewUrl ? (
                            <div className={`flex flex-col md:flex-row gap-6 items-center md:items-start p-8 rounded-2xl border shadow-[inset_0_2px_10px_rgba(0,0,0,0.02)] transition-all duration-300 ${theme === 'dark' ? "bg-slate-950/40 border-slate-800" : "bg-gradient-to-tr from-slate-50 to-indigo-50/30 border-slate-200"}`}>
                                <div className={`w-48 h-64 rounded-lg shadow-xl overflow-hidden shrink-0 border transition-all duration-300 ${theme === 'dark' ? "bg-slate-800 border-slate-700" : "bg-slate-200 border-slate-100"}`}>
                                    <img src={previewUrl} alt="Cover Preview" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 w-full text-center md:text-left">
                                    <h3 className={`text-3xl font-black mb-2 transition-colors duration-300 ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>{formData.title || 'Untitled Book'}</h3>
                                    {formData.subtitle && <h4 className={`text-lg mb-3 font-medium transition-colors duration-300 ${theme === 'dark' ? "text-slate-400" : "text-slate-600"}`}>{formData.subtitle}</h4>}
                                    <p className={`font-bold mb-5 flex items-center justify-center md:justify-start gap-2 transition-colors duration-300 ${theme === 'dark' ? "text-indigo-400" : "text-indigo-600"}`}>
                                        <PenTool size={16}/> By {formData.author || 'Unknown Author'}
                                    </p>
                                    
                                    <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-5">
                                        {formData.category && <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider transition-colors duration-300 ${theme === 'dark' ? "bg-indigo-500/20 text-indigo-400" : "bg-indigo-100 text-indigo-700"}`}>{formData.category}</span>}
                                        {formData.genre && <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider transition-colors duration-300 ${theme === 'dark' ? "bg-purple-500/20 text-purple-400" : "bg-purple-100 text-purple-700"}`}>{formData.genre}</span>}
                                    </div>
                                    
                                    <p className={`text-sm leading-relaxed mb-6 p-4 rounded-xl border shadow-sm transition-all duration-300 ${theme === 'dark' ? "bg-slate-900 border-slate-800 text-slate-300" : "bg-white border-slate-100 text-slate-600"}`}>{formData.description || 'No description provided yet. Write something catchy above!'}</p>
                                    
                                    <div className={`flex flex-wrap gap-4 text-sm font-bold shadow-sm inline-flex p-3 rounded-lg border transition-all duration-300 ${theme === 'dark' ? "bg-slate-900 border-slate-800 text-slate-400" : "bg-white border-slate-100 text-slate-500"}`}>
                                        <span className="flex items-center gap-1.5"><BookOpen size={16} className="text-indigo-400"/> {formData.language || 'Language'}</span>
                                        <span className="text-slate-300">|</span>
                                        <span className="flex items-center gap-1.5"><Tag size={16} className="text-pink-400"/> Ages: {formData.ageGroup || '?'}</span>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className={`rounded-2xl p-10 flex items-center justify-center min-h-[250px] border-2 border-dashed text-center flex-col gap-4 transition-all duration-300 ${theme === 'dark' ? "bg-slate-950/40 border-slate-800" : "bg-slate-50 border-slate-200"}`}>
                                <div className={`w-20 h-20 rounded-full flex items-center justify-center transition-colors duration-300 ${theme === 'dark' ? "bg-slate-800 text-slate-700" : "bg-slate-100 text-slate-300"}`}>
                                    <BookOpen size={40} />
                                </div>
                                <p className={`font-medium transition-colors duration-300 ${theme === 'dark' ? "text-slate-500" : "text-slate-500"}`}>Please enter book details and <strong className="text-indigo-500">upload a Cover Image</strong> to generate an instant preview.</p>
                                <span className={`text-xs px-3 py-1 rounded-full uppercase tracking-wider font-bold transition-colors duration-300 ${theme === 'dark' ? "bg-indigo-500/20 text-indigo-400" : "bg-indigo-50 text-indigo-600"}`}>Live Preview Frame</span>
                            </div>
                        )}
                    </motion.div>

                    {/* Pricing Setup */}
                    <motion.div variants={fadeIn} initial="hidden" animate="visible" className={`p-8 rounded-[2rem] shadow-xl border transition-all duration-300 ${theme === 'dark' ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100"}`}>
                        <h2 className={`text-2xl font-bold flex items-center gap-3 mb-6 pb-4 border-b transition-colors duration-300 ${theme === 'dark' ? "border-slate-800 text-white" : "border-slate-100 text-slate-800"}`}>
                            <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-black transition-colors duration-300 ${theme === 'dark' ? "bg-indigo-500 text-white" : "bg-indigo-100 text-indigo-600"}`}>5</span>
                            Pricing Setup
                        </h2>
                        
                        <div className="flex flex-col sm:flex-row gap-4 mb-8">
                            <label className={`flex-1 flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${formData.pricingType === 'free' ? (theme === 'dark' ? 'border-emerald-500 bg-emerald-500/10 shadow-emerald-500/10 shadow-sm' : 'border-green-500 bg-green-50 shadow-sm') : (theme === 'dark' ? 'border-slate-700 hover:border-emerald-500/50' : 'border-slate-200 hover:border-green-300')}`}>
                                <input type="radio" name="pricingType" value="free" checked={formData.pricingType === 'free'} onChange={handleChange} className="w-5 h-5 text-green-600" />
                                <div>
                                    <div className={`font-bold transition-colors duration-300 ${theme === 'dark' ? "text-slate-200" : "text-slate-800"}`}>Free Book</div>
                                    <div className={`text-xs transition-colors duration-300 ${theme === 'dark' ? "text-slate-500" : "text-slate-500"}`}>Available to everyone at no cost</div>
                                </div>
                            </label>
                            
                            <label className={`flex-1 flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${formData.pricingType === 'paid' ? (theme === 'dark' ? 'border-indigo-500 bg-indigo-500/10 shadow-indigo-500/10 shadow-sm' : 'border-indigo-500 bg-indigo-50 shadow-sm') : (theme === 'dark' ? 'border-slate-700 hover:border-indigo-500/50' : 'border-slate-200 hover:border-indigo-300')}`}>
                                <input type="radio" name="pricingType" value="paid" checked={formData.pricingType === 'paid'} onChange={handleChange} className="w-5 h-5 text-indigo-600" />
                                <div>
                                    <div className={`font-bold transition-colors duration-300 ${theme === 'dark' ? "text-slate-200" : "text-slate-800"}`}>Paid Book</div>
                                    <div className={`text-xs transition-colors duration-300 ${theme === 'dark' ? "text-slate-500" : "text-slate-500"}`}>Earn royalties on every sale</div>
                                </div>
                            </label>
                        </div>

                        <AnimatePresence>
                            {formData.pricingType === 'paid' && (
                                <motion.div 
                                    initial={{ opacity: 0, height: 0 }} 
                                    animate={{ opacity: 1, height: 'auto' }} 
                                    exit={{ opacity: 0, height: 0 }}
                                    className="overflow-hidden"
                                >
                                    <div className={`p-6 rounded-2xl border transition-all duration-300 ${theme === 'dark' ? "bg-indigo-900/10 border-indigo-900/30" : "bg-indigo-50/50 border-indigo-100"}`}>
                                        <label className={`block text-sm font-bold mb-3 uppercase tracking-wide transition-colors duration-300 ${theme === 'dark' ? "text-indigo-400" : "text-indigo-900"}`}>Set Book Price</label>
                                        <div className="relative mb-6 max-w-xs">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                <IndianRupee size={20} className="text-indigo-400" />
                                            </div>
                                            <input 
                                                type="number" 
                                                name="price"
                                                value={formData.price}
                                                onChange={handleChange}
                                                min="49"
                                                className={`block w-full pl-12 pr-4 py-3 text-xl font-bold rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all duration-300 ${theme === 'dark' ? "bg-slate-800 border-indigo-900 text-white" : "bg-white border-2 border-indigo-200"}`}
                                            />
                                        </div>

                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div className={`p-4 rounded-xl shadow-sm border flex justify-between items-center transition-all duration-300 ${theme === 'dark' ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100"}`}>
                                                <span className="text-sm font-medium text-slate-500">Platform Commission ({platformFeePercentage}%)</span>
                                                <span className={`font-bold transition-colors duration-300 ${theme === 'dark' ? "text-slate-300" : "text-slate-700"}`}>₹{platformFee}</span>
                                            </div>
                                            <div className="bg-indigo-600 text-white p-4 rounded-xl shadow-md flex justify-between items-center">
                                                <span className="text-sm font-bold">Your Earnings</span>
                                                <span className="font-black text-xl">₹{authorEarnings}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-4 text-center">
                                        <a href="/publishing/book-pricing-guide" target="_blank" rel="noopener noreferrer" className="text-indigo-600 text-sm font-bold hover:underline inline-flex items-center gap-1">
                                            <Calculator size={14}/> Need help pricing? Read our Pricing Guide
                                        </a>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>

                    {/* Copyright & Confirm */}
                    <motion.div variants={fadeIn} initial="hidden" animate="visible" className={`p-8 rounded-[2rem] shadow-xl border transition-all duration-300 ${theme === 'dark' ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100"}`}>
                        <h2 className={`text-2xl font-bold flex items-center gap-3 mb-6 pb-4 border-b transition-colors duration-300 ${theme === 'dark' ? "border-slate-800 text-white" : "border-slate-100 text-slate-800"}`}>
                            <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-black transition-colors duration-300 ${theme === 'dark' ? "bg-indigo-500 text-white" : "bg-indigo-100 text-indigo-600"}`}>6</span>
                            Legal & Copyright
                        </h2>
                        
                        <div className="space-y-4">
                            <label className={`flex items-start gap-3 cursor-pointer p-4 rounded-xl transition-all duration-300 ${theme === 'dark' ? "hover:bg-slate-800/50" : "hover:bg-slate-50"}`}>
                                <input type="checkbox" name="copyrightAgreed" checked={formData.copyrightAgreed} onChange={handleChange} required className="mt-1 w-5 h-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500" />
                                <div>
                                    <span className={`font-bold block mb-1 transition-colors duration-300 ${theme === 'dark' ? "text-slate-200" : "text-slate-700"}`}>I confirm this book is my original work</span>
                                    <span className={`text-sm block transition-colors duration-300 ${theme === 'dark' ? "text-slate-500" : "text-slate-500"}`}>I am the original creator of this content and it does not violate any copyright laws.</span>
                                </div>
                            </label>
                            
                            <label className={`flex items-start gap-3 cursor-pointer p-4 rounded-xl transition-all duration-300 ${theme === 'dark' ? "hover:bg-slate-800/50" : "hover:bg-slate-50"}`}>
                                <input type="checkbox" name="termsAgreed" checked={formData.termsAgreed} onChange={handleChange} required className="mt-1 w-5 h-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500" />
                                <div>
                                    <span className={`font-bold block mb-1 transition-colors duration-300 ${theme === 'dark' ? "text-slate-200" : "text-slate-700"}`}>I agree to the publishing terms</span>
                                    <span className={`text-sm block transition-colors duration-300 ${theme === 'dark' ? "text-slate-500" : "text-slate-500"}`}>I agree to allow the platform to publish, distribute, and sell this book on my behalf.</span>
                                </div>
                            </label>
                        </div>
                    </motion.div>

                    {/* Submit Button */}
                    <motion.div variants={fadeIn} initial="hidden" animate="visible" className="text-center pt-6">
                        {error && (
                            <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 font-semibold border border-red-200 inline-block">
                                <ShieldCheck size={20} className="inline mr-2" /> {error}
                            </div>
                        )}
                        <button 
                            type="submit" 
                            disabled={loading}
                            className={`bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-black text-lg py-5 px-12 rounded-full shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 active:translate-y-0 w-full md:w-auto inline-flex items-center justify-center gap-3 ${loading ? 'opacity-70 cursor-not-allowed scale-95 hover:translate-y-0' : ''}`}
                        >
                            {loading ? (
                                <>
                                    <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                                    Sending safely to Backend...
                                </>
                            ) : (
                                <>
                                    <Send size={24} />
                                    Publish Book Securely
                                </>
                            )}
                        </button>
                        <p className="text-slate-500 mt-4 text-sm font-medium">Your book data and files are safely transmitted via <span className="text-indigo-600 font-bold bg-indigo-50 px-2 py-0.5 rounded">multipart/form-data</span> to the backend.</p>
                    </motion.div>

                </form>
            </div>
        </div>
    );
};

export default PublishYourBook;