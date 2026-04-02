import React, { useState, useRef, useCallback, useEffect } from "react";
import HTMLFlipBook from "react-pageflip";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Bookmark,
  ArrowLeft,
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX,
  BookOpen,
  RefreshCcw,
  Send,
  Plus,
  Minus,
  Settings2,
  Disc,
  Library,
  Scissors,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import AISmartReader from "./AISmartReader";

// Constants synchronized with BookStudio.jsx
const PAGE_RATIO = 1.414; // A4 Ratio
const PAGE_BASE_WIDTH = 650;
const PAGE_BASE_HEIGHT = Math.round(PAGE_BASE_WIDTH * PAGE_RATIO);

const Page = React.forwardRef((props, ref) => {
  const isLeftPage = props.number % 2 !== 0; // Odd numbers (1, 3, 5) are Left pages in a spread after cover 0
  const bindingStyle = props.bindingStyle || "spiral";

  return (
    <div className="page" ref={ref} data-density={props.density || "soft"}>
      <div
        className="page-content w-full h-full relative overflow-hidden flex flex-col"
        style={{ backgroundColor: props.background || "#fff8e7" }}
      >
        {/* Paper Texture Overlay */}
        <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]" />

        {/* 3D EDGE STACK EFFECT (Outside edges) */}
        <div
          className={`absolute inset-y-0 w-2 px-1 bg-gradient-to-b from-slate-200 via-slate-100 to-slate-200 pointer-events-none z-20 
          ${isLeftPage ? "left-0 border-r border-slate-300/30 shadow-[2px_0_4px_rgba(0,0,0,0.1)]" : "right-0 border-l border-slate-300/30 shadow-[-2px_0_4px_rgba(0,0,0,0.1)]"}`}
        />

        {/* BINDING & SPINE EFFECT */}
        <AnimatePresence mode="wait">
          {bindingStyle === "twin" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={`absolute inset-y-0 w-16 pointer-events-none z-30 flex flex-col items-center py-4 
              ${isLeftPage ? "right-0 bg-gradient-to-l from-black/10 via-white/5 to-transparent" : "left-0 bg-gradient-to-r from-black/10 via-white/5 to-transparent"}`}
            >
              <div
                className={`w-full h-full relative flex flex-col justify-around py-8 ${isLeftPage ? "items-end pr-3" : "items-start pl-3"}`}
              >
                {[...Array(14)].map((_, i) => (
                  <div
                    key={i}
                    className="relative w-6 h-8 flex items-center justify-center mb-1"
                  >
                    {/* Rectangular Hole */}
                    <div className="w-3.5 h-4.5 bg-black/50 rounded-sm shadow-inner" />

                    {/* TWIN WIRE LOOPS */}
                    <div className="absolute inset-0 flex flex-col justify-between py-1 pointer-events-none">
                      <div
                        className={`absolute w-10 h-1.5 bg-gradient-to-b from-[#1a1a1a] via-[#333] to-[#000] rounded-full border-y border-white/5 shadow-md
                          ${isLeftPage ? "right-[-12px] rotate-[10deg]" : "left-[-12px] -rotate-[10deg]"}`}
                      />
                      <div
                        className={`absolute w-10 h-1.5 bg-gradient-to-b from-[#1a1a1a] via-[#333] to-[#000] rounded-full border-y border-white/5 shadow-md top-4
                          ${isLeftPage ? "right-[-12px] rotate-[10deg]" : "left-[-12px] -rotate-[10deg]"}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {bindingStyle === "spiral" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={`absolute inset-y-0 w-16 pointer-events-none z-30 flex flex-col items-center py-4 
              ${isLeftPage ? "right-0 bg-gradient-to-l from-black/15 via-white/5 to-transparent" : "left-0 bg-gradient-to-r from-black/15 via-white/5 to-transparent"}`}
            >
              <div
                className={`w-full h-full relative flex flex-col justify-around py-8 ${isLeftPage ? "items-end pr-3" : "items-start pl-3"}`}
              >
                {[...Array(24)].map((_, i) => (
                  <div
                    key={i}
                    className="relative w-3 h-3 flex items-center justify-center"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-black/40 shadow-inner" />
                    <div
                      className={`absolute w-8 h-1 bg-gradient-to-b from-slate-200 via-slate-400 to-slate-200 rounded-full border border-slate-500/30 shadow-[0_2px_3px_rgba(0,0,0,0.2)] 
                      ${isLeftPage ? "-right-4 rotate-[15deg]" : "-left-4 -rotate-[15deg]"}`}
                    />
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {bindingStyle === "classic" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={`absolute inset-y-0 w-4 pointer-events-none z-30 transition-all
              ${isLeftPage ? "right-0 bg-slate-900 shadow-[-4px_0_10px_rgba(0,0,0,0.5)]" : "left-0 bg-slate-900 shadow-[4px_0_10px_rgba(0,0,0,0.5)]"}`}
            >
              {/* Stitching effect */}
              <div className="h-full w-full flex flex-col justify-around py-4">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="w-full h-2 bg-slate-700/50 border-y border-white/5"
                  />
                ))}
              </div>
            </motion.div>
          )}

          {bindingStyle === "modern" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={`absolute inset-y-0 w-1 pointer-events-none z-30 bg-black/10 transition-all
              ${isLeftPage ? "right-0" : "left-0"}`}
            />
          )}
        </AnimatePresence>

        {/* Deep Curvature Shadow at Spine */}
        <div
          className={`absolute inset-y-0 w-32 pointer-events-none z-10 
          ${
            isLeftPage
              ? "right-0 bg-gradient-to-l from-black/10 via-transparent to-transparent"
              : "left-0 bg-gradient-to-r from-black/10 via-transparent to-transparent"
          }`}
        />

        {/* Visual Page Header Decoration */}
        {props.number > 0 && (
          <div
            className={`absolute top-0 left-0 right-0 h-20 px-12 pt-8 flex flex-col justify-start pointer-events-none ${!isLeftPage ? "text-right" : ""}`}
          >
            <div
              className={`flex justify-between items-center mb-4 ${!isLeftPage ? "flex-row-reverse" : ""}`}
            >
              <span className="text-[10px] font-black text-sky-600/50 uppercase tracking-[0.3em] italic font-serif">
                {(() => {
                  let chapterText = isLeftPage
                    ? "The Beginning"
                    : "Story Progress";
                  const pages = props.allPages || [];
                  for (let i = props.number; i >= 0; i--) {
                    const content = pages[i]?.content || "";
                    const match = content.match(/<(h[1-3])[^>]*>(.*?)<\/\1>/i);
                    if (match) {
                      chapterText = match[2].replace(/<[^>]*>/g, "").trim();
                      break;
                    }
                  }
                  return chapterText;
                })()}
              </span>
              <div
                className={`w-24 h-px bg-gradient-to-${isLeftPage ? "r" : "l"} from-sky-200 to-transparent`}
              />
            </div>
            <div className="w-full h-px bg-slate-200/50" />
          </div>
        )}

        {props.children}

        {/* Visual Page Footer Decoration */}
        {props.number > 0 && (
          <div
            className={`absolute bottom-0 left-0 right-0 h-20 px-12 pb-6 flex flex-col justify-end pointer-events-none ${!isLeftPage ? "text-right" : ""}`}
          >
            <div className="w-full h-px bg-slate-200/50 mb-4" />
            <div
              className={`flex justify-between items-center ${!isLeftPage ? "flex-row-reverse" : ""}`}
            >
              <span className="text-[18px] font-black text-slate-400 uppercase tracking-[0.2em] italic font-serif">
                {props.number}
              </span>
              <span className="text-[8px] font-bold text-slate-300 uppercase tracking-widest">
                Nation's Young Author
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
});

const StoryBookReader = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const bookRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [zoom, setZoom] = useState(0.7);
  const [bindingStyle, setBindingStyle] = useState("twin"); // twin | spiral | classic | modern
  const [showSettings, setShowSettings] = useState(false);
  const speechRef = useRef(null);

  // Get dynamic data from navigation state or use defaults
  const bookData = location.state || {
    title: "The Kind Little Tree",
    author: "Young Author",
    pages: [], // Will fallback to hardcoded if empty
  };

  const pagesToRender =
    bookData.pages && bookData.pages.length > 0
      ? bookData.pages
      : [
          {
            isCover: true,
            content: "",
            title: "The Kind Little Tree",
            author: "Young Author",
            density: "hard",
          },
          {
            content:
              "<h2 style='font-size: 1.5rem; font-weight: 800; color: #1e293b; margin-bottom: 20px;'>Chapter 1</h2><p style='font-size: 1.1rem; color: #475569; leading: 1.8;'>Once upon a time, your journey begins here...</p>",
            number: 1,
          },
          {
            content:
              "<div style='display: flex; align-items: center; justify-content: center; height: 100%; font-style: italic; color: #94a3b8;'>Tap here to start writing your adventures...</div>",
            number: 2,
            isIllustration: true,
          },
          { content: "Friends content...", number: 3 },
          { content: "Storm content...", number: 4 },
          { content: "Lesson content...", number: 5 },
          { isEnd: true, density: "hard" },
        ];

  const totalPagesCount = pagesToRender.length;

  // Clean up on unmount
  useEffect(() => {
    return () => window.speechSynthesis.cancel();
  }, []);

  const onFlip = useCallback((e) => {
    setCurrentPage(e.data);
  }, []);

  const nextPath = () => {
    bookRef.current.pageFlip().flipNext();
  };

  const prevPath = () => {
    bookRef.current.pageFlip().flipPrev();
  };

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.1, 1.5));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.1, 0.5));
  const handleResetZoom = () => setZoom(1);


  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-start overflow-auto font-['Outfit'] bg-[#f1f5f9] custom-scrollbar">
      {/* Background Environment Overlay */}
      <div className="fixed inset-0 bg-black/5 backdrop-blur-[2px] pointer-events-none z-0" />

      {/* Ambient Lighting FX */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-slate-200/40 via-transparent to-white/10 z-0" />

      {/* Floating Action Rail - Left (Matched to Reference Image 1) */}
      <div className="fixed left-12 top-1/2 -translate-y-1/2 flex flex-col items-center gap-6 z-[60]">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="w-20 h-20 flex items-center justify-center bg-white rounded-[2rem] shadow-[0_15px_45px_-10px_rgba(0,0,0,0.06)] border border-white/50 text-slate-500 hover:text-sky-600 transition-all hover:scale-110 active:scale-95 group"
        >
          <ArrowLeft className="w-5 h-5 stroke-[2.5px]" />
        </button>

        {/* Zoom Controller Container */}
        <div className="w-20 py-10 px-2 bg-white rounded-[2.5rem] shadow-[0_15px_45px_-10px_rgba(0,0,0,0.06)] border border-white/50 flex flex-col items-center gap-10">
          <button
            onClick={handleZoomIn}
            className="text-slate-400 hover:text-sky-600 transition-all hover:scale-125"
          >
            <Plus className="w-7 h-7 stroke-[2.5px]" />
          </button>
          <button
            onClick={handleResetZoom}
            className="text-slate-400 hover:text-sky-600 transition-all hover:rotate-180 duration-500"
          >
            <RefreshCcw className="w-6 h-6 stroke-[2.5px]" />
          </button>
          <button
            onClick={handleZoomOut}
            className="text-slate-400 hover:text-sky-600 transition-all hover:scale-125"
          >
            <Minus className="w-7 h-7 stroke-[2.5px]" />
          </button>
        </div>

        {/* Settings Button */}
        <button
          onClick={() => setShowSettings(!showSettings)}
          className={`w-20 h-20 flex items-center justify-center rounded-[2rem] shadow-[0_15px_45px_-10px_rgba(0,0,0,0.06)] border border-white/50 transition-all hover:scale-110 active:scale-95 ${
            showSettings
              ? "bg-sky-600 text-white border-sky-400"
              : "bg-white text-slate-500 hover:text-sky-600"
          }`}
        >
          <Settings2 className="w-7 h-7" />
        </button>

        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="absolute left-28 top-0 bg-white/95 backdrop-blur-3xl border border-slate-200 rounded-[2.5rem] p-8 shadow-2xl w-64 flex flex-col gap-6"
            >
              <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest text-center">
                Book Construction
              </h4>
              <div className="flex flex-col gap-3">
                {[
                  { id: "twin", label: "Twin-Loop Wire" },
                  { id: "spiral", label: "Classic Spiral" },
                  { id: "classic", label: "Traditional Sewn" },
                  { id: "modern", label: "Modern Minimal" },
                ].map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setBindingStyle(style.id)}
                    className={`px-6 py-3.5 rounded-2xl transition-all font-black text-[10px] uppercase tracking-wider text-left ${
                      bindingStyle === style.id
                        ? "bg-sky-500 text-white shadow-lg shadow-sky-200"
                        : "text-slate-500 hover:bg-slate-50"
                    }`}
                  >
                    {style.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>


      {/* Floating Action Rail - Right (AI Smart Reader) */}
      <AISmartReader 
        pagesToRender={pagesToRender} 
        bookData={bookData} 
        bookRef={bookRef} 
        currentPageIndex={currentPage}
      />

      {/* Book Workspace Container */}
      <div className="relative z-10 w-full flex-1 flex flex-col items-center pt-8 pb-48 px-10 md:px-20 min-h-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: zoom, y: 0 }}
          transition={{
            scale: { type: "spring", stiffness: 300, damping: 25 },
            opacity: { duration: 0.8 },
            y: { duration: 0.8 },
          }}
          className="relative z-10 perspective-3000 origin-center"
          style={{ transform: "rotateX(10deg) rotateY(0deg) translateZ(0)" }}
        >
          <HTMLFlipBook
            width={PAGE_BASE_WIDTH}
            height={PAGE_BASE_HEIGHT}
            size="fixed" // Ensure same-to-same dimensions
            minWidth={550}
            maxWidth={1400}
            minHeight={733}
            maxHeight={2000}
            maxShadowOpacity={0.3}
            showCover={true}
            mobileScrollSupport={true}
            onFlip={onFlip}
            usePortrait={false}
            startZIndex={0}
            autoSize={true}
            className={`book-shadow transition-all duration-700 ${
              bindingStyle === "spiral"
                ? "shadow-[0_40px_80px_-20px_rgba(0,0,0,0.3)]"
                : "shadow-[0_60px_100px_-25px_rgba(0,0,0,0.4)]"
            }`}
            ref={bookRef}
          >
            {pagesToRender.map((page, index) => {
              if (page.isCover) {
                return (
                  <div
                    key={index}
                    className="page overflow-hidden rounded-r-2xl border-slate-800 shadow-2xl relative"
                    style={{ backgroundColor: page.background || "#0f172a" }}
                    data-density="hard"
                  >
                    {/* BINDING OVERLAY FOR COVER */}
                    <AnimatePresence mode="wait">
                      {bindingStyle === "spiral" && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-y-0 left-0 w-16 pointer-events-none z-30 bg-gradient-to-r from-black/20 via-white/5 to-transparent flex flex-col justify-around py-12 pl-3"
                        >
                          {[...Array(24)].map((_, i) => (
                            <div
                              key={i}
                              className="relative w-3 h-3 flex items-center justify-center"
                            >
                              <div className="w-1.5 h-1.5 rounded-full bg-black/40 shadow-inner" />
                              <div className="absolute w-8 h-1 bg-gradient-to-b from-slate-200 via-slate-400 to-slate-200 rounded-full border border-slate-500/30 shadow-[0_2px_3px_rgba(0,0,0,0.2)] -left-4 -rotate-[15deg]" />
                            </div>
                          ))}
                        </motion.div>
                      )}

                      {bindingStyle === "classic" && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-y-0 left-0 w-8 pointer-events-none z-30 bg-slate-900 border-r border-white/10 shadow-xl"
                        />
                      )}
                    </AnimatePresence>
                    <div className="relative h-full w-full">
                      {page.content ? (
                        <div
                          className="w-full h-full"
                          dangerouslySetInnerHTML={{ __html: page.content }}
                        />
                      ) : (
                        <>
                          <div className="absolute inset-0 bg-slate-900" />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
                          <div className="absolute inset-0 p-12 flex flex-col justify-end text-white text-center">
                            <div className="absolute top-12 left-1/2 -translate-x-1/2 w-24 h-px bg-white/20" />
                            <h1 className="text-5xl font-black mb-4 tracking-tight drop-shadow-2xl uppercase">
                              {bookData.title}
                            </h1>
                            <div className="w-12 h-1 bg-sky-500 mx-auto mb-6 rounded-full" />
                            <p className="text-xl font-medium italic text-sky-200">
                              By {bookData.author}
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                );
              }

              if (page.isEnd) {
                return (
                  <div
                    key={index}
                    className="page bg-slate-900 overflow-hidden rounded-l-2xl border-slate-950 relative"
                    data-density="hard"
                  >
                    {/* BINDING OVERLAY FOR END PAGE */}
                    <AnimatePresence mode="wait">
                      {bindingStyle === "spiral" && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-y-0 right-0 w-16 pointer-events-none z-30 bg-gradient-to-l from-black/20 via-white/5 to-transparent flex flex-col justify-around py-12 pr-3"
                        >
                          {[...Array(24)].map((_, i) => (
                            <div
                              key={i}
                              className="relative w-3 h-3 flex items-center justify-center"
                            >
                              <div className="w-1.5 h-1.5 rounded-full bg-black/40 shadow-inner" />
                              <div className="absolute w-8 h-1 bg-gradient-to-b from-slate-200 via-slate-400 to-slate-200 rounded-full border border-slate-500/30 shadow-[0_2px_3px_rgba(0,0,0,0.2)] -right-4 rotate-[15deg]" />
                            </div>
                          ))}
                        </motion.div>
                      )}

                      {bindingStyle === "classic" && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-y-0 right-0 w-8 pointer-events-none z-30 bg-slate-900 border-l border-white/10 shadow-xl"
                        />
                      )}
                    </AnimatePresence>
                    <div className="relative h-full w-full flex flex-col items-center justify-center text-white text-center p-12">
                      <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/dark-leather.png')]" />
                      <div className="relative z-10">
                        <h2 className="text-6xl font-black mb-6 tracking-tighter italic">
                          The End
                        </h2>
                        <div className="w-24 h-1 bg-sky-500 mx-auto mb-8 rounded-full" />
                        <p className="text-slate-400 text-xs uppercase tracking-[0.4em] font-black">
                          A Nation Young Author Original
                        </p>

                        <button
                          onClick={() => bookRef.current.pageFlip().flip(0)}
                          className="mt-12 px-8 py-3 bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 rounded-full transition-all text-[10px] font-black uppercase tracking-widest flex items-center gap-2 mx-auto"
                        >
                          <BookOpen className="w-4 h-4" />
                          Restart Journey
                        </button>

                        <button
                          onClick={() => navigate("/publish")}
                          className="mt-4 px-8 py-3 bg-emerald-600 hover:bg-emerald-700 shadow-xl shadow-emerald-900/40 rounded-full transition-all text-[10px] font-black uppercase tracking-widest flex items-center gap-2 mx-auto"
                        >
                          <Send className="w-4 h-4" />
                          Publish Your Book
                        </button>
                      </div>
                    </div>
                  </div>
                );
              }

              const isLeftPage = index % 2 !== 0;
              return (
                <Page
                  key={index}
                  number={index}
                  background={page.background}
                  allPages={pagesToRender}
                  bindingStyle={bindingStyle}
                >
                  <div
                    className={`w-full h-[calc(100%-216px)] mt-[108px] focus:outline-none relative z-0 prose-book overflow-hidden ${isLeftPage ? "pl-16 pr-24" : "pl-24 pr-16"}`}
                    style={{ fontSize: "18px", lineHeight: 1.6 }}
                    dangerouslySetInnerHTML={{ __html: page.content }}
                  />
                </Page>
              );
            })}
          </HTMLFlipBook>
        </motion.div>
      </div>

      {/* Manual Controls */}
      <div className="fixed bottom-12 inset-x-0 pointer-events-none z-50">
        <div className="flex items-center justify-center gap-12 pointer-events-auto">
          <motion.button
            whileHover={{ scale: 1.1, x: -5 }}
            whileTap={{ scale: 0.9 }}
            onClick={prevPath}
            className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all shadow-xl"
          >
            <ChevronLeft className="w-8 h-8" />
          </motion.button>

          <div className="bg-black/30 backdrop-blur-xl px-10 py-5 rounded-full border border-white/10 flex flex-col items-center min-w-[200px] shadow-2xl">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-amber-400 font-bold text-xl">
                {currentPage + 1}
              </span>
              <div className="w-1 h-1 rounded-full bg-white/30" />
              <span className="text-white/60 text-sm font-medium uppercase tracking-widest">
                Page
              </span>
            </div>
            {/* Progress Bar */}
            <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-amber-400"
                initial={{ width: 0 }}
                animate={{
                  width: `${((currentPage + 1) / totalPagesCount) * 100}%`,
                }}
              />
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.1, x: 5 }}
            whileTap={{ scale: 0.9 }}
            onClick={nextPath}
            className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all shadow-xl"
          >
            <ChevronRight className="w-8 h-8" />
          </motion.button>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 right-10 z-0 opacity-20 pointer-events-none">
        <Bookmark className="w-40 h-40 text-white transform rotate-12" />
      </div>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }

        .book-shadow {
          transform-style: preserve-3d;
          perspective: 3000px;
        }

        .page {
          background-color: #fff8e7;
          box-shadow: inset 0 0 5px rgba(0,0,0,0.05);
        }

        .stPageFlip {
           cursor: grab;
        }

        .stPageFlip:active {
           cursor: grabbing;
        }
        .book-page-white {
          background-color: white;
        }
        .prose-book h1 { margin: 0 0 0.5em 0; color: #1e293b; font-family: inherit; line-height: 1.1; font-weight: 900; }
        .prose-book h2 { margin: 0 0 1em 0; color: #334155; font-family: inherit; font-weight: 800; }
        .prose-book p { margin: 0 0 1em 0; color: #1e293b; font-family: 'Nunito', sans-serif; font-size: 18px; line-height: 1.6; }
        .prose-book img { display: block; max-width: 100%; border-radius: 12px; margin: 1.5em 0; box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
        .prose-book ul, .prose-book ol { margin-left: 1.5rem; margin-bottom: 1.5rem; color: #1e293b; }
        .prose-book li { margin-bottom: 0.5rem; line-height: 1.6; color: #1e293b; }
        .prose-book .text-white, .prose-book .text-white * { color: #ffffff; }
        .prose-book *:first-child { margin-top: 0 !important; }
        
        @media (max-width: 600px) {
          .book-shadow {
            box-shadow: none;
          }
        }
      `}</style>
    </div>
  );
};

export default StoryBookReader;
