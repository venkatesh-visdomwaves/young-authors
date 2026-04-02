import React from "react";
import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaTwitter,
  FaFacebookF,
  FaYoutube,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { useTheme } from "../utils/ThemeContext";
import { useLanguage } from "../utils/LanguageContext";

const Footer = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "About Us",
      links: [
        { name: "Home", path: "/" },
        { name: "Our Mission", path: "/mission" },
        { name: "Our Story", path: "/story" },
        { name: "Our Publisher", path: "/publisher" },
      ],
    },
    {
      title: "Learning Hub",
      links: [
        { name: "Writing Basics", path: "/writing-basics" },
        { name: "Writing Stages", path: "/writing-stages" },
        { name: "Story Structure", path: "/story-structure" },
        { name: "Grammar Guide", path: "/grammar-guide" },
        { name: "Famous Authors", path: "/famous-authors" },
      ],
    },
    {
      title: "Creative Tools",
      links: [
        { name: "Young Writer's Pad", path: "/writer-pad" },
        { name: "Idea Notebook", path: "/idea-notebook" },
        { name: "Story Creator", path: "/story-creator" },
        { name: "Illustration Board", path: "/illustration-board" },
        { name: "Create Book", path: "/create-book" },
      ],
    },
    {
      title: "Publishing",
      links: [
        { name: "How to Publish", path: "/how-to-publish" },
        { name: "Publish Your Book", path: "/publish" },
        { name: "Copyright Guide", path: "/copyright-guide" },
        { name: "Pricing Guide", path: "/book-pricing-guide" },
      ],
    },
    {
      title: "Marketplace",
      links: [
        { name: "Book Store", path: "/marketplace" },
        { name: "New Arrivals", path: "/new-books" },
        { name: "Top Rated", path: "/top-rated-books" },
        { name: "Categories", path: "/book-categories" },
      ],
    },
    {
      title: "Community",
      links: [
        { name: "Student Authors", path: "/student-authors" },
        { name: "Top Authors", path: "/top-authors" },
        { name: "Challenges", path: "/challenges" },
        { name: "Competitions", path: "/competitions" },
        { name: "Forum", path: "/forum" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "Privacy Policy", path: "/privacy" },
        { name: "Terms of Service", path: "/terms" },
        { name: "Contact Us", path: "/contact" },
        { name: "FAQ", path: "/faq" },
      ],
    },
  ];

  return (
    <footer className={`w-full font-['Nunito'] relative pt-10 pb-6 overflow-hidden border-t transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950 text-slate-100 border-slate-800" : "bg-slate-50 text-slate-900 border-slate-200"}`}>
      <div className="max-w-[1450px] mx-auto px-6 relative z-10">
        <div className={`flex flex-col lg:flex-row items-start justify-between gap-12 border-b pb-10 ${theme === 'dark' ? "border-slate-800" : "border-slate-100"}`}>

          {/* BRAND AREA - Minimalist */}
          <div className="lg:w-1/3 space-y-4">
            <Link to="/" className="inline-flex items-center group">
              <div className="mr-3 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 drop-shadow-sm">
                <img src="/icon.png" alt="Icon" className="w-11 h-11 object-contain" />
              </div>
              <div className="flex flex-col justify-center gap-0.5">
                <span className="text-[20px] font-[900] text-indigo-600 tracking-tighter leading-none">{t("Nation's")}</span>
                <span className={`text-[20px] font-[900] tracking-tighter leading-none ${theme === 'dark' ? "text-slate-100" : "text-slate-900"}`}>{t("Young Authors")}</span>
              </div>
            </Link>
            <p className={`text-[13px] font-bold italic leading-relaxed max-w-[240px] ${theme === 'dark' ? "text-slate-500" : "text-slate-400"}`}>
              {t("Empowering small voices, one story at a time. The premiere home for young literary talent.")}
            </p>
            {/* POWERED BY VISDOM WAVES - Premium Highlight */}
            <div className={`flex items-center gap-3 mt-6 p-2.5 pr-5 rounded-full border transition-all group w-fit ${
                theme === 'dark' 
                ? "bg-indigo-500/10 border-indigo-500/20 hover:bg-indigo-500/20 hover:border-indigo-500/40 shadow-none" 
                : "bg-white border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-100"
            }`}>
              <span className={`text-[11px] font-bold whitespace-nowrap ${theme === 'dark' ? "text-slate-600" : "text-slate-500"}`}>
                {t("Powered by")}
              </span>

              <div className="relative flex items-center justify-center">
                  <img
                    src="/vlogo.jpeg"
                    alt="Visdom Waves"
                    className={`w-5 h-5 object-contain rounded-full border shadow-sm group-hover:scale-110 transition-transform duration-300 ${theme === 'dark' ? "border-slate-700" : "border-white/20"}`}
                  />
                  <div className={`absolute inset-0 rounded-full blur-[4px] animate-pulse group-hover:animate-none opacity-50 ${theme === 'dark' ? "bg-indigo-600/30" : "bg-indigo-300"}`} />
              </div>

              <span className={`text-[11px] font-[900] tracking-tight transition-colors whitespace-nowrap ${
                  theme === 'dark' ? "text-indigo-400 group-hover:text-indigo-300" : "text-indigo-600 group-hover:text-indigo-700"
              }`}>
                Visdom Waves
              </span>
            </div>

            <div className="flex gap-4 pt-2">
              {[<FaInstagram />, <FaTwitter />, <FaFacebookF />, <FaYoutube />].map((icon, i) => (
                <a key={i} href="#" className={`transition-colors text-xl ${theme === 'dark' ? "text-slate-600 hover:text-indigo-400" : "text-slate-400 hover:text-indigo-600"}`}>{icon}</a>
              ))}
            </div>
          </div>

          {/* GRID OF LINKS - Expanded Row */}
          <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-10">
            {footerSections.slice(0, 6).map((section) => (
              <div key={section.title} className="space-y-4">
                <h4 className="text-indigo-600 font-black text-[11px] uppercase tracking-widest">{t(section.title)}</h4>
                <ul className="space-y-2.5">
                  {section.links.slice(0, 4).map((link) => (
                    <li key={link.name}>
                      <Link to={link.path} className={`transition-colors font-bold text-[13px] ${theme === 'dark' ? "text-slate-500 hover:text-indigo-400" : "text-slate-500 hover:text-indigo-600"}`}>
                        {t(link.name)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* BOTTOM STRIP - Clean & Single Line */}
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-6 text-[11px] font-black uppercase tracking-widest text-slate-500">
            <span className="flex items-center gap-2"><FaEnvelope className="text-indigo-600" /> hello@nya.com</span>
            <span className="flex items-center gap-2"><FaMapMarkerAlt className="text-indigo-600" /> Hyderabad</span>
          </div>
          <p className={`font-bold text-[11px] tracking-widest uppercase ${theme === 'dark' ? "text-slate-700" : "text-slate-300"}`}>
            © {currentYear} {t("Nation's")} {t("Young Authors")}.
          </p>
          <div className="flex gap-4">
            <Link to="/privacy" className={`text-[10px] font-black uppercase transition-colors ${theme === 'dark' ? "text-slate-700 hover:text-slate-400" : "text-slate-300 hover:text-slate-900"}`}>{t("Privacy")}</Link>
            <Link to="/terms" className={`text-[10px] font-black uppercase transition-colors ${theme === 'dark' ? "text-slate-700 hover:text-slate-400" : "text-slate-300 hover:text-slate-900"}`}>{t("Terms")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;