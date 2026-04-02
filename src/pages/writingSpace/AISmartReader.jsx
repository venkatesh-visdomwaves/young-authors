import React, { useState, useCallback, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../utils/ThemeContext";
import { Play, Square, Bot, User, Users, Pause } from "lucide-react";

const AISmartReader = ({
  pagesToRender = [],
  bookData = {},
  bookRef,
  currentPageIndex = 0,
}) => {
  const { theme } = useTheme();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [speechRate, setSpeechRate] = useState(1.0);
  const [currentIndex, setCurrentIndex] = useState(currentPageIndex);
  const [voices, setVoices] = useState([]);
  const [genderMode, setGenderMode] = useState("auto");

  const synthRef = useRef(window.speechSynthesis);
  const isPlayingRef = useRef(false);
  const currentIndexRef = useRef(currentPageIndex);
  // Keep latest values in refs so callbacks always get fresh values
  const genderModeRef = useRef(genderMode);
  const speechRateRef = useRef(speechRate);
  const speakPageRef = useRef(null);
  const autoTurnRef = useRef(0);

  useEffect(() => { currentIndexRef.current = currentIndex; }, [currentIndex]);
  useEffect(() => { genderModeRef.current = genderMode; }, [genderMode]);
  useEffect(() => { speechRateRef.current = speechRate; }, [speechRate]);

  // Load voices
  useEffect(() => {
    const loadVoices = () => {
      const v = synthRef.current.getVoices();
      if (v.length > 0) setVoices(v);
    };
    loadVoices();
    synthRef.current.onvoiceschanged = loadVoices;
    return () => synthRef.current.cancel();
  }, []);

  // Sync page index when idle
  useEffect(() => {
    if (!isPlaying) setCurrentIndex(currentPageIndex);
  }, [currentPageIndex, isPlaying]);

  const cleanText = (html) => {
    if (!html) return "";
    const div = document.createElement("div");
    div.innerHTML = html;
    return div.textContent || div.innerText || "";
  };

  // Split page text into sentences for line-by-line alternation
  const splitIntoLines = (text) => {
    return text
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
  };

  // ✅ Robust voice finder — tries name match, then gender keyword, then lang fallback
  const findVoice = useCallback(
    (gender) => {
      if (!voices.length) return null;

      const en = voices.filter((v) => v.lang.startsWith("en"));
      const all = en.length > 0 ? en : voices;

      if (gender === "female") {
        return (
          all.find((v) =>
            /zira|aditi|samantha|female|victoria|karen/i.test(v.name),
          ) ||
          all.find(
            (v) => !/male|david|mark|ravi|tom|george|alex/i.test(v.name),
          ) ||
          all[0]
        );
      } else {
        return (
          all.find((v) =>
            /david|mark|ravi|tom|george|alex|male/i.test(v.name),
          ) ||
          all.find(
            (v) => !/female|zira|aditi|samantha|victoria|karen/i.test(v.name),
          ) ||
          all[0]
        );
      }
    },
    [voices],
  );

  // ✅ Speak a single utterance with a given gender voice
  const speakUtterance = useCallback(
    (text, gender, onDone) => {
      if (!isPlayingRef.current) return;

      const voice = findVoice(gender);
      const utterance = new SpeechSynthesisUtterance(text);
      if (voice) utterance.voice = voice;
      // Always read rate from ref so speed changes apply instantly
      utterance.rate = speechRateRef.current;
      utterance.pitch = gender === "female" ? 1.2 : 0.85;

      utterance.onend = () => onDone();
      utterance.onerror = (e) => {
        if (e.error === "interrupted") return;
        onDone();
      };

      synthRef.current.speak(utterance);
    },
    [findVoice],
  );

  // ✅ Speak all lines of a page, then flip to next
  const speakPage = useCallback(
    (index) => {
      if (!isPlayingRef.current) return;

      if (index >= pagesToRender.length) {
        setIsPlaying(false);
        isPlayingRef.current = false;
        return;
      }

      const page = pagesToRender[index];
      let text = "";
      if (page?.isCover)
        text = `${bookData.title || "The Story"} by ${bookData.author || "Author"}`;
      else if (page?.isEnd) text = "The End. Thank you for reading!";
      else text = cleanText(page?.content);

      setCurrentIndex(index);

      if (!text.trim()) {
        // No text — flip and move on
        if (bookRef?.current?.pageFlip()) bookRef.current.pageFlip().flipNext();
        setTimeout(() => speakPageRef.current(index + 1), 800);
        return;
      }

      if (genderModeRef.current === "auto") {
        // 🔁 Auto mode: alternate male/female sentence by sentence
        const lines = splitIntoLines(text);
        autoTurnRef.current = 0;

        const speakLine = (lineIdx) => {
          if (!isPlayingRef.current) return;
          if (lineIdx >= lines.length) {
            if (bookRef?.current?.pageFlip())
              bookRef.current.pageFlip().flipNext();
            setTimeout(() => speakPageRef.current(index + 1), 1200);
            return;
          }
          const gender = lineIdx % 2 === 0 ? "female" : "male";
          speakUtterance(lines[lineIdx], gender, () => {
            setTimeout(() => speakLine(lineIdx + 1), 200);
          });
        };

        speakLine(0);
      } else {
        // 🎙️ Fixed mode: always reads from ref so switching mid-story works
        speakUtterance(text, genderModeRef.current, () => {
          if (!isPlayingRef.current) return;
          if (bookRef?.current?.pageFlip())
            bookRef.current.pageFlip().flipNext();
          setTimeout(() => speakPageRef.current(index + 1), 1200);
        });
      }
    },
    [pagesToRender, bookData, speakUtterance, bookRef],
  );

  // Keep the ref always pointing to the latest version
  useEffect(() => { speakPageRef.current = speakPage; });

  const startReading = useCallback(
    (fromIndex) => {
      synthRef.current.cancel();
      const idx = fromIndex !== undefined ? fromIndex : currentIndexRef.current;
      isPlayingRef.current = true;
      setIsPlaying(true);
      setIsPaused(false);
      setTimeout(() => speakPage(idx), 150);
    },
    [speakPage],
  );

  const stopReading = useCallback(() => {
    isPlayingRef.current = false;
    synthRef.current.cancel();
    setIsPlaying(false);
    setIsPaused(false);
  }, []);

  const pauseReading = useCallback(() => {
    synthRef.current.pause();
    setIsPaused(true);
  }, []);

  const resumeReading = useCallback(() => {
    synthRef.current.resume();
    setIsPaused(false);
  }, []);

  // Live voice/speed change — stop current chain, restart same page with new settings
  useEffect(() => {
    if (!isPlaying || isPaused) return;

    // 1) Kill current narration chain so no stale callbacks fire
    isPlayingRef.current = false;
    synthRef.current.cancel();

    // 2) After browser fully clears, re-arm and restart current page
    setTimeout(() => {
      isPlayingRef.current = true;
      speakPageRef.current(currentIndexRef.current);
    }, 250);
  }, [speechRate, genderMode]);

  return (
    <div className="fixed right-12 top-1/2 -translate-y-1/2 flex flex-col items-center z-[60]">
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className={`backdrop-blur-3xl rounded-[3.5rem] border shadow-[0_25px_60px_-15px_rgba(0,0,0,0.12)] p-5 flex flex-col items-center gap-6 w-24 transition-all duration-500 ${
          theme === "dark"
            ? "bg-slate-900/90 border-slate-800"
            : "bg-white/90 border-white/50"
        }`}
      >
        {/* AI Icon */}
        <div
          className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${
            isPlaying && !isPaused
              ? "bg-indigo-600 shadow-lg shadow-indigo-200"
              : "bg-slate-50 border border-slate-100"
          }`}
        >
          <Bot
            className={`w-7 h-7 ${isPlaying && !isPaused ? "text-white animate-pulse" : "text-slate-400"}`}
          />
        </div>

        <div
          className={`w-full h-px ${theme === "dark" ? "bg-white/5" : "bg-slate-100"}`}
        />

        {/* Play / Pause / Resume */}
        <button
          onClick={() => {
            if (!isPlaying) startReading();
            else if (isPaused) resumeReading();
            else pauseReading();
          }}
          className="flex flex-col items-center gap-3 group active:scale-95 transition-transform"
        >
          <div
            className={`w-16 h-16 rounded-full border-[4px] flex items-center justify-center transition-all duration-300 ${
              isPlaying && !isPaused
                ? "border-rose-100 bg-rose-50"
                : "border-indigo-50 group-hover:border-indigo-100 bg-white"
            }`}
          >
            {!isPlaying || isPaused ? (
              <Play className="w-6 h-6 fill-indigo-600 text-indigo-600 translate-x-0.5" />
            ) : (
              <Pause className="w-6 h-6 fill-rose-500 text-rose-500" />
            )}
          </div>
          <span
            className={`text-[9px] font-black uppercase tracking-[0.2em] ${
              isPlaying && !isPaused
                ? "text-rose-500"
                : "text-slate-400 group-hover:text-indigo-600"
            }`}
          >
            {!isPlaying ? "Listen" : isPaused ? "Resume" : "Pause"}
          </span>
        </button>

        {/* Stop (only when active) */}
        {isPlaying && (
          <button
            onClick={stopReading}
            className="flex flex-col items-center gap-1.5 active:scale-95 group"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center group-hover:bg-rose-50 group-hover:border-rose-100 transition-all">
              <Square className="w-4 h-4 fill-slate-400 text-slate-400 group-hover:fill-rose-500 group-hover:text-rose-500" />
            </div>
            <span className="text-[7px] font-black text-slate-400 uppercase tracking-widest group-hover:text-rose-500">
              Stop
            </span>
          </button>
        )}

        <div
          className={`w-full h-px ${theme === "dark" ? "bg-white/5" : "bg-slate-100"}`}
        />

        {/* Voice Mode Toggle */}
        <button
          onClick={() =>
            setGenderMode((prev) =>
              prev === "auto" ? "male" : prev === "male" ? "female" : "auto",
            )
          }
          className={`flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all w-full select-none ${
            genderMode === "auto"
              ? "bg-indigo-50 border-indigo-100 text-indigo-600"
              : genderMode === "male"
                ? "bg-blue-50 border-blue-100 text-blue-600"
                : "bg-pink-50 border-pink-100 text-pink-600"
          }`}
        >
          {genderMode === "auto" && (
            <>
              <div className="flex items-center gap-1">
                <Users className="w-3 h-3" />
                <User className="w-3 h-3" />
              </div>
              <span className="text-[6px] font-black uppercase tracking-widest leading-tight text-center">
                Auto
                <br />
                Duo
              </span>
            </>
          )}
          {genderMode === "male" && (
            <>
              <Users className="w-4 h-4" />
              <span className="text-[6px] font-black uppercase tracking-widest">
                Male
              </span>
            </>
          )}
          {genderMode === "female" && (
            <>
              <User className="w-4 h-4" />
              <span className="text-[6px] font-black uppercase tracking-widest">
                Female
              </span>
            </>
          )}
        </button>

        {/* Speed */}
        <button
          onClick={() => {
            const speeds = [0.5, 1.0, 1.5, 2.0];
            setSpeechRate(
              speeds[(speeds.indexOf(speechRate) + 1) % speeds.length],
            );
          }}
          className="flex flex-col items-center gap-2 p-3 rounded-2xl border bg-slate-50 border-slate-100 text-slate-600 hover:bg-white transition-all w-full select-none"
        >
          <span className="text-[7px] font-black opacity-40 uppercase tracking-tighter">
            Speed
          </span>
          <span className="text-[10px] font-black tracking-tight">
            {speechRate.toFixed(1)}x
          </span>
        </button>
      </motion.div>
    </div>
  );
};

export default AISmartReader;
