import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Star,
} from "lucide-react";
import YoungAuthorsHero from "./YoungAuthorsHero";
import { useTheme } from "../../utils/ThemeContext";
import { useLanguage } from "../../utils/LanguageContext";

//HOW IT WORKS IMAGES (Using generated images where available, else high-quality placeholders)
const stepImages = [
  "https://i.pinimg.com/736x/34/df/cb/34dfcbbf4c4a8d031e949dcc2ce596a7.jpg", // Learn Writing
  "https://i.pinimg.com/736x/f8/9a/04/f89a043bd9384d722d9668bd11e2046a.jpg", // Write Stories
  "https://i.pinimg.com/736x/3e/70/cf/3e70cfa391a86ce4e228b2b158c72932.jpg", // Create Book
  "https://i.pinimg.com/736x/ed/56/0d/ed560d41316311054872c896af0e82ad.jpg", // Publish Book
  "https://i.pinimg.com/1200x/9b/07/b1/9b07b1c006d4ebd4c3e1a618f6afe471.jpg", // Sell Book
];

// WRITING TOOLS IMAGES (Round circle images)
const toolImages = [
  "https://i.pinimg.com/736x/04/3b/9a/043b9a0af72a6011fcbe0dd6642596a8.jpg", // Writing Pad
  "https://i.pinimg.com/736x/87/1c/fb/871cfb9b2be5dd9745da7b524bf8f6b1.jpg", 
];

const Home = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();

  const steps = [
    {
      num: "1",
      title: t("How To Learn Writing Skills"),
      desc: t("Master the basics of storytelling and grammar."),
      img: stepImages[0],
    },
    {
      num: "2",
      title: "How To Write Your Stories",
      desc: "Use our interactive pad to draft your ideas.",
      img: stepImages[1],
    },
    {
      num: "3",
      title: "How To Publish Your Book",
      desc: "Get ISBN and publish globally.",
      img: stepImages[3],
    },
    {
      num: "4",
      title: "How To Sell Your Book",
      desc: "Earn commissions as a young author.",
      img: stepImages[4],
    },
  ];

  const tools = [
    { name: "Writing Pad", img: toolImages[0], bg: theme === 'dark' ? "bg-indigo-500/10" : "bg-indigo-50/50", border: "group-hover:border-indigo-400" },
    { name: "Cover Designer", img: toolImages[1], bg: theme === 'dark' ? "bg-blue-500/10" : "bg-blue-50/50", border: "group-hover:border-blue-400" },
  ];

  const categories = [
    { name: "Adventure", img: "https://i.pinimg.com/1200x/12/e9/93/12e993b57d74621b837f964d269978b8.jpg" },
    { name: "Fantasy", img: "https://i.pinimg.com/736x/07/5f/61/075f61df4ebd4921751f6acb28e3030f.jpg" },
    { name: "Mystery", img: "https://i.pinimg.com/736x/35/71/3a/35713adb9a005c9e0bc28076276e4ed6.jpg" },
    { name: "Science", img: "https://i.pinimg.com/736x/56/a3/60/56a360577dcc4cb451af9044ac9182b1.jpg" },
    { name: "History", img: "https://i.pinimg.com/736x/5c/d2/fc/5cd2fc7e0ef57af13cb895115755fb4d.jpg" },
    { name: "Moral Stories", img: "https://i.pinimg.com/736x/4b/37/ba/4b37ba010bf2afe09b8d27a8e34ae855.jpg" },
    { name: "Poetry", img: "https://i.pinimg.com/736x/08/a9/57/08a95716695ac7bd4b0b97a092aee566.jpg" },
    { name: "Comics", img: "https://images.unsplash.com/photo-1588497859490-85d1c17db96d?auto=format&fit=crop&q=80&w=400" },
  ];


  const studentAuthors = [
    {
      name: "Aisha R.",
      bio: "12-year-old fantasy lover.",
      books: 3,
      rating: "4.9",
      photo: "https://i.pinimg.com/1200x/4e/ea/5b/4eea5bbe8398919177710c4daee22909.jpg",
    },
    {
      name: "Rahul T.",
      bio: "Science Fiction enthusiast.",
      books: 2,
      rating: "4.8",
      photo: "https://i.pinimg.com/736x/f2/19/94/f2199421fba96a19a66384348b4a39d1.jpg",
    },
    {
      name: "Priya M.",
      bio: "Loves writing mystery novels.",
      books: 5,
      rating: "5.0",
      photo: "https://i.pinimg.com/736x/fd/b1/ad/fdb1ad6b09f61bc7bfafa2c583c5f742.jpg",
    },
    {
      name: "Sam S.",
      bio: "Comic book artist and writer.",
      books: 1,
      rating: "4.7",
      photo: "https://i.pinimg.com/1200x/92/97/8d/92978dbc0f7be1b42f3106ec80af1522.jpg",
    },
    {
      name: "Zara K.",
      bio: "Historical fiction writer.",
      books: 4,
      rating: "4.9",
      photo: "https://i.pinimg.com/736x/9d/a0/a4/9da0a44ba9238ee07c14db531e1242db.jpg",
    },
    {
      name: "Arjun P.",
      bio: "Adventure story specialist.",
      books: 6,
      rating: "4.8",
      photo: "https://i.pinimg.com/1200x/ac/f1/f8/acf1f82d16b79ebc28f685142c043214.jpg",
    },
    {
      name: "Mira L.",
      bio: "Nature and poetry lover.",
      books: 2,
      rating: "5.0",
      photo: "https://i.pinimg.com/736x/5f/3f/00/5f3f00f3602fbfd2bb1a33dde6461856.jpg",
    },
  ];

  // For automatic scrolling, we'll double the authors array to create a seamless loop
  const famousAuthors = [
    // International Authors
    {
      name: "Enid Blyton",
      books: "Famous Five, Secret Seven",
      photo: "https://i.pinimg.com/736x/06/24/d0/0624d0d57a89825a0d63fa43b6591fab.jpg",
      bg: "bg-indigo-50/50",
      border: "group-hover:border-indigo-400"
    },
    {
      name: "Roald Dahl",
      books: "Matilda, Charlie and the Chocolate Factory",
      photo: "https://i.pinimg.com/736x/0c/6b/e0/0c6be09a326f3dfc51280c32893cc053.jpg",
      bg: "bg-blue-50/50",
      border: "group-hover:border-blue-400"
    },
    {
      name: "J.K. Rowling",
      books: "Harry Potter Series",
      photo: "https://i.pinimg.com/736x/b0/4d/98/b04d98db323f369a072b8b9d739dd3e2.jpg",
      bg: "bg-indigo-50/50",
      border: "group-hover:border-indigo-400"
    },
    {
      name: "Ruskin Bond",
      books: "The Blue Umbrella, Room on the Roof",
      photo: "https://i.pinimg.com/1200x/37/6c/98/376c98f2ba9ede5d8cb02817eaf1f683.jpg",
      bg: "bg-blue-50/50",
      border: "group-hover:border-blue-400"
    },

    // Indian Authors
    {
      name: "R.K. Narayan",
      books: "Malgudi Days, The Guide",
      photo: "https://litfind.bookscape.com/wp-content/uploads/2024/10/The-FT-Life-And-Legacy-Of-RK-Narayan_.jpg",
      bg: "bg-sky-50/50",
      border: "group-hover:border-sky-400"
    },



    // Telugu Authors
    {
      name: "Kavi Samrat Viswanatha Satyanarayana",
      books: "Veyipadagalu, Kinerasani Patalu",
      photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJe-o539hR1isOf5Bh5ecJC2RhgvrHguTvHA&s",
      bg: "bg-indigo-50/50",
      border: "group-hover:border-indigo-400"
    },
    {
      name: "Sri Sri (Srirangam Srinivasa Rao)",
      books: "Maha Prasthanam, Prajavani Kavitalu",
      photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQ6n8_Br5ErDL-uMsgZEDqqBl-hzccZI-zBA&s",
      bg: "bg-blue-50/50",
      border: "group-hover:border-blue-400"
    },
    {
      name: "Chalam (Gudipati Venkata Chalam)",
      books: "Maidanam, Jeevana Chaitra",
      photo: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1322420506i/13117833.jpg",
      bg: "bg-indigo-50/50",
      border: "group-hover:border-indigo-400"
    },

  ];


  const bestsellerBooks = [
    {
      id: 1,
      title: "The Hidden Magic",
      author: "Aisha Rahman",
      category: "Fantasy",
      price: "₹250",
      rating: "4.9",
      sales: 1240,
      stock: 45,
      cover: "https://i.pinimg.com/1200x/f0/8b/00/f08b00c29882fe33d87159222a33e31a.jpg",
    },
    {
      id: 2,
      title: "Space Explorers",
      author: "Rahul Tyagi",
      category: "Science",
      price: "₹200",
      rating: "4.8",
      sales: 850,
      stock: 12,
      cover: "https://i.pinimg.com/736x/9e/01/c7/9e01c78a4fbef612a36bc4a6c28bc530.jpg",
    },
    {
      id: 3,
      title: "Mystery of Old Clock",
      author: "Priya Mishra",
      category: "Mystery",
      price: "₹300",
      rating: "5.0",
      sales: 2100,
      stock: 0,
      cover: "https://i.pinimg.com/736x/83/96/5f/83965f420ca4def1a897f0723557eab6.jpg",
    },
    {
      id: 4,
      title: "The Talking Tree",
      author: "Sam Shive",
      category: "Adventure",
      price: "₹180",
      rating: "4.7",
      sales: 540,
      stock: 88,
      cover: "https://i.pinimg.com/736x/98/22/1f/98221ffb5a6cc2267fdce946543d4906.jpg",
    },
  ];

  const storyPlatforms = [
    {
      id: "indian-army",
      title: "Indian Army Stories",
      desc: "Stories about bravery, patriotism, and sacrifice.",
      tags: ["🇮🇳 Courage", "🪖 Sacrifice", "🎖️ Heroes"],
      subSections: [
        { name: "War Heroes", img: "https://i.pinimg.com/736x/f4/74/2a/f4742ad8a3932fc691899f03e48bd777.jpg", desc: "The Brave Soldier - Heroes of Kargil" },
        { name: "Patriotism", img: "https://i.pinimg.com/736x/4e/70/81/4e70813fb7034e84196c0098dca4b0ea.jpg", desc: "The Border Guardian - Love for Nation" },
        { name: "Rescue Missions", img: "https://i.pinimg.com/736x/84/b2/6c/84b26ca6159b093e2a496cac300aa5d6.jpg", desc: "Mission Himalaya - Saving Lives" }
      ]
    },
    {
      id: "telugu-stories",
      title: "Telugu Stories",
      desc: "Famous Telugu folklore and wisdom stories.",
      tags: ["📜 Lore", "💡 Wisdom", "👩‍🌾 Folklore"],
      subSections: [
        { name: "Tenali Rama", img: "https://i.pinimg.com/736x/47/29/06/472906853e656932f0a899c5e76d09a4.jpg", desc: "Tenali Rama Kathalu - Wit and Humor" },
        { name: "Village Stories", img: "https://i.pinimg.com/1200x/50/ea/2d/50ea2d43712f1cb2b46086ba5868a5f1.jpg", desc: "The Clever Farmer - Village Wisdom" },
        { name: "Moral Stories", img: "https://i.pinimg.com/1200x/1a/34/d1/1a34d11d4398512fd75705ff16e7fd7f.jpg", desc: "The Honest Carpenter - Life Lessons" }
      ]
    },
    {
      id: "indian-stories",
      title: "Indian Moral Stories",
      desc: "Classic Indian stories with life lessons.",
      tags: ["🐒 Animals", "👑 Royalty", "🐘 Wisdom"],
      subSections: [
        { name: "Panchatantra", img: "https://i.pinimg.com/736x/93/0c/ca/930cca59d0eafbf9305d20e087a6b272.jpg", desc: "Animal Fables of Panchatantra" },
        { name: "Akbar Birbal", img: "https://i.pinimg.com/1200x/c4/01/93/c40193ec7bd29e55b097553c0f1f5efe.jpg", desc: "Witty Tales of Akbar and Birbal" },
        { name: "Wisdom Stories", img: "https://i.pinimg.com/736x/f9/4b/6e/f94b6ec4045e2282ae86d74ed1af9b42.jpg", desc: "Classic Stories of Honest Merchants" }
      ]
    },
    {
      id: "mythology",
      title: "Indian Mythology Stories",
      desc: "Stories from Ramayana, Mahabharata, and Bhagavatam.",
      tags: ["🕉️ Spiritual", "🏹 Epic", "✨ Divine"],
      subSections: [
        { name: "Bala Ramayanam", img: "https://i.pinimg.com/1200x/6a/55/c5/6a55c5049eff69c2e33ce4f42c845777.jpg", desc: "Stories of young Rama" },
        { name: "Krishna Leelalu", img: "https://i.pinimg.com/736x/b8/09/41/b8094101e12ebc019340049ece87a950.jpg", desc: "Miracles of Bal Krishna" },
        { name: "Arjuna the Warrior", img: "https://i.pinimg.com/736x/a7/83/cd/a783cd8eec904884cdc73fe911d7711f.jpg", desc: "The Great Archer of Mahabharata" }
      ]
    }
  ];
  const scrollingAuthors = [...studentAuthors, ...studentAuthors];


  return (
    <div className={`transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950 text-slate-100" : "bg-white text-slate-900"}`}>
      {/* HERO SECTION */}
      <YoungAuthorsHero />

      {/* HOW PLATFORM WORKS */}
      <section className={`py-8 md:py-10 transition-colors duration-300 ${theme === 'dark' ? "bg-slate-900 border-y border-slate-800" : "bg-white"}`}>
        <div className="max-w-[1400px] mx-auto px-4 md:px-6">

          {/* Heading */}
          <div className="text-center mb-8 md:mb-10">
            <h2 className={`text-lg md:text-2xl font-semibold tracking-tight mb-2 md:mb-3 text-center ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>
              {t("How the Platform Works")}
            </h2>
            <p className={`font-medium text-xs md:text-base max-w-2xl mx-auto ${theme === 'dark' ? "text-slate-400" : "text-slate-500"}`}>
              {t("Follow this simple journey from learning basics to earning royalties from your own published book.")}
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-3 md:gap-6">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="relative aspect-[4/5] rounded-2xl md:rounded-[32px] overflow-hidden group shadow-md hover:shadow-2xl transition-all"
              >

                {/* Background */}
                <div className="absolute inset-0">
                  <img
                    src={step.img}
                    alt={step.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80" />
                </div>

                {/* Step Badge */}
                <div className="absolute top-3 left-3 w-7 h-7 md:w-10 md:h-10 bg-white/20 backdrop-blur-md text-white rounded-full flex items-center justify-center font-black text-xs md:text-lg border border-white/30 z-20">
                  {step.num}
                </div>

                {/* Text overlay */}
                <div className="absolute inset-x-0 bottom-0 p-3 md:p-4 z-20">
                  <h3 className="text-[10px] md:text-[12px] font-black text-white leading-none mb-1 drop-shadow-md whitespace-nowrap overflow-hidden text-ellipsis">
                    {t(step.title)}
                  </h3>

                  <p className="text-white/90 text-[8px] md:text-[10px] font-medium leading-tight opacity-90 line-clamp-2">
                    {t(step.desc)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* PLATFORM DEMO VIDEO */}
      <section className={`py-8 md:py-10 transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950" : "bg-white"}`}>
        <div className="max-w-[850px] mx-auto px-4 md:px-6">

          {/* Header */}
          <div className="text-center mb-6 md:mb-8">
            <h2 className={`text-lg md:text-2xl font-semibold mb-2 ${theme === 'dark' ? "text-white" : "text-slate-800"}`}>
              {t("See Our Platform in Action")}
            </h2>
            <p className={`text-xs md:text-sm max-w-xl mx-auto ${theme === 'dark' ? "text-slate-400" : "text-slate-500"}`}>
              {t("Learn how easy it is to start your journey as a young author.")}
            </p>
          </div>

           {/* Video / Image Container */}
          <div className={`relative aspect-video rounded-xl md:rounded-2xl overflow-hidden shadow-lg border group transition-all ${
              theme === 'dark' ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100"
          }`}>

            <img
              src="/youtube.png"
              alt="Platform Demo Illustration"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Optional Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 md:w-6 md:h-6 text-indigo-600"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* POWERFUL WRITING TOOLS */}
      <section className={`py-8 md:py-10 overflow-hidden transition-colors duration-300 ${theme === 'dark' ? "bg-slate-900 border-y border-slate-800" : "bg-white"}`}>
        <div className="max-w-[1400px] mx-auto px-4 md:px-6">

          <div className="text-center mb-10">
            <h2 className={`text-xl md:text-3xl font-medium tracking-tight mb-3 md:mb-4 ${theme === 'dark' ? "text-slate-100" : "text-slate-800"}`}>
              {t("Powerful Writing Tools")}
            </h2>
            <p className={`font-medium text-xs md:text-base max-w-2xl mx-auto ${theme === 'dark' ? "text-slate-400" : "text-slate-500"}`}>
              {t("Everything you need to write, illustrate, and publish your masterpiece all in one place. No extra software required.")}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 md:gap-12 items-center">

            {/* LEFT CONTENT */}
            <div className="order-2 lg:order-1 text-center lg:text-left">

              {/* TOOLS GRID */}
              <div className="grid grid-cols-2 gap-3 md:gap-8">
                {tools.map((tool, idx) => (
                   <motion.div
                    key={idx}
                    whileHover={{ scale: 1.05 }}
                    className={`${tool.bg} p-2 md:p-4 rounded-2xl md:rounded-[20px] shadow-sm hover:shadow-xl transition-all flex flex-col items-center gap-1 md:gap-3 border group ${
                        theme === 'dark' ? "border-slate-800 hover:bg-slate-800" : "border-slate-100"
                    }`}
                  >

                    <div className={`w-12 h-12 md:w-20 md:h-20 rounded-full overflow-hidden border-2 md:border-4 shadow-inner ${tool.border} ${theme === 'dark' ? "border-slate-700 bg-slate-900" : "border-indigo-50 bg-white"}`}>
                      <img
                        src={tool.img}
                        alt={tool.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                     <span className={`font-black text-[10px] md:text-sm text-center truncate w-full ${theme === 'dark' ? "text-slate-100" : "text-slate-800"}`}>
                       {t(tool.name)}
                     </span>

                  </motion.div>
                ))}
              </div>

            </div>

            {/* RIGHT IMAGE */}
            <div className="order-1 lg:order-2 relative mb-6 lg:mb-0 flex justify-center">

               <div className={`aspect-[4/2.8] max-w-[420px] rounded-2xl shadow-lg p-2 border ${theme === 'dark' ? "bg-slate-800 border-slate-700" : "bg-white border-slate-100"}`}>
                <img
                  src="https://i.pinimg.com/1200x/62/64/cf/6264cf9fc4d0f1f4253eb48f6b703d2b.jpg"
                  alt="Writing Pad"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>

              <div className="absolute -bottom-4 -right-4 w-20 h-20 md:w-24 md:h-24 bg-indigo-500/20 rounded-full blur-2xl -z-10" />

            </div>

          </div>

        </div>
      </section>


      {/* BESTSELLERS BY YOUNG AUTHORS */}
      <section className={`py-10 transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950" : "bg-white"}`}>
        <div className="max-w-[1400px] mx-auto px-4 md:px-6">
          <div className="text-center mb-8">
            <h2 className={`text-lg md:text-2xl font-semibold mb-1 ${theme === 'dark' ? "text-slate-100" : "text-slate-800"}`}>
              {t("Bestsellers by Our Young Authors")}
            </h2>
            <p className={`text-[11px] md:text-sm ${theme === 'dark' ? "text-slate-400" : "text-slate-500"}`}>
              {t("Top picks from our creative community")}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
            {bestsellerBooks.map((book, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                viewport={{ once: true }}
                className={`group rounded-2xl p-3 border hover:shadow-lg transition-all cursor-pointer ${theme === 'dark' ? "bg-slate-900 border-slate-800 hover:bg-slate-800" : "bg-blue-50 border-blue-100 hover:bg-blue-100"}`}
              >
                <div className="relative aspect-[3/4] mb-3 overflow-hidden rounded-xl shadow-sm">
                  <img src={book.cover} alt={book.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-2 left-2 bg-slate-900/80 px-2 py-[2px] rounded-md">
                    <span className="text-[8px] text-white uppercase tracking-wider">{t(book.category)}</span>
                  </div>
                  <div className={`absolute bottom-2 left-2 px-2 py-[2px] rounded-md text-[8px] uppercase tracking-wider border ${book.stock === 0 ? "bg-rose-500/90 border-rose-400 text-white" : "bg-emerald-500/90 border-emerald-400 text-white"}`}>
                    {book.stock === 0 ? t("Sold Out") : `${t("Stock")} ${book.stock}`}
                  </div>
                </div>
                <div>
                  <h3 className={`text-sm md:text-base font-semibold mb-[2px] group-hover:text-indigo-600 transition-colors line-clamp-1 ${theme === 'dark' ? "text-slate-100" : "text-slate-800"}`}>{t(book.title)}</h3>
                  <p className="text-[10px] md:text-xs text-slate-400 mb-2">{t("By")} {book.author}</p>
                  <div className={`flex items-center gap-3 mb-2 pb-2 border-b ${theme === 'dark' ? "border-slate-800" : "border-blue-100"}`}>
                    <div className="flex flex-col">
                      <span className="text-[8px] text-slate-500 uppercase">{t("Sold")}</span>
                      <span className={`text-xs font-medium ${theme === 'dark' ? "text-slate-300" : "text-slate-700"}`}>{book.sales}</span>
                    </div>
                    <div className={`flex flex-col border-l pl-3 ${theme === 'dark' ? "border-slate-800" : "border-blue-100"}`}>
                      <span className="text-[8px] text-slate-500 uppercase">{t("Rating")}</span>
                      <span className={`text-xs font-medium ${theme === 'dark' ? "text-slate-300" : "text-slate-700"}`}>{book.rating}/5</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-indigo-600 text-base">{book.price}</span>
                    <Link to={`/book/${book.id}`} className={`p-2 rounded-lg hover:text-white transition-all ${theme === 'dark' ? "bg-slate-800 text-slate-400 hover:bg-indigo-600" : "bg-white text-slate-600 hover:bg-indigo-600"}`}>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STORY PLATFORMS SECTIONS */}
      {storyPlatforms.map((platform) => (
        <section key={platform.id} className={`py-10 overflow-hidden border-b last:border-0 ${theme === 'dark' ? "bg-slate-900 border-slate-800" : "bg-white border-slate-50"}`}>
          <div className="max-w-[1400px] mx-auto px-6 mb-8 text-center">
            <div className="flex flex-col items-center gap-2">
              <h2 className={`text-xl md:text-3xl font-semibold tracking-tight ${theme === 'dark' ? "text-slate-100" : "text-slate-800"}`}>
                {t(platform.title)}
              </h2>
              <p className={`font-medium text-[10px] md:text-sm max-w-xl mx-auto ${theme === 'dark' ? "text-slate-400" : "text-slate-500"}`}>
                {t(platform.desc)}
              </p>
            </div>
          </div>

          {/* Infinite Scroll Container */}
          <div className="relative group">
            <motion.div
              className="flex gap-5 px-6"
              animate={{ x: [0, -1200] }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              {[...platform.subSections, ...platform.subSections, ...platform.subSections, ...platform.subSections].map((sub, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -8 }}
                  className={`min-w-[200px] md:min-w-[280px] group/card rounded-2xl p-3 border transition-all cursor-pointer hover:shadow-lg ${theme === 'dark' ? "bg-slate-800 border-slate-700 hover:bg-slate-750" : "bg-blue-50 border-blue-100 hover:bg-blue-100"}`}
                >
                  <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-3 shadow-sm bg-white">
                    <img src={sub.img} alt={sub.name} className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-700" />

                    <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent opacity-50" />
                  </div>

                  <div className="px-1">
                    <h3 className={`text-[12px] md:text-sm font-semibold mb-[2px] truncate ${theme === 'dark' ? "text-slate-100" : "text-slate-800"}`}>
                      {t(sub.name)}
                    </h3>
                    <p className={`text-[10px] font-medium line-clamp-2 h-7 leading-snug mb-3 ${theme === 'dark' ? "text-slate-400" : "text-slate-500"}`}>
                      {t(sub.desc)}
                    </p>

                    <div className={`flex items-center justify-between pt-3 border-t ${theme === 'dark' ? "border-slate-700" : "border-blue-100"}`}>
                      <div className="flex -space-x-1.5">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="w-5 h-5 md:w-6 md:h-6 rounded-full border border-white bg-slate-100 flex items-center justify-center overflow-hidden">
                            <img src={`https://i.pravatar.cc/100?img=${i + (idx % 15)}`} alt="user" className="w-full h-full object-cover" />
                          </div>
                        ))}
                        <div className="w-5 h-5 md:w-6 md:h-6 rounded-full border border-white bg-indigo-500 text-white text-[6px] md:text-[7px] font-bold flex items-center justify-center translate-x-1">
                          +12k
                        </div>
                      </div>
                      <button className="text-[9px] md:text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:text-indigo-900 group/btn flex items-center gap-1">
                        {t("Read Now")} <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <div className={`absolute inset-y-0 left-0 w-16 z-10 pointer-events-none bg-gradient-to-r ${theme === 'dark' ? "from-slate-900 to-transparent" : "from-white to-transparent"}`} />
            <div className={`absolute inset-y-0 right-0 w-16 z-10 pointer-events-none bg-gradient-to-l ${theme === 'dark' ? "from-slate-900 to-transparent" : "from-white to-transparent"}`} />
          </div>

          {/* Explore All Bottom */}
          <div className="mt-8 text-center">
            <Link
              to={`/categories/${platform.id}`}
              className="text-indigo-600 font-semibold hover:text-indigo-800 flex items-center justify-center gap-1 text-xs"
            >
              {t("Explore All")} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      ))}

      {/* STUDENT AUTHORS (Scrolling) */}
      <section className={`py-10 overflow-hidden transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950" : "bg-white"}`}>

        <div className="max-w-[1400px] mx-auto px-6 mb-10">
          <div className="text-center">
            <h2 className={`text-xl md:text-3xl font-medium tracking-tight mb-3 ${theme === 'dark' ? "text-slate-100" : "text-slate-800"}`}>
              {t("Young Authors")}
            </h2>
            <p className={`font-medium text-xs md:text-base ${theme === 'dark' ? "text-slate-400" : "text-slate-500"}`}>
              {t("Meet the amazing creative minds on our platform.")}
            </p>
          </div>
        </div>

        {/* Infinite Scroll Container */}
        <div className="relative">
          <motion.div
            className="flex gap-6 px-4"
            animate={{ x: [0, -2000] }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {scrollingAuthors.map((author, idx) => (
              <div
                key={idx}
                className={`rounded-[28px] p-4 text-center border shadow-sm min-w-[220px] md:min-w-[280px] group transition-all ${theme === 'dark' ? "bg-slate-900 border-slate-800 hover:bg-slate-800 hover:shadow-xl" : "bg-[#f1f3ff] border-slate-100 hover:bg-white hover:shadow-xl"}`}
              >

                {/* Image */}
                <div className="w-full h-36 md:h-44 rounded-xl overflow-hidden mb-3 shadow-md bg-white flex items-center justify-center">
                  <img
                    src={author.photo}
                    alt={author.name}
                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <h3 className={`text-base md:text-xl font-black mb-0.5 truncate ${theme === 'dark' ? "text-slate-100" : "text-slate-800"}`}>
                  {t(author.name)}
                </h3>

                <p className="text-[10px] text-slate-500 font-bold mb-2 h-3 truncate">
                  {t(author.bio)}
                </p>

                <div className={`flex justify-center items-center gap-3 text-[9px] md:text-xs font-black pt-3 border-t ${theme === 'dark' ? "border-slate-800" : "border-slate-200"}`}>
                  <div className="text-slate-400 flex flex-col items-center">
                    <span className="text-indigo-600 text-sm md:text-lg leading-none mb-0.5">
                      {author.books}
                    </span>
                    <span className="uppercase tracking-wider opacity-60">{t("Books")}</span>
                  </div>

                  <div className={`w-px h-5 ${theme === 'dark' ? "bg-slate-800" : "bg-slate-200"}`} />

                  <div className="text-amber-500 flex flex-col items-center">
                    <span className="flex items-center gap-1 text-sm md:text-lg leading-none mb-0.5">
                      <Star className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 fill-amber-500" /> {author.rating}
                    </span>
                    <span className="uppercase tracking-wider opacity-60">{t("Rating")}</span>
                  </div>
                </div>

              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAMOUS AUTHORS SECTION */}
      <section className={`py-10 transition-colors duration-300 ${theme === 'dark' ? "bg-slate-900" : "bg-white"}`}>
        <div className="max-w-[1400px] mx-auto px-4 md:px-6">

          <div className="text-center mb-10">
            <h2 className={`text-xl md:text-3xl font-medium tracking-tight mb-2 ${theme === 'dark' ? "text-slate-100" : "text-slate-800"}`}>
              {t("Our Inspirations")}
            </h2>
            <p className={`font-medium text-xs md:text-base ${theme === 'dark' ? "text-slate-400" : "text-slate-500"}`}>
              {t("Famous authors who inspire our young writers")}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
            {famousAuthors.map((author, idx) => (
              <div
                key={idx}
                className={`${author.bg} p-3 rounded-[1.5rem] shadow-sm hover:shadow-lg transition-all border border-slate-100 flex flex-col items-center group`}
              >

                <div className={`w-16 h-16 md:w-24 md:h-24 rounded-full overflow-hidden border-2 md:border-4 border-indigo-50 mb-3 ${author.border}`}>
                  <img
                    src={author.photo}
                    alt={author.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <h3 className={`text-xs md:text-base font-bold mb-0.5 text-center ${theme === 'dark' ? "text-slate-100" : "text-slate-800"}`}>
                  {t(author.name)}
                </h3>

                <p className="text-[9px] md:text-xs text-slate-400 font-medium text-center line-clamp-2 px-1">
                  {t(author.books)}
                </p>

              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/famous-authors"
              className="text-indigo-600 font-bold hover:text-indigo-800 flex items-center justify-center gap-1 text-xs md:text-base whitespace-nowrap"
            >
              {t("Explore Famous Authors")} <ArrowRight className="w-3 md:w-5 h-3 md:h-5" />
            </Link>
          </div>

        </div>
      </section>

      {/* EXPLORE CATEGORIES with Images */}
      <section className={`py-10 transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950" : "bg-white"}`}>
        <div className="max-w-[1400px] mx-auto px-4 md:px-6">

          <div className="text-center mb-12">
            <h2 className={`text-xl md:text-3xl font-medium tracking-tight mb-4 ${theme === 'dark' ? "text-slate-100" : "text-slate-800"}`}>
              {t("Explore Categories")}
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
            {categories.map((cat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.02, y: -5 }}
                className="relative h-28 md:h-48 rounded-[24px] overflow-hidden group cursor-pointer shadow-md"
              >

                <Link to="/marketplace" className="w-full h-full block">

                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />

                  <div className="absolute bottom-3 left-0 right-0 text-center">
                    <span className="text-white font-black text-[12px] md:text-xl tracking-wide uppercase group-hover:scale-110 transition-transform inline-block">
                      {t(cat.name)}
                    </span>
                  </div>

                </Link>

              </motion.div>
            ))}
          </div>

        </div>
      </section>
      
      {/* INDIAN ARMY DEDICATION BANNER */}
      <section className="relative w-full overflow-hidden">

        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1581090700227-1e8c9b9c9d7e"
            alt="Indian Army Background"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/40" />
        </div>

        {/* Content */}
        <div className="relative max-w-[1300px] mx-auto px-5 sm:px-8 py-12 sm:py-16 md:py-20 flex flex-col lg:flex-row items-center gap-10 z-10">

          {/* LEFT TEXT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-3xl flex-1 text-center lg:text-left"
          >
            {/* Title (Single Line Responsive) */}
            <h2 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-white whitespace-nowrap">
              {t("All Proceeds to the")} {" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff9933] via-white to-[#138808]">
                {t("Indian Army")}
              </span>
            </h2>

            {/* Description */}
            <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              {t("Every rupee and every penny that comes through the")} {" "}
              <b className="text-white">{t("Young Author platform")}</b> {t("is dedicated to the brave soldiers of the Indian Army. This initiative is our humble tribute to the heroes who protect our nation day and night.")}
            </p>

            {/* Quotes */}
            <div className="space-y-6 mb-8">

              <blockquote className="border-l-4 border-[#ff9933] pl-4">
                <p className="text-sm sm:text-base md:text-lg text-white italic">
                  {t("“If death strikes before I prove my blood, I swear I’ll kill death.”")}
                </p>
                <footer className="text-[#ff9933] mt-2 text-[10px] sm:text-xs font-bold tracking-wider uppercase">
                  {t("– Captain Manoj Kumar Pandey 🇮🇳")}
                </footer>
              </blockquote>

              <blockquote className="border-l-4 border-[#138808] pl-4">
                <p className="text-sm sm:text-base md:text-lg text-white italic">
                  {t("“Our flag flies with the last breath of every soldier who died protecting it.”")}
                </p>
              </blockquote>

            </div>

            {/* Indian Army Support Title */}
            <div className="mt-6 text-center lg:text-left">
              <p className="text-sm sm:text-base md:text-lg lg:text-xl font-extrabold uppercase tracking-wider 
              bg-gradient-to-r from-[#ff9933] via-white to-[#138808] bg-clip-text text-transparent">
                {t("Support Our Heroes")}
              </p>
            </div>

          </motion.div>


          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="flex-1 hidden lg:block"
          >
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-xl">

              <img
                src="https://i.pinimg.com/1200x/c9/89/76/c98976a5f11620c7cd3549a4bf62d46f.jpg"
                alt="Salute"
                className="w-full h-[350px] object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent flex items-end p-6">
                <div className="bg-white/10 backdrop-blur-md rounded-xl px-4 py-2 border border-white/20">
                  <p className="text-white font-bold text-lg">{t("Jai Hind")}</p>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className={`py-10 md:py-12 relative overflow-hidden text-center px-4 md:px-6 ${theme === 'dark' ? "bg-slate-900" : "bg-[#f1f3ff]"}`}>

        {/* Soft Background Shapes */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 w-40 h-40 md:w-64 md:h-64 bg-indigo-200/40 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-40 h-40 md:w-64 md:h-64 bg-purple-200/40 rounded-full blur-3xl" />
        </div>

        <div className="max-w-3xl mx-auto relative z-10">

          {/* Heading */}
          <h2 className={`text-xl md:text-4xl lg:text-5xl font-medium tracking-tight mb-4 md:mb-6 text-center ${theme === 'dark' ? "text-slate-100" : "text-slate-800"}`}>
            {t("Start Your First Book Today")}
          </h2>

          {/* Text */}
          <p className={`text-xs md:text-lg mb-8 max-w-xl mx-auto leading-relaxed ${theme === 'dark' ? "text-slate-400" : "text-slate-600"}`}>
            {t("Join our community of young authors and turn your imagination into a published book.")}
          </p>

          {/* Button */}
          <Link
            to="/writer-pad"
            className="inline-block px-8 md:px-12 py-3 md:py-4 bg-indigo-100 text-indigo-700 rounded-xl md:rounded-2xl font-medium text-sm md:text-lg hover:bg-indigo-200 transition-all shadow-sm"
          >
            {t("Start Writing")}
          </Link>

        </div>

      </section>

      {/* VISDOM WAVES IMAGE */}
      <section className={`pb-10 overflow-hidden ${theme === 'dark' ? "bg-slate-900" : "bg-white"}`}>
        <div className="max-w-[1200px] mx-auto px-6">

          <div className={`p-3 md:p-4 rounded-[2.5rem] shadow-xl ${theme === 'dark' ? "bg-slate-800" : "bg-white"}`}>
            <div className="relative group rounded-[2rem] overflow-hidden">

              <img
                src="/image.png"
                alt="VisdomWaves Illustration"
                className="w-full h-auto object-cover transform transition-transform duration-1000 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-indigo-900/10 pointer-events-none" />

            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Home;