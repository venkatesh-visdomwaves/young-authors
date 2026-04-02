  import React, { useState } from 'react';
  import { useNavigate } from 'react-router-dom';
  import { motion, AnimatePresence } from 'framer-motion';
  import { 
    Search, Plus, MessageSquare, Users, Globe, BookOpen, 
    Palette, Sparkles, Trophy, Megaphone, HelpCircle, 
    UserPlus, Heart, MessageCircle, Share2, TrendingUp, Clock,
    ChevronRight, Filter
  } from 'lucide-react';

  import { useTheme } from '../../utils/ThemeContext';

  const forumCategories = [
    { id: 1, title: 'Introduce Yourself', description: 'New members introduce themselves and share their writing interests.', posts: '2.4k', members: '1.2k', icon: UserPlus, color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-100' },
    { id: 2, title: 'Writing Help & Doubts', description: 'Ask questions about storytelling, grammar, and writing techniques.', posts: '5.1k', members: '3.4k', icon: HelpCircle, color: 'text-indigo-500', bg: 'bg-indigo-50', border: 'border-indigo-100' },
    { id: 3, title: 'Story Feedback Corner', description: 'Members post short stories or poems and receive feedback.', posts: '8.3k', members: '4.1k', icon: MessageSquare, color: 'text-emerald-500', bg: 'bg-emerald-50', border: 'border-emerald-100' },
    { id: 4, title: 'Character Creation Lab', description: 'Discuss heroes, villains, and character development.', posts: '3.7k', members: '2.8k', icon: Users, color: 'text-purple-500', bg: 'bg-purple-50', border: 'border-purple-100' },
    { id: 5, title: 'World Building Ideas', description: 'Share ideas for fantasy, sci-fi, and fictional worlds.', posts: '4.2k', members: '3.1k', icon: Globe, color: 'text-cyan-500', bg: 'bg-cyan-50', border: 'border-cyan-100' },
    { id: 6, title: 'Book & Story Discussions', description: 'Talk about favorite books, genres, and storytelling styles.', posts: '6.5k', members: '4.5k', icon: BookOpen, color: 'text-rose-500', bg: 'bg-rose-50', border: 'border-rose-100' },
    { id: 7, title: 'Illustration Board', description: 'Share character sketches, story illustrations, and cover ideas.', posts: '2.9k', members: '1.9k', icon: Palette, color: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-100' },
    { id: 8, title: 'Collaboration Zone', description: 'Writers and illustrators can collaborate on creative projects.', posts: '1.8k', members: '1.1k', icon: Sparkles, color: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-100' },
    { id: 9, title: 'Author Achievements', description: 'Members share milestones like publishing a book or winning contests.', posts: '3.1k', members: '2.4k', icon: Trophy, color: 'text-yellow-500', bg: 'bg-yellow-50', border: 'border-yellow-100' },
    { id: 10, title: 'Community Announcements', description: 'Official updates and important messages.', posts: '542', members: '5.2k', icon: Megaphone, color: 'text-red-500', bg: 'bg-red-50', border: 'border-red-100' },
  ];

  const trendingDiscussions = [
    {
      id: 1,
      title: "How do you overcome writer's block when you're midway through a novel?",
      author: { name: 'Elena Gilbert', avatar: 'https://i.pravatar.cc/150?u=elena' },
      category: 'Writing Help & Doubts',
      tags: ['Advice', 'Focus'],
      likes: 342,
      replies: 89,
      time: '2 hours ago'
    },
    {
      id: 2,
      title: 'My debut sci-fi novel just hit 1,000 reads! Here is what I learned.',
      author: { name: 'Marcus Chen', avatar: 'https://i.pravatar.cc/150?u=marcus' },
      category: 'Author Achievements',
      tags: ['Sci-Fi', 'Milestone'],
      likes: 856,
      replies: 124,
      time: '5 hours ago'
    }
  ];

  const latestDiscussions = [
    {
      id: 3,
      title: 'Critique my magic system, please! (Focus on elemental limits)',
      author: { name: 'Sarah Jenkins', avatar: 'https://i.pravatar.cc/150?u=sarah' },
      category: 'World Building Ideas',
      tags: ['Fantasy', 'Magic'],
      likes: 12,
      replies: 4,
      time: '15 mins ago'
    },
    {
      id: 4,
      title: 'Looking for a co-writer for a psychological thriller / mystery story',
      author: { name: 'David Smith', avatar: 'https://i.pravatar.cc/150?u=david' },
      category: 'Collaboration Zone',
      tags: ['Mystery', 'Collab'],
      likes: 8,
      replies: 2,
      time: '45 mins ago'
    },
    {
      id: 5,
      title: 'Need help naming my protagonist - She is a rogue thief',
      author: { name: 'Anna Lee', avatar: 'https://i.pravatar.cc/150?u=anna' },
      category: 'Character Creation Lab',
      tags: ['Characters'],
      likes: 24,
      replies: 15,
      time: '1 hour ago'
    }
  ];

  const stats = [
    { label: 'Active Topics', value: '1,240+' },
    { label: 'Community Members', value: '24.5k' },
    { label: 'Online Now', value: '843' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  const RecentPost = ({ post }) => {
    const { theme } = useTheme();
    const [liked, setLiked] = useState(false);
    const [likesCount, setLikesCount] = useState(post.likes);
    const [showReplies, setShowReplies] = useState(false);
    const [replyText, setReplyText] = useState('');
    const [comments, setComments] = useState([]);
    const [repliesCount, setRepliesCount] = useState(post.replies);
    const [copied, setCopied] = useState(false);

    const toggleLike = (e) => {
        e.stopPropagation();
        setLiked(!liked);
        setLikesCount(liked ? likesCount - 1 : likesCount + 1);
    };

    const handleShare = (e) => {
        e.stopPropagation();
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const toggleReplies = (e) => {
        e.stopPropagation();
        setShowReplies(!showReplies);
    };

    const submitReply = (e) => {
        e.stopPropagation();
        if (!replyText.trim()) return;
        const newComment = {
            id: Date.now(),
            author: 'Me',
            time: 'Just now',
            content: replyText
        };
        setComments([...comments, newComment]);
        setRepliesCount(repliesCount + 1);
        setReplyText('');
    };

    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`p-6 transition-colors group cursor-pointer ${
                theme === 'dark' ? "hover:bg-slate-800/50" : "hover:bg-slate-50"
            }`}
        >
            <div className="flex items-start justify-between">
                <div className="flex space-x-4 flex-1">
                    <img src={post.author.avatar} alt={post.author.name} className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" />
                    <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                            <span className={`text-sm font-medium ${theme === 'dark' ? "text-slate-200" : "text-slate-900"}`}>{post.author.name}</span>
                            <span className="text-xs text-slate-500">•</span>
                            <span className="text-xs text-slate-500">{post.time}</span>
                            <span className="text-xs text-slate-500">•</span>
                            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                                theme === 'dark' ? "bg-indigo-500/10 text-indigo-400" : "bg-indigo-50 text-indigo-600"
                            }`}>{post.category}</span>
                        </div>
                        <h3 className={`text-base font-semibold group-hover:text-indigo-500 transition-colors mb-2 ${
                            theme === 'dark' ? "text-slate-100" : "text-slate-800"
                        }`}>
                            {post.title}
                        </h3>
                        <div className="flex items-center space-x-2 mb-4">
                            {post.tags.map((tag, idx) => (
                                <span key={idx} className={`text-[11px] font-medium px-2 py-0.5 rounded-md ${
                                    theme === 'dark' ? "bg-slate-800 text-slate-400" : "bg-slate-100 text-slate-600"
                                }`}>
                                    {tag}
                                </span>
                            ))}
                        </div>
                        
                        {/* Action Buttons */}
                        <div className={`flex items-center gap-6 mt-4 pt-4 border-t ${
                            theme === 'dark' ? "border-slate-800" : "border-slate-100"
                        }`}>
                            <button 
                                onClick={toggleLike}
                                className={`flex items-center text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${
                                    liked ? 'bg-rose-50 text-rose-600' : 'text-slate-500 hover:bg-slate-50 hover:text-rose-500'
                                }`}
                            >
                                <Heart className={`w-4 h-4 mr-1.5 ${liked ? 'fill-rose-500' : ''}`} />
                                {likesCount} {likesCount === 1 ? 'Like' : 'Likes'}
                            </button>

                            <button 
                                onClick={toggleReplies}
                                className={`flex items-center text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${
                                    showReplies ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-50 hover:text-indigo-600'
                                }`}
                            >
                                <MessageCircle className={`w-4 h-4 mr-1.5 ${showReplies ? 'fill-indigo-100' : ''}`} />
                                {repliesCount} {repliesCount === 1 ? 'Reply' : 'Replies'}
                            </button>

                            <button 
                                onClick={handleShare}
                                className={`flex items-center text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${
                                    copied ? 'bg-emerald-50 text-emerald-600' : 'text-slate-500 hover:bg-slate-50 hover:text-emerald-600'
                                }`}
                            >
                                <Share2 className="w-4 h-4 mr-1.5" />
                                {copied ? 'Copied!' : 'Share'}
                            </button>
                        </div>

                        {/* Expanded Replies Section */}
                        {showReplies && (
                            <motion.div 
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                className={`mt-4 pt-4 border-t ${theme === 'dark' ? "border-slate-800" : "border-slate-100"}`}
                                onClick={(e) => e.stopPropagation()}
                            >
                                {/* Thread Comments */}
                                {comments.length > 0 && (
                                    <div className="space-y-4 mb-4">
                                        {comments.map((comment) => (
                                            <div key={comment.id} className="flex gap-3">
                                                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-xs ${
                                                    theme === 'dark' ? "bg-indigo-500/10 text-indigo-400" : "bg-indigo-100 text-indigo-600"
                                                }`}>
                                                    {comment.author === 'Me' ? 'Me' : comment.author.charAt(0)}
                                                </div>
                                                <div className={`flex-1 rounded-xl p-3 border ${
                                                    theme === 'dark' ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-100"
                                                }`}>
                                                    <div className="flex items-center space-x-2 text-xs mb-1">
                                                        <span className={`font-semibold ${theme === 'dark' ? "text-slate-200" : "text-slate-900"}`}>{comment.author}</span>
                                                        <span className="text-slate-400">•</span>
                                                        <span className="text-slate-500">{comment.time}</span>
                                                    </div>
                                                    <p className={`text-sm ${theme === 'dark' ? "text-slate-400" : "text-slate-700"}`}>{comment.content}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* Input Area */}
                                <div className="flex gap-3 items-start">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-xs ${
                                        theme === 'dark' ? "bg-indigo-500/10 text-indigo-400" : "bg-indigo-100 text-indigo-600"
                                    }`}>
                                        Me
                                    </div>
                                    <div className="flex-1 flex flex-col items-end gap-2">
                                        <textarea 
                                            value={replyText}
                                            onChange={(e) => setReplyText(e.target.value)}
                                            placeholder="Write a reply..."
                                            className={`w-full text-sm border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none ${
                                                theme === 'dark' ? "bg-slate-800 border-slate-700 text-white placeholder-slate-500 focus:bg-slate-700" : "bg-slate-50 border-slate-200 focus:bg-white"
                                            }`}
                                            rows="2"
                                        ></textarea>
                                        <button 
                                            onClick={submitReply}
                                            disabled={!replyText.trim()}
                                            className="px-4 py-1.5 bg-indigo-600 text-white text-xs font-semibold rounded-lg hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
                                        >
                                            Reply
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
  };

  const DiscussionForum = () => {
    const { theme } = useTheme();
    const [activeTab, setActiveTab] = useState('categories');
    const [searchQuery, setSearchQuery] = useState('');
    const [showSelectAlert, setShowSelectAlert] = useState(false);
    const navigate = useNavigate();

    const filteredCategories = forumCategories.filter(category => 
      category.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      category.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const filteredTrending = trendingDiscussions.filter(post => 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      post.category.toLowerCase().includes(searchQuery.toLowerCase()) || 
      post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
    );
    
    const filteredLatest = latestDiscussions.filter(post => 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      post.category.toLowerCase().includes(searchQuery.toLowerCase()) || 
      post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const handleCreatePostClick = () => {
      setActiveTab('categories');
      setShowSelectAlert(true);
      setTimeout(() => setShowSelectAlert(false), 3000);
      setTimeout(() => {
          document.getElementById('categories-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    };

    const renderDiscussions = (discussions, icon, title) => (
      <div className={`rounded-2xl shadow-sm border overflow-hidden ${
          theme === 'dark' ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200/60"
      }`}>
        <div className={`px-6 py-5 border-b flex items-center justify-between ${
            theme === 'dark' ? "bg-slate-800/40 border-slate-800" : "bg-slate-50/50 border-slate-100"
        }`}>
          <div className="flex items-center space-x-2">
            {icon}
            <h2 className={`text-lg font-bold ${theme === 'dark' ? "text-slate-100" : "text-slate-800"}`}>{title}</h2>
          </div>
          <button className="text-sm text-indigo-500 font-medium hover:text-indigo-400 flex items-center">
            View all <ChevronRight className="w-4 h-4 ml-1" />
          </button>
        </div>
        <div className={`divide-y ${theme === 'dark' ? "divide-slate-800" : "divide-slate-100"}`}>
          {discussions.length > 0 ? discussions.map((post) => (
            <RecentPost key={post.id} post={post} />
          )) : (
            <div className="p-8 text-center text-slate-500">
              No discussions found matching "{searchQuery}"
            </div>
          )}
        </div>
      </div>
    );

    return (
      <div className={`min-h-screen pb-20 font-sans transition-colors duration-500 ${
          theme === 'dark' ? "bg-slate-950" : "bg-[#F8FAFC]"
      }`}>
        
        {/* Header Section */}
        <div className="relative border-b border-slate-200 pt-32 pb-16 overflow-hidden">
          {/* Background Image & Overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2671&auto=format&fit=crop" 
              alt="Community Forum Background" 
              className="w-full h-full object-cover"
            />
            <div className={`absolute inset-0 backdrop-blur-[2px] ${
                theme === 'dark' ? "bg-black/70" : "bg-indigo-900/70"
            }`}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
              <div>
                <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
                  Community Forum
                </h1>
                <p className="text-base md:text-lg text-indigo-100 max-w-2xl leading-relaxed">
                  Connect with fellow writers, share ideas, ask for feedback, and grow together in our creative space.
                </p>
              </div>
              <div className="flex-shrink-0">
                <button 
                  onClick={handleCreatePostClick}
                  className="inline-flex items-center justify-center px-6 py-3.5 border border-transparent text-base font-semibold rounded-xl text-indigo-700 bg-white hover:bg-indigo-50 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Create New Post
                </button>
              </div>
            </div>

            {/* Search and Filters */}
            <div className={`flex flex-col sm:flex-row gap-4 p-2 backdrop-blur-md rounded-2xl border shadow-xl ${
                theme === 'dark' ? "bg-white/5 border-white/10" : "bg-white/10 border-white/20"
            }`}>
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-indigo-200" />
                </div>
                <input
                  type="text"
                  className={`block w-full pl-11 pr-4 py-3.5 border border-transparent rounded-xl leading-5 text-white placeholder-indigo-200 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all sm:text-base ${
                      theme === 'dark' ? "bg-white/5 focus:bg-white/10" : "bg-white/10 focus:bg-white/20"
                  }`}
                  placeholder="Search topics, tags, or discussions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button className={`inline-flex items-center justify-center px-8 py-3.5 border border-white/10 rounded-xl text-white font-medium transition-all ${
                  theme === 'dark' ? "bg-white/5 hover:bg-white/10" : "bg-white/10 hover:bg-white/20"
              }`}>
                <Filter className="w-5 h-5 mr-2 text-indigo-200" />
                Filters
              </button>
            </div>
          </div>
      </div>

        <div id="categories-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative">
          
          <AnimatePresence>
            {showSelectAlert && (
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 50 }}
                className={`fixed bottom-8 left-1/2 transform -translate-x-1/2 border text-white px-6 py-4 rounded-2xl shadow-2xl font-medium z-50 flex items-center gap-3 ${
                    theme === 'dark' ? "bg-slate-900 border-indigo-500/50" : "bg-indigo-900 border-indigo-500"
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-200">
                  <Search className="w-4 h-4" />
                </div>
                Select a category to post in!
              </motion.div>
            )}
          </AnimatePresence>

          {/* Responsive Tabs/Stats info */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 gap-6">
            <div className={`flex space-x-1 p-1 rounded-xl w-fit transition-colors duration-500 ${
                theme === 'dark' ? "bg-slate-800" : "bg-slate-200/50"
            }`}>
              <button 
                onClick={() => setActiveTab('categories')}
                className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
                    activeTab === 'categories' 
                    ? (theme === 'dark' ? "bg-indigo-600 text-white shadow-lg" : "bg-white text-slate-900 shadow-sm") 
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                All Categories
              </button>
              <button 
                onClick={() => setActiveTab('discussions')}
                className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
                    activeTab === 'discussions' 
                    ? (theme === 'dark' ? "bg-indigo-600 text-white shadow-lg" : "bg-white text-slate-900 shadow-sm") 
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                Recent Activity
              </button>
            </div>

            <div className="flex gap-6 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
              {stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className={`text-2xl font-bold transition-colors duration-500 ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>{stat.value}</span>
                  <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'categories' ? (
              <motion.div
                key="categories"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredCategories.length > 0 ? filteredCategories.map((category) => (
                  <motion.div
                    key={category.id}
                    variants={itemVariants}
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    onClick={() => navigate(`/forum/${category.id}`)}
                    className={`rounded-2xl p-6 border shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col h-full ${
                        theme === 'dark' ? "bg-slate-900 border-slate-800 hover:border-indigo-500/50 shadow-none" : "bg-white border-slate-200/60 shadow-sm"
                    }`}
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border transition-colors group-hover:scale-110 duration-300 ${
                          theme === 'dark' 
                          ? `${category.bg.replace('bg-', 'bg-opacity-10 bg-')} ${category.color} border-white/5` 
                          : `${category.bg} ${category.color} ${category.border}`
                      }`}>
                        <category.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className={`text-lg font-bold group-hover:text-indigo-500 transition-colors ${
                            theme === 'dark' ? "text-slate-100" : "text-slate-900"
                        }`}>
                          {category.title}
                        </h3>
                      </div>
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-grow">
                      {category.description}
                    </p>
                    <div className={`flex items-center justify-between pt-4 border-t mt-auto ${
                        theme === 'dark' ? "border-slate-800" : "border-slate-100"
                    }`}>
                      <div className="flex space-x-4 text-sm">
                        <div className="flex flex-col">
                          <span className={`font-semibold ${theme === 'dark' ? "text-slate-200" : "text-slate-900"}`}>{category.posts}</span>
                          <span className="text-xs text-slate-500">Posts</span>
                        </div>
                        <div className="flex flex-col">
                          <span className={`font-semibold ${theme === 'dark' ? "text-slate-200" : "text-slate-900"}`}>{category.members}</span>
                          <span className="text-xs text-slate-500">Members</span>
                        </div>
                      </div>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                          theme === 'dark' ? "bg-slate-800 text-slate-500 group-hover:bg-indigo-500/20 group-hover:text-indigo-400" : "bg-slate-50 text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600"
                      }`}>
                        <ChevronRight className="w-5 h-5" />
                      </div>
                    </div>
                  </motion.div>
                )) : (
                  <div className="col-span-full py-16 text-center text-slate-500">
                    <p className="text-lg font-medium text-slate-700 mb-2">No categories found</p>
                    <p>Try searching for a different keyword or topic.</p>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="discussions"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Trending Discussions */}
                  <div className="flex flex-col h-full">
                    {renderDiscussions(
                      filteredTrending, 
                      <TrendingUp className="w-5 h-5 text-rose-500" />, 
                      "Trending Discussions"
                    )}
                  </div>

                  {/* Latest Discussions */}
                  <div className="flex flex-col h-full">
                    {renderDiscussions(
                      filteredLatest, 
                      <Clock className="w-5 h-5 text-blue-500" />, 
                      "Latest Discussions"
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  };

  export default DiscussionForum;

