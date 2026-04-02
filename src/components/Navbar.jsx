import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { FaBookOpen, FaStore, FaPenNib, FaUpload, FaUsers, FaBars, FaTimes, FaUserCircle, FaChevronDown, FaSignOutAlt, FaSun, FaMoon, FaGlobe } from "react-icons/fa";
import { logout } from "../Sign.js";
import { useTheme } from "../utils/ThemeContext";
import { useLanguage } from "../utils/LanguageContext";

/*NAV DATA*/
const navGroups = [
  {
    label: "About",
    links: [
      { name: "Our Mission", path: "/mission", icon: <FaUsers /> },
      { name: "Our Story", path: "/story", icon: <FaBookOpen /> },
      { name: "Our Publisher", path: "/publisher", icon: <FaUsers /> },
    ],
  },
  {
    label: "Learning",
    links: [
      { name: "Introduction to Writing", path: "/introduction-to-writing", icon: <FaPenNib /> },
      { name: "Introduction to Storytelling", path: "/introduction-to-storytelling", icon: <FaBookOpen /> },
      { name: "Writing Fundamentals", path: "/writing-fundamentals", icon: <FaPenNib /> },
      { name: "The Writing Process", path: "/the-writing-process", icon: <FaPenNib /> },
      { name: "Story Structure & Elements", path: "/story-structure-and-elements", icon: <FaBookOpen /> },
      { name: "Book Composition Guide", path: "/book-composition-guide", icon: <FaBookOpen /> },
      { name: "English Grammar Essentials", path: "/english-grammar-essentials", icon: <FaPenNib /> },
      { name: "Professional Writing Tips", path: "/professional-writing-tips", icon: <FaPenNib /> },
      { name: "Legendary Authors & Writers", path: "/legendary-authors-and-writers", icon: <FaUsers /> },
    ],
  },
  {
    label: "Writing Space",
    links: [
      { name: "Creative Book", path: "/book-studio", icon: <FaPenNib /> },
      { name: "Young Writer Pad", path: "/writer-pad", icon: <FaPenNib /> },
      { name: "Illustration Board", path: "/illustration-board", icon: <FaPenNib /> },
      
    ],
  },
  {
    label: "Publishing",
    links: [
      { name: "How to Publish", path: "/how-to-publish", icon: <FaUpload /> },
      { name: "Copyright Guide", path: "/copyright-guide", icon: <FaBookOpen /> },
      { name: "Book Pricing Guide", path: "/book-pricing-guide", icon: <FaStore /> },
      { name: "Publish Your Book", path: "/publish", icon: <FaUpload /> },
    ],
  },
  {
    label: "Books",
    links: [
      { name: "Book Marketplace", path: "/marketplace", icon: <FaStore /> },
      { name: "New Books", path: "/new-books", icon: <FaBookOpen /> },
    ],
  },
  {
    label: "Our Authors",
    links: [
      { name: "Top Authors", path: "/authors", icon: <FaUsers /> },
      { name: "Student Authors", path: "/student-authors", icon: <FaUsers /> },
      { name: "Author Profiles", path: "/author-profiles", icon: <FaUserCircle /> },
    ],
  },
  {
    label: "Community",
    links: [
      { name: "Writing Challenges", path: "/challenges", icon: <FaPenNib /> }, 
      { name: "Events", path: "/events", icon: <FaUsers /> },
      { name: "Discussion Forum", path: "/forum", icon: <FaUsers /> },
    ],
  },
];

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoggedIn } = useSelector((state) => state.auth);
  const { theme, toggleTheme } = useTheme();
  const { currentLang, changeLanguage, t, LANGUAGES } = useLanguage();
  const location = useLocation();
  const [dropdown, setDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const isHome = location.pathname === "/";
  const hoverTimerRef = useRef(null);
  const langTimerRef = useRef(null);

  useEffect(() => {
    setDropdown(null);
    setMobileOpen(false);
  }, [location.pathname]);

  const handleMouseEnter = (label) => {
    clearTimeout(hoverTimerRef.current);
    setDropdown(label);
  };

  const handleMouseLeave = () => {
    hoverTimerRef.current = setTimeout(() => setDropdown(null), 100);
  };

  const handleLangMouseEnter = () => {
    clearTimeout(langTimerRef.current);
    setLangDropdownOpen(true);
  };

  const handleLangMouseLeave = () => {
    langTimerRef.current = setTimeout(() => setLangDropdownOpen(false), 100);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/signin");
  };

  return (
    <header className={`w-full font-['Nunito'] sticky top-0 left-0 right-0 z-[1000] border-b transition-colors duration-300 ${isHome ? (theme === 'dark' ? "bg-slate-900 border-slate-800" : "bg-[#f1f3ff] border-transparent") : (theme === 'dark' ? "bg-slate-950 border-slate-800" : "bg-white border-slate-200 shadow-sm")}`}>

      {/* ── TOP NAV STRIP ─────────────────────────────────────────── */}
      <div className={`h-[70px] sm:h-[80px] flex items-center transition-all duration-300`}>
        <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">

         {/* LOGO */}
<Link to="/" className="flex items-center shrink-0 group">

  <div className="flex flex-col items-end">
    <span className="text-[16px] sm:text-[24px] font-[900] text-indigo-600 tracking-tighter leading-none transform group-hover:-translate-x-1 transition-transform">
      {t("Nation's")}
    </span>
  </div>

  <div className="mx-1 sm:mx-2 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 drop-shadow-sm">
    <img
      src="/icon.png"
      alt="Icon"
      className="w-[30px] h-[30px] sm:w-[45px] sm:h-[45px] object-contain"
    />
  </div>

  {/* RIGHT TEXT COLUMN */}
  <div className="flex flex-col">

    <span className={`text-[16px] sm:text-[24px] font-[900] tracking-tighter leading-none transform group-hover:translate-x-1 transition-transform ${theme === 'dark' ? "text-slate-100" : "text-slate-900"}`}>
      {t("Young Authors")}
    </span>

   {/* POWERED BY VISDOM WAVES */}
    <div className="flex items-center gap-2 mt-[4px]">

      <span className="text-[11px] font-bold text-slate-500">
        {t("Powered by")}
      </span>

      <img
        src="/vlogo.jpeg"
        alt="Visdom Waves"
        className="w-[18px] h-[18px] object-contain"
      />

      <span className={`text-[11px] font-[900] tracking-tight ${theme === 'dark' ? "text-indigo-400" : "text-indigo-600"}`}>
        {t("Visdom Waves")}
      </span>

    </div>

      </div>

    </Link>

          {/* CENTER LINKS (Desktop) */}
          <div className="hidden xl:flex items-center gap-4 flex-1 justify-center">
            <Link to="/" className={`text-[13px] font-[700] py-2 px-2 transition-colors ${
              location.pathname === "/" ? "text-indigo-600" : (theme === 'dark' ? "text-slate-400 hover:text-white" : "text-slate-600 hover:text-slate-900")
            }`}>{t("Home")}</Link>
            {navGroups.map((group) => (
              <div key={group.label} className="relative" onMouseEnter={() => handleMouseEnter(group.label)} onMouseLeave={handleMouseLeave}>
                <button className={`text-[13px] font-[700] py-2 px-2 cursor-pointer transition-colors flex items-center gap-1 ${
                  dropdown === group.label ? "text-indigo-600" : (theme === 'dark' ? "text-slate-400 hover:text-white" : "text-slate-600 hover:text-slate-900")
                }`}>
                  {t(group.label)}
                  <FaChevronDown className={`text-[8px] transition-transform ${dropdown === group.label ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {dropdown === group.label && (
                    <motion.div 
                      className={`absolute top-full left-1/2 -translate-x-1/2 mt-1 min-w-[200px] rounded-xl shadow-2xl border p-2 z-[1001] ${theme === 'dark' ? "bg-slate-900 border-slate-700 shadow-none" : "bg-white border-slate-100"}`} 
                      initial={{ opacity: 0, y: 10 }} 
                      animate={{ opacity: 1, y: 0 }} 
                      exit={{ opacity: 0, y: 5 }}
                    >
                      {group.links.map((link) => (
                        <Link key={link.name} to={link.path} className={`flex items-center gap-3 px-3 py-2 text-[13px] font-[600] rounded-lg transition-colors ${
                          theme === 'dark' ? "text-slate-400 hover:bg-slate-800 hover:text-indigo-400" : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
                        }`}>
                          <span className="opacity-50">{link.icon}</span>
                          <span className="whitespace-nowrap">{t(link.name)}</span>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* RIGHT ACCOUNT */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* LANGUAGE TRANSLATE DROPDOWN */}
            <div 
              className="relative hidden sm:block" 
              onMouseEnter={handleLangMouseEnter} 
              onMouseLeave={handleLangMouseLeave}
            >
              <button
                className={`p-2.5 rounded-xl transition-all duration-300 flex items-center gap-2 ${
                  theme === "dark"
                    ? "bg-slate-800 text-indigo-400 hover:bg-slate-700 border border-slate-700"
                    : "bg-indigo-50 text-indigo-600 hover:bg-indigo-100 border border-indigo-100"
                }`}
                title="Change Language"
              >
                <FaGlobe className="text-sm" />
                <span className="text-[12px] font-bold hidden xl:block">{currentLang}</span>
                <FaChevronDown className={`text-[8px] transition-transform ${langDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {langDropdownOpen && (
                  <motion.div
                    className={`absolute top-full right-0 mt-1 min-w-[140px] rounded-xl shadow-2xl border p-2 z-[1001] ${
                      theme === 'dark' ? "bg-slate-900 border-slate-700 shadow-none" : "bg-white border-slate-100"
                    }`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                  >
                    {LANGUAGES.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          changeLanguage(lang.code);
                          setLangDropdownOpen(false);
                        }}
                        className={`w-full text-left flex items-center justify-between px-3 py-2 text-[13px] font-[600] rounded-lg transition-colors ${
                          currentLang === lang.code
                            ? (theme === 'dark' ? "bg-indigo-500/10 text-indigo-400" : "bg-indigo-50 text-indigo-600")
                            : (theme === 'dark' ? "text-slate-400 hover:bg-slate-800 hover:text-indigo-400" : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-600")
                        }`}
                      >
                        {lang.name}
                        <span className="text-[10px] uppercase opacity-50">{lang.code}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {isLoggedIn ? (
              <div className="flex items-center gap-2 sm:gap-4">
                <Link to="/account" className="flex items-center gap-2 group transition-all shrink-0">
                  <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all shadow-sm border ${
                    theme === 'dark' ? "bg-slate-800 text-indigo-400 border-slate-700 group-hover:bg-indigo-600 group-hover:text-white" : "bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white"
                  }`}>
                    <FaUserCircle className="text-lg sm:text-xl" />
                  </div>
                  <span className={`hidden lg:block text-[13px] font-black transition-colors ${
                    theme === 'dark' ? "text-slate-300 group-hover:text-indigo-400" : "text-slate-700 group-hover:text-indigo-600"
                  }`}>{t("")}</span>
                </Link>
                <button onClick={handleLogout} className="text-slate-400 hover:text-red-500 transition-colors p-2" title="Logout">
                  <FaSignOutAlt className="text-lg" />
                </button>
              </div>
            ) : (
              <Link to="/signin" className="px-4 sm:px-6 py-2 bg-indigo-600 text-white text-[12px] sm:text-sm font-black rounded-xl hover:bg-slate-900 transition-all shadow-lg flex items-center gap-2 whitespace-nowrap">
                <FaUserCircle className="text-base sm:text-lg" />
              </Link>
            )}
            
            {/* THEME TOGGLE */}
            <button
              onClick={toggleTheme}
              className={`p-2.5 rounded-xl transition-all duration-300 ${
                theme === "dark"
                  ? "bg-slate-800 text-yellow-400 hover:bg-slate-700 border border-slate-700"
                  : "bg-amber-50 text-amber-600 hover:bg-amber-100 border border-amber-100"
              }`}
              title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
            >
              {theme === "light" ? <FaMoon className="text-sm" /> : <FaSun className="text-sm" />}
            </button>

            <button onClick={() => setMobileOpen(true)} className={`xl:hidden p-2 text-xl sm:text-2xl rounded-lg transition-all ${
              theme === 'dark' ? "text-slate-400 hover:text-indigo-400 hover:bg-slate-800" : "text-slate-600 hover:text-indigo-600 hover:bg-indigo-50"
            }`}>
              <FaBars />
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[2000]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)} />
            <motion.div className={`fixed top-0 right-0 bottom-0 w-full max-w-[320px] z-[2001] p-6 sm:p-8 shadow-2xl flex flex-col ${theme === 'dark' ? "bg-slate-900 border-l border-slate-800" : "bg-white"}`} initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}>
              <div className="flex justify-between items-center mb-10">
                <div className="flex items-center">
                  <img src="/icon.png" alt="Icon" className="w-[35px] h-[35px] mr-2" />
                  <div className="flex flex-col">
                    <span className="font-[900] text-indigo-600 text-[16px]">{t("Nation's")}</span>
                    <span className={`font-[900] text-[16px] ${theme === 'dark' ? "text-slate-100" : "text-slate-900"}`}>{t("Young Authors")}</span>
                  </div>
                </div>
                <button onClick={() => setMobileOpen(false)} className={`p-2 rounded-lg transition-all ${theme === 'dark' ? "text-slate-500 hover:bg-slate-800" : "text-slate-400 hover:bg-indigo-50"}`}><FaTimes className="text-xl" /></button>
              </div>

              <div className={`flex-1 overflow-y-auto pr-2 space-y-6 custom-scrollbar ${theme === 'dark' ? 'dark-scrollbar' : ''}`}>
                <Link to="/" onClick={() => setMobileOpen(false)} className={`block text-lg font-[800] ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>{t("Home")}</Link>
                {navGroups.map((group) => (
                  <div key={group.label} className="space-y-3">
                    <h3 className={`text-[10px] font-[900] uppercase tracking-widest ${theme === 'dark' ? "text-slate-500" : "text-slate-400"}`}>{t(group.label)}</h3>
                    <div className="grid gap-1">
                      {group.links.map((link) => (
                        <Link key={link.name} to={link.path} onClick={() => setMobileOpen(false)} className={`flex items-center gap-3 py-2 text-[15px] font-[700] transition-colors ${
                          location.pathname === link.path ? "text-indigo-600" : (theme === 'dark' ? "text-slate-400 hover:text-white" : "text-slate-600 hover:text-slate-900")
                        }`}>
                          <span className={`${theme === 'dark' ? "text-slate-700" : "text-slate-300"}`}>{link.icon}</span>
                          {t(link.name)}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className={`mt-6 pt-6 border-t ${theme === 'dark' ? "border-slate-800" : "border-slate-100"}`}>
                <h3 className={`text-[10px] font-[900] uppercase tracking-widest mb-3 ${theme === 'dark' ? "text-slate-500" : "text-slate-400"}`}>{t("Language")}</h3>
                <div className="flex flex-wrap gap-2">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => changeLanguage(lang.code)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        currentLang === lang.code
                            ? "bg-indigo-600 text-white shadow-md"
                            : (theme === 'dark' ? "bg-slate-800 text-slate-400 hover:text-slate-200" : "bg-slate-100 text-slate-600 hover:bg-slate-200")
                      }`}
                    >
                        {lang.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className={`mt-auto pt-6 border-t flex flex-col gap-3 ${theme === 'dark' ? "border-slate-800" : "border-slate-100"}`}>
                {isLoggedIn ? (
                  <>
                    <Link to="/account" onClick={() => setMobileOpen(false)} className="flex items-center justify-center gap-2 w-full bg-indigo-600 py-4 rounded-xl text-white font-black shadow-lg">
                      <FaUserCircle className="text-xl" /> {t("My Account")}
                    </Link>
                    <button onClick={handleLogout} className={`flex items-center justify-center gap-2 w-full py-4 rounded-xl font-bold border ${
                      theme === 'dark' ? "bg-red-500/10 text-red-500 border-red-500/20" : "bg-red-50 text-red-600 border-red-100"
                    }`}>
                      <FaSignOutAlt className="text-xl" /> {t("Logout")}
                    </button>
                  </>
                ) : (
                  <Link to="/signin" onClick={() => setMobileOpen(false)} className="flex items-center justify-center gap-2 w-full bg-indigo-600 py-4 rounded-xl text-white font-black shadow-lg">
                    <FaUserCircle className="text-xl" /> {t("Sign In")}
                  </Link>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
        .dark-scrollbar::-webkit-scrollbar-thumb { background: #334155; }
      `}</style>
    </header>
  );
};

export default Navbar;