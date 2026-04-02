import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    ChevronLeft, Search, Plus, Filter, Heart, MessageCircle, Share2, 
    UserPlus, HelpCircle, MessageSquare, Users, Globe, BookOpen, 
    Palette, Sparkles, Trophy, Megaphone, ChevronDown, MoreHorizontal, X
} from 'lucide-react';

const forumCategories = [
    { id: 1, title: 'Introduce Yourself', description: 'New members introduce themselves and share their writing interests.', icon: UserPlus, color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: 2, title: 'Writing Help & Doubts', description: 'Ask questions about storytelling, grammar, and writing techniques.', icon: HelpCircle, color: 'text-indigo-500', bg: 'bg-indigo-50' },
    { id: 3, title: 'Story Feedback Corner', description: 'Members post short stories or poems and receive feedback.', icon: MessageSquare, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { id: 4, title: 'Character Creation Lab', description: 'Discuss heroes, villains, and character development.', icon: Users, color: 'text-purple-500', bg: 'bg-purple-50' },
    { id: 5, title: 'World Building Ideas', description: 'Share ideas for fantasy, sci-fi, and fictional worlds.', icon: Globe, color: 'text-cyan-500', bg: 'bg-cyan-50' },
    { id: 6, title: 'Book & Story Discussions', description: 'Talk about favorite books, genres, and storytelling styles.', icon: BookOpen, color: 'text-rose-500', bg: 'bg-rose-50' },
    { id: 7, title: 'Illustration Board', description: 'Share character sketches, story illustrations, and cover ideas.', icon: Palette, color: 'text-orange-500', bg: 'bg-orange-50' },
    { id: 8, title: 'Collaboration Zone', description: 'Writers and illustrators can collaborate on creative projects.', icon: Sparkles, color: 'text-amber-500', bg: 'bg-amber-50' },
    { id: 9, title: 'Author Achievements', description: 'Members share milestones like publishing a book or winning contests.', icon: Trophy, color: 'text-yellow-500', bg: 'bg-yellow-50' },
    { id: 10, title: 'Community Announcements', description: 'Official updates and important messages.', icon: Megaphone, color: 'text-red-500', bg: 'bg-red-50' },
];

const mockPosts = {
    1: [ // Introduce Yourself
        { id: 1, author: 'Aarav Sharma', avatar: 'https://i.pravatar.cc/150?u=aaravs', title: 'Hello everyone! Excited to write magical stories.', content: 'I am a 12-year-old from Mumbai. I love reading Harry Potter and want to write my own fantasy book!', time: '2 hours ago', likes: 45, replies: 12 },
        { id: 2, author: 'Diya Patel', avatar: 'https://i.pravatar.cc/150?u=diyap', title: 'Hi! I write poetry about nature.', content: 'My favorite thing to do is watch the rain and write poems. Hoping to share them with you all.', time: '5 hours ago', likes: 32, replies: 8 },
        { id: 3, author: 'Vivaan Gupta', avatar: 'https://i.pravatar.cc/150?u=vivaang', title: 'New here, I love sci-fi!', content: 'Aliens, spaceships, and robots! I am working on a story about a boy who goes to Mars.', time: '1 day ago', likes: 67, replies: 24 }
    ],
    2: [ // Writing Help
        { id: 4, author: 'James Miller', avatar: 'https://i.pravatar.cc/150?u=james', title: 'How to show, not tell?', content: 'I struggle a lot with dumping information instead of showing it through actions. Any tips?', time: '3 hours ago', likes: 112, replies: 45 },
        { id: 5, author: 'Rohan Desai', avatar: 'https://i.pravatar.cc/150?u=rohand', title: 'Grammar help: Was vs Were?', content: 'Can someone explain when exactly to use "were" instead of "was" in imaginary situations?', time: '6 hours ago', likes: 23, replies: 14 },
        { id: 6, author: 'Kavya Reddy', avatar: 'https://i.pravatar.cc/150?u=kavyar', title: 'How to write dialogue well?', content: 'My characters sound like robots when they talk. How can I make conversation flow naturally?', time: '1 day ago', likes: 89, replies: 31 },
        { id: 7, author: 'Aryan Mistry', avatar: 'https://i.pravatar.cc/150?u=aryanm', title: 'Pacing my chapters', content: 'My first chapter is 5000 words long and nothing happens. How do I speed up the pacing?', time: '2 days ago', likes: 45, replies: 20 }
    ],
    3: [ // Story Feedback
        { id: 8, author: 'Arjun Nair', avatar: 'https://i.pravatar.cc/150?u=arjunn', title: 'Feedback for my mystery story intro', content: 'The clock struck twelve, and the lights went out in the old mansion... What do you think of this hook?', time: '1 hour ago', likes: 54, replies: 22 },
        { id: 9, author: 'Ishaan Verma', avatar: 'https://i.pravatar.cc/150?u=ishaanv', title: 'Short poem on bravery', content: 'Standing tall when the wind blows hard, keeping hope in the backyard... Please review!', time: '4 hours ago', likes: 41, replies: 10 },
        { id: 10, author: 'Sneha Joshi', avatar: 'https://i.pravatar.cc/150?u=snehaj', title: 'First draft of my fantasy chapter', content: 'I just finished chapter 1 of "The Crystal Crown". I would love some honest feedback on pacing.', time: '2 days ago', likes: 120, replies: 48 }
    ],
    4: [ // Character Creation
        { id: 11, author: 'Dhruv Iyer', avatar: 'https://i.pravatar.cc/150?u=dhruvi', title: 'Creating a villain who thinks they are right', content: 'My villain wants to save the world, but is doing it the wrong way. How do I make readers sympathetic?', time: '3 hours ago', likes: 88, replies: 35 },
        { id: 12, author: 'Mira Kapoor', avatar: 'https://i.pravatar.cc/150?u=mirak', title: 'Naming my protagonist', content: 'I need a strong name for a 14-year-old warrior girl from an ancient desert tribe. Any ideas?', time: '7 hours ago', likes: 29, replies: 56 },
        { id: 13, author: 'Aditya Menon', avatar: 'https://i.pravatar.cc/150?u=adityam', title: 'Sidekicks: Funny or serious?', content: 'Should a sidekick always be the comic relief, or can they be the serious one while the hero is funny?', time: '1 day ago', likes: 62, replies: 19 }
    ],
    5: [ // World Building
        { id: 14, author: 'Tara Das', avatar: 'https://i.pravatar.cc/150?u=tarad', title: 'Magic systems based on music', content: 'In my world, spells are sung instead of spoken. Has anyone tried this kind of magic system?', time: '2 hours ago', likes: 145, replies: 42 },
        { id: 15, author: 'Kabir Bose', avatar: 'https://i.pravatar.cc/150?u=kabirb', title: 'Designing an underwater city', content: 'How would people cook food or read books if they lived deep under the ocean in glass domes?', time: '5 hours ago', likes: 76, replies: 28 },
        { id: 16, author: 'Riya Chatterjee', avatar: 'https://i.pravatar.cc/150?u=riyac', title: 'Currency in a sci-fi world', content: 'Instead of coins, my world uses captured starlight as money. What are the economic implications?', time: '2 days ago', likes: 210, replies: 64 },
        { id: 17, author: 'Vedant Kulkarni', avatar: 'https://i.pravatar.cc/150?u=vedantk', title: 'Transportation using giant birds', content: 'My kingdom is on floating islands. Do giant falcons make sense for daily transportation?', time: '3 days ago', likes: 112, replies: 21 }
    ],
    6: [ // Book Discussions
        { id: 18, author: 'Neha Rao', avatar: 'https://i.pravatar.cc/150?u=nehar', title: 'Thoughts on Percy Jackson?', content: 'I absolutely love the humor in Rick Riordan\'s books. Who is your favorite demigod?', time: '4 hours ago', likes: 132, replies: 89 },
        { id: 19, author: 'Dev Prakash', avatar: 'https://i.pravatar.cc/150?u=devp', title: 'Why is fantasy so popular right now?', content: 'It seems like everyone is reading fantasy. What makes dragons and magic so appealing to our generation?', time: '8 hours ago', likes: 55, replies: 30 },
        { id: 20, author: 'Sanya Pillai', avatar: 'https://i.pravatar.cc/150?u=sanyap', title: 'The ending of The Giver', content: 'Let\'s discuss that ambiguous ending. Do you think Jonas survived or was it just a dream?', time: '3 days ago', likes: 92, replies: 41 }
    ],
    7: [ // Illustration Board
        { id: 21, author: 'Karan Ahuja', avatar: 'https://i.pravatar.cc/150?u=karana', title: 'Sketch of my main character, Leo', content: 'I tried to draw Leo with his signature goggles and messy hair. Would love some artistic critique!', time: '1 hour ago', likes: 188, replies: 52 },
        { id: 22, author: 'Isha Mehra', avatar: 'https://i.pravatar.cc/150?u=isham', title: 'Best software for digital book covers?', content: 'Do you guys use Procreate, Photoshop, or Canva to design your wattpad/blog story covers?', time: '6 hours ago', likes: 45, replies: 27 },
        { id: 23, author: 'Ravi Thakur', avatar: 'https://i.pravatar.cc/150?u=ravit', title: 'Map I drew for my fantasy kingdom', content: 'Spent 10 hours drawing the map of "Aethelgard" with tiny mountains and forests. Check it out!', time: '1 day ago', likes: 340, replies: 88 }
    ],
    8: [ // Collaboration Zone
        { id: 24, author: 'Prisha Nanda', avatar: 'https://i.pravatar.cc/150?u=prishan', title: 'Seeking an illustrator for a children\'s book', content: 'I wrote a 10-page story about a flying elephant. Anyone want to collaborate on the drawings?', time: '2 hours ago', likes: 42, replies: 15 },
        { id: 25, author: 'Yash Soni', avatar: 'https://i.pravatar.cc/150?u=yashs', title: 'Co-writer needed for sci-fi thriller', content: 'I have a great plot about time travel, but I am bad at writing dialogue. Let\'s team up!', time: '7 hours ago', likes: 28, replies: 11 },
        { id: 26, author: 'Anika Jain', avatar: 'https://i.pravatar.cc/150?u=anikaj', title: 'Writing group for daily accountability', content: 'Looking for 3-4 writers to start a group chat. We can share our daily word count goals!', time: '2 days ago', likes: 85, replies: 40 },
        { id: 27, author: 'Vihaan Chawla', avatar: 'https://i.pravatar.cc/150?u=vihaanc', title: 'Beta reader exchange!', content: 'I will read your sci-fi manuscript if you read my 20k word mystery novella. Any takers?', time: '3 days ago', likes: 55, replies: 22 }
    ],
    9: [ // Author Achievements
        { id: 28, author: 'Omkar Bhat', avatar: 'https://i.pravatar.cc/150?u=omkarb', title: 'I just finished my first draft!', content: 'After 6 months and 50,000 words, my zombie survival story is finally completely drafted!', time: '1 hour ago', likes: 450, replies: 120 },
        { id: 29, author: 'Nia D\'Souza', avatar: 'https://i.pravatar.cc/150?u=niad', title: 'Won 2nd place in school poetry slam!', content: 'My poem about the ocean got a silver medal at the inter-school competition yesterday.', time: '5 hours ago', likes: 230, replies: 65 },
        { id: 30, author: 'Samay Rastogi', avatar: 'https://i.pravatar.cc/150?u=samayr', title: 'My short story got published in a magazine', content: 'Check out the new issue of "Teen Ink". My story "The Silent Star" is on page 14!', time: '1 day ago', likes: 512, replies: 144 }
    ],
    10: [ // Community Announcements
        { id: 31, author: 'Moderator Raj', avatar: 'https://i.pravatar.cc/150?u=modraj', title: 'Writing Contest: Spring Theme', content: 'Submit your best spring-themed short story by the end of the month to win a special profile badge!', time: '2 hours ago', likes: 175, replies: 43 },
        { id: 32, author: 'Admin Sneha', avatar: 'https://i.pravatar.cc/150?u=adminsneha', title: 'New rule updates regarding feedback', content: 'Please remember to use constructive criticism when reviewing others\' work. Be kind and helpful.', time: '1 day ago', likes: 88, replies: 12 },
        { id: 33, author: 'Admin Yash', avatar: 'https://i.pravatar.cc/150?u=adminyash', title: 'Server maintenance this weekend', content: 'The forum will be down for 2 hours on Sunday morning for scheduled upgrades. Save your drafts!', time: '3 days ago', likes: 45, replies: 5 }
    ]
};

const PostCard = ({ post, index }) => {
    const [liked, setLiked] = useState(false);
    const [likesCount, setLikesCount] = useState(post.likes);
    const [showReplies, setShowReplies] = useState(false);
    const [replyText, setReplyText] = useState('');
    const [repliesCount, setRepliesCount] = useState(post.replies);
    const [comments, setComments] = useState([]);
    const [copied, setCopied] = useState(false);

    const handleLike = (e) => {
        e.stopPropagation();
        setLiked(!liked);
        setLikesCount(liked ? likesCount - 1 : likesCount + 1);
    };

    const handleShare = (e) => {
        e.stopPropagation();
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleReplyClick = (e) => {
        e.stopPropagation();
        setShowReplies(!showReplies);
    };

    const submitReply = (e) => {
        e.stopPropagation();
        if (replyText.trim() === '') return;
        
        const newComment = {
            id: Date.now(),
            author: 'Me',
            time: 'Just now',
            content: replyText,
        };
        
        setComments([...comments, newComment]);
        setRepliesCount(prevCount => prevCount + 1);
        setReplyText('');
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm hover:shadow-md transition-all cursor-pointer group"
        >
            <div className="flex items-start gap-4">
                <img src={post.avatar} alt={post.author} className="w-12 h-12 rounded-full object-cover border-2 border-slate-100 shadow-sm flex-shrink-0" />
                
                <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center space-x-2 text-sm">
                            <span className="font-semibold text-slate-900">{post.author}</span>
                            <span className="text-slate-400">•</span>
                            <span className="text-slate-500">{post.time}</span>
                        </div>
                        <button className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-100 transition-colors opacity-0 group-hover:opacity-100">
                            <MoreHorizontal className="w-5 h-5" />
                        </button>
                    </div>
                    
                    <h3 className="text-lg font-bold text-slate-800 group-hover:text-indigo-600 transition-colors mb-2">
                        {post.title}
                    </h3>
                    
                    <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-2">
                        {post.content}
                    </p>
                    
                    <div className="flex items-center gap-6 mt-4 pt-4 border-t border-slate-100/80">
                        <button 
                            onClick={handleLike}
                            className={`flex items-center gap-1.5 text-sm transition-colors group/btn ${liked ? 'text-rose-500' : 'text-slate-500 hover:text-rose-500'}`}
                        >
                            <div className={`p-1.5 rounded-full transition-colors ${liked ? 'bg-rose-50' : 'group-hover/btn:bg-rose-50'}`}>
                                <Heart className={`w-4 h-4 ${liked ? 'fill-rose-500' : ''}`} />
                            </div>
                            <span className="font-medium">{likesCount}</span>
                        </button>
                        
                        <button 
                            onClick={handleReplyClick}
                            className={`flex items-center gap-1.5 text-sm transition-colors group/btn ${showReplies ? 'text-indigo-500' : 'text-slate-500 hover:text-indigo-500'}`}
                        >
                            <div className={`p-1.5 rounded-full transition-colors ${showReplies ? 'bg-indigo-50' : 'group-hover/btn:bg-indigo-50'}`}>
                                <MessageCircle className={`w-4 h-4 ${showReplies ? 'fill-indigo-500' : ''}`} />
                            </div>
                            <span className="font-medium">{repliesCount}</span>
                        </button>

                        <button 
                            onClick={handleShare}
                            className={`flex items-center gap-1.5 text-sm transition-colors ml-auto group/btn ${copied ? 'text-emerald-600' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            <div className={`p-1.5 rounded-full transition-colors ${copied ? 'bg-emerald-50' : 'group-hover/btn:bg-slate-100'}`}>
                                <Share2 className="w-4 h-4" />
                            </div>
                            <span className="hidden sm:inline font-medium">{copied ? 'Copied!' : 'Share'}</span>
                        </button>
                    </div>

                    {/* Reply Section */}
                    {showReplies && (
                        <motion.div 
                            initial={{ opacity: 0, height: 0 }} 
                            animate={{ opacity: 1, height: 'auto' }} 
                            className="mt-4 pt-4 border-t border-slate-100"
                            onClick={(e) => e.stopPropagation()}
                        >
                            
                            {/* Display submitted comments */}
                            {comments.length > 0 && (
                                <div className="mb-6 space-y-4">
                                    {comments.map((comment) => (
                                        <div key={comment.id} className="flex gap-3 items-start">
                                            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0 text-indigo-600 font-bold text-xs">
                                                {comment.author}
                                            </div>
                                            <div className="flex-1 bg-slate-50 rounded-xl p-3 border border-slate-100">
                                                <div className="flex items-center space-x-2 text-xs mb-1">
                                                    <span className="font-semibold text-slate-900">{comment.author}</span>
                                                    <span className="text-slate-400">•</span>
                                                    <span className="text-slate-500">{comment.time}</span>
                                                </div>
                                                <p className="text-slate-700 text-sm">{comment.content}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            <div className="flex gap-3 items-start">
                                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0 text-indigo-600 font-bold text-xs">
                                    Me
                                </div>
                                <div className="flex-1 flex flex-col items-end gap-2">
                                    <textarea 
                                        value={replyText}
                                        onChange={(e) => setReplyText(e.target.value)}
                                        placeholder="Write a reply..."
                                        className="w-full text-sm border border-slate-200 rounded-xl p-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none"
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
        </motion.div>
    );
};

const CategoryPage = () => {
    const { categoryId } = useParams();
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTag, setActiveTag] = useState('All tags');
    const [sortOrder, setSortOrder] = useState('Latest');
    const [showTagMenu, setShowTagMenu] = useState(false);
    const [showSortMenu, setShowSortMenu] = useState(false);

    const categoryIdNum = parseInt(categoryId, 10);
    const category = forumCategories.find(c => c.id === categoryIdNum) || forumCategories[0];
    
    // Fallback posts if the category doesn't have mock data yet
    const initialPosts = mockPosts[categoryIdNum] || [
        { id: 100, author: 'Admin User', avatar: 'https://i.pravatar.cc/150?u=admin', title: `Welcome to the ${category.title} board!`, content: 'Be the first to start a discussion in this newly created category. Click the "Create New Post" button to get started.', time: 'Just now', likes: 5, replies: 0 }
    ];

    const [categoryPosts, setCategoryPosts] = useState(initialPosts);
    const [isCreatingPost, setIsCreatingPost] = useState(false);
    const [newPostTitle, setNewPostTitle] = useState('');
    const [newPostContent, setNewPostContent] = useState('');

    const Icon = category.icon;

    const handleCreatePost = (e) => {
        e.preventDefault();
        if (!newPostTitle.trim() || !newPostContent.trim()) return;

        const newPost = {
            id: Date.now(),
            author: 'Me', // Fallback local user
            avatar: 'https://i.pravatar.cc/150?u=me',
            title: newPostTitle,
            content: newPostContent,
            time: 'Just now',
            likes: 0,
            replies: 0
        };

        setCategoryPosts([newPost, ...categoryPosts]);
        setIsCreatingPost(false);
        setNewPostTitle('');
        setNewPostContent('');
    };

    // Filter and sort the posts dynamically
    const filteredPosts = categoryPosts
        .filter(post => {
            const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || post.content.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesSearch;
        })
        .sort((a, b) => {
            if (sortOrder === 'Top') return b.likes - a.likes;
            if (sortOrder === 'Oldest') return a.id - b.id; // Mock ordering based on ID
            return b.id - a.id; // Latest mock ordering based on ID
        });

    return (
        <div className="min-h-screen bg-[#F8FAFC] pb-20 font-sans">
            
            {/* Header Area representing the Category */}
            <div className="bg-white border-b border-slate-200 pt-6 pb-8">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    
                    <div className="flex justify-end mb-6">
                        <button 
                            onClick={() => navigate('/forum')}
                            className="flex items-center text-sm font-semibold text-slate-600 bg-white border border-slate-200 rounded-full px-5 py-2 hover:bg-slate-50 hover:text-indigo-600 transition-all shadow-sm group"
                        >
                            <ChevronLeft className="w-4 h-4 mr-1.5 transition-transform group-hover:-translate-x-1" />
                            Back to Forums
                        </button>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                        <div className="flex items-start gap-4">
                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 ${category.bg} ${category.color} shadow-sm border border-slate-100`}>
                                <Icon className="w-8 h-8" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
                                    {category.title}
                                </h1>
                                <p className="text-slate-500 text-base max-w-2xl leading-relaxed">
                                    {category.description}
                                </p>
                            </div>
                        </div>

                        <div className="flex-shrink-0">
                            <button 
                                onClick={() => setIsCreatingPost(true)}
                                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm font-semibold rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm hover:shadow-md transition-all"
                            >
                                <Plus className="w-4 h-4 mr-2" />
                                Create Post
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Controls & Posts List */}
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                
                {/* Search and Sort Toolbar */}
                <div className="flex flex-col sm:flex-row justify-between gap-4 mb-8">
                    <div className="relative flex-1 max-w-md">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Search className="h-4 w-4 text-slate-400" />
                        </div>
                        <input
                            type="text"
                            className="block w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm transition-colors text-sm"
                            placeholder="Search in this category..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    
                    <div className="flex gap-2">
                        {/* Tags Dropdown */}
                        <div className="relative">
                            <button 
                                onClick={() => setShowTagMenu(!showTagMenu)}
                                onBlur={() => setTimeout(() => setShowTagMenu(false), 200)}
                                className="inline-flex items-center justify-center px-4 py-2.5 border border-slate-200 rounded-xl bg-white text-slate-700 hover:bg-slate-50 text-sm font-medium transition-colors shadow-sm"
                            >
                                <Filter className="w-4 h-4 mr-2 text-slate-400" />
                                {activeTag}
                                <ChevronDown className={`w-4 h-4 ml-2 text-slate-400 transition-transform ${showTagMenu ? 'rotate-180' : ''}`} />
                            </button>
                            
                            <AnimatePresence>
                                {showTagMenu && (
                                    <motion.div 
                                        initial={{ opacity: 0, y: 5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 5 }}
                                        className="absolute top-full mt-2 left-0 w-40 bg-white border border-slate-200 rounded-xl shadow-lg z-10 py-2"
                                    >
                                        {['All tags', 'Discussion', 'Help', 'Showcase'].map(tag => (
                                            <button 
                                                key={tag} 
                                                onClick={() => { setActiveTag(tag); setShowTagMenu(false); }}
                                                className={`block w-full text-left px-4 py-2 text-sm transition-colors ${activeTag === tag ? 'bg-indigo-50 text-indigo-700 font-semibold' : 'text-slate-700 hover:bg-slate-50'}`}
                                            >
                                                {tag}
                                            </button>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Sort Dropdown */}
                        <div className="relative">
                            <button 
                                onClick={() => setShowSortMenu(!showSortMenu)}
                                onBlur={() => setTimeout(() => setShowSortMenu(false), 200)}
                                className="inline-flex items-center justify-center px-4 py-2.5 border border-slate-200 rounded-xl bg-white text-slate-700 hover:bg-slate-50 text-sm font-medium transition-colors shadow-sm min-w-32"
                            >
                                {sortOrder}
                                <ChevronDown className={`w-4 h-4 ml-2 text-slate-400 transition-transform ${showSortMenu ? 'rotate-180' : ''}`} />
                            </button>

                            <AnimatePresence>
                                {showSortMenu && (
                                    <motion.div 
                                        initial={{ opacity: 0, y: 5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 5 }}
                                        className="absolute top-full mt-2 right-0 w-40 bg-white border border-slate-200 rounded-xl shadow-lg z-10 py-2"
                                    >
                                        {['Latest', 'Top', 'Oldest'].map(sort => (
                                            <button 
                                                key={sort} 
                                                onClick={() => { setSortOrder(sort); setShowSortMenu(false); }}
                                                className={`block w-full text-left px-4 py-2 text-sm transition-colors ${sortOrder === sort ? 'bg-indigo-50 text-indigo-700 font-semibold' : 'text-slate-700 hover:bg-slate-50'}`}
                                            >
                                                {sort}
                                            </button>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                {/* Posts Feed */}
                <div className="space-y-4">
                    {/* Create Post Form */}
                    <AnimatePresence>
                        {isCreatingPost && (
                            <motion.div 
                                initial={{ opacity: 0, y: -20, height: 0 }}
                                animate={{ opacity: 1, y: 0, height: 'auto' }}
                                exit={{ opacity: 0, y: -20, height: 0 }}
                                className="bg-white rounded-2xl p-6 border border-indigo-200 shadow-md mb-6 overflow-hidden relative"
                            >
                                <button 
                                    onClick={() => setIsCreatingPost(false)}
                                    className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-100 transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                                
                                <h3 className="text-lg font-bold text-slate-800 mb-4">Create a New Post</h3>
                                
                                <form onSubmit={handleCreatePost}>
                                    <div className="mb-4">
                                        <label htmlFor="title" className="block text-sm font-medium text-slate-700 mb-1">Title</label>
                                        <input 
                                            type="text" 
                                            id="title"
                                            value={newPostTitle}
                                            onChange={(e) => setNewPostTitle(e.target.value)}
                                            placeholder="What's this discussion about?"
                                            className="w-full text-sm border border-slate-200 rounded-xl p-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                                            autoFocus
                                            required
                                        />
                                    </div>
                                    
                                    <div className="mb-5">
                                        <label htmlFor="content" className="block text-sm font-medium text-slate-700 mb-1">Content</label>
                                        <textarea 
                                            id="content"
                                            value={newPostContent}
                                            onChange={(e) => setNewPostContent(e.target.value)}
                                            placeholder="Write the details here..."
                                            className="w-full text-sm border border-slate-200 rounded-xl p-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none"
                                            rows="4"
                                            required
                                        ></textarea>
                                    </div>
                                    
                                    <div className="flex justify-end gap-3">
                                        <button 
                                            type="button"
                                            onClick={() => setIsCreatingPost(false)}
                                            className="px-5 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
                                        >
                                            Cancel
                                        </button>
                                        <button 
                                            type="submit"
                                            disabled={!newPostTitle.trim() || !newPostContent.trim()}
                                            className="px-5 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
                                        >
                                            Post
                                        </button>
                                    </div>
                                </form>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {filteredPosts.length > 0 ? (
                        filteredPosts.map((post, index) => (
                            <PostCard key={post.id} post={post} index={index} />
                        ))
                    ) : (
                        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200/60 shadow-sm">
                            <h3 className="text-lg font-medium text-slate-900 mb-2">No posts found</h3>
                            <p className="text-slate-500">We couldn't find anything matching your search query.</p>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default CategoryPage;
