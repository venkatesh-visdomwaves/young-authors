import React, { useState, useRef, useEffect, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useTheme } from "../../utils/ThemeContext";
import {
  LayoutTemplate,
  Image as ImageIcon,
  Type,
  Palette,
  Layers,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Plus,
  Save,
  Download,
  Share2,
  Trash2,
  Sticker,
  HelpCircle,
  Eye,
  Settings,
  Undo,
  Redo,
  Minus,
  Maximize2,
  Minimize2,
  Type as TypeIcon,
  Smile,
  Mountain,
  PanelLeft,
  PanelRight,
  MousePointer2,
  Table as TableIcon,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  CaseSensitive,
  Crop as CropIcon,
  Move,
  X,
  Check,
  FilePlus,
  Users,
  MessageSquare,
  UserCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ReactCrop, { centerCrop, makeAspectCrop } from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";

// Design Constants
const PAGE_RATIO = 1.414; // A4 Ratio
const PAGE_BASE_WIDTH = 650;
const PAGE_BASE_HEIGHT = PAGE_BASE_WIDTH * PAGE_RATIO;

const BookStudio = ({ predefinedData }) => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  // State
  const [pages, setPages] = useState([
    {
      id: 1,
      isCover: true,
      content: `
        <div style="height: 100%; width: 100%; display: flex; flex-direction: column; position: relative; color: white; text-align: center; overflow: hidden;">
          <!-- BACKGROUND IMAGE -->
          <div style="position: absolute; inset: 0; z-index: 0;">
            <img src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=800&auto=format&fit=crop" style="width: 100%; height: 100%; object-fit: cover;" alt="Cover Background" />
            <div style="position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(0,0,0,0.5), transparent, rgba(0,0,0,0.8));"></div>
          </div>

          
          <!-- CONTENT OVERLAY -->
          <div style="position: relative; z-index: 10; height: 100%; display: flex; flex-direction: column; justify-content: space-between; padding: 40px 30px;">
            <div style="font-weight: 800; letter-spacing: 0.5em; font-size: 11px; text-transform: uppercase; opacity: 0.9;">Nation Young Author Presents</div>
            
            <div style="padding-top: 40px;">
              <h1 style="font-size: 5rem; font-weight: 900; line-height: 1; margin-bottom: 15px; text-shadow: 0 10px 30px rgba(0,0,0,0.6); color: white;">${predefinedData?.basics?.title || "STORY TITLE"}</h1>
              <h2 style="font-size: 2rem; font-weight: 500; opacity: 0.9; text-shadow: 0 2px 15px rgba(0,0,0,0.5); font-style: italic;">${predefinedData?.basics?.subtitle || "Your story starts here..."}</h2>
            </div>
            
            <div style="padding-bottom: 20px;">
              <div style="font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.3em; margin-bottom: 10px; opacity: 0.8;">A Tale Written By</div>
              <div style="font-size: 3.5rem; font-weight: 900; font-family: 'Handwriting', cursive; color: white; text-shadow: 0 4px 10px rgba(0,0,0,0.3);">${predefinedData?.basics?.author || predefinedData?.author || "AUTHOR NAME"}</div>
            </div>
          </div>
        </div>
      `,
      background: "#312e81",
      photo: null,
    },
    {
      id: 2,
      content:
        '<h2 style="font-size: 1.5rem; font-weight: 800; color: #1e293b; margin-bottom: 20px;">Chapter 1</h2><p style="font-size: 1.1rem; color: #475569; leading: 1.8;">Once upon a time, your journey begins here...</p>',
      background: "#ffffff",
      photo: null,
    },
    { id: 3, content: "", background: "#ffffff", photo: null },
    { id: 4, content: "", background: "#ffffff", photo: null },
  ]);
  const location = useLocation();

  const [hasLoaded, setHasLoaded] = useState(false);

  // Load persisted state on mount
  useEffect(() => {
    const savedPages = localStorage.getItem("storybook_draft_pages");
    const navigationStatePages = location.state?.pages;

    if (navigationStatePages) {
      const filtered = navigationStatePages.filter((p) => !p.isEnd);
      setPages(filtered);
      // Immediately save navigation state to local storage as well for robustness
      localStorage.setItem("storybook_draft_pages", JSON.stringify(filtered));
    } else if (savedPages) {
      try {
        setPages(JSON.parse(savedPages));
      } catch (e) {
        console.error("Failed to load saved pages", e);
      }
    }
    setHasLoaded(true);
  }, [location.state]);

  // Persist state on change + push to undo history
  useEffect(() => {
    if (hasLoaded && pages.length > 0) {
      try {
        localStorage.setItem("storybook_draft_pages", JSON.stringify(pages));
        pushHistory(pages);
      } catch (e) {
        console.warn(
          "Local storage quota exceeded. Draft may not be fully saved.",
          e,
        );
      }
    }
  }, [pages, hasLoaded]);

  const [currentPageIndex, setCurrentPageIndex] = useState(0); // Index 0 = Cover
  const [activeSidebarTab, setActiveSidebarTab] = useState("Modules");
  const [zoom, setZoom] = useState(0.7);
  const tabScrollRef = useRef(null);
  const [isSaving, setIsSaving] = useState(false);
  const containerRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);

  // Undo / Redo History
  const historyRef = useRef([]);
  const historyIndexRef = useRef(-1);
  const isUndoRedoRef = useRef(false);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  const pushHistory = (newPages) => {
    if (isUndoRedoRef.current) return;
    // Trim any redo states ahead
    historyRef.current = historyRef.current.slice(
      0,
      historyIndexRef.current + 1,
    );
    historyRef.current.push(JSON.stringify(newPages));
    // Cap at 50 steps
    if (historyRef.current.length > 50) historyRef.current.shift();
    historyIndexRef.current = historyRef.current.length - 1;
    setCanUndo(historyIndexRef.current > 0);
    setCanRedo(false);
  };

  const handleUndo = () => {
    if (historyIndexRef.current <= 0) return;
    historyIndexRef.current -= 1;
    isUndoRedoRef.current = true;
    const restored = JSON.parse(historyRef.current[historyIndexRef.current]);
    setPages(restored);
    setCanUndo(historyIndexRef.current > 0);
    setCanRedo(true);
    isUndoRedoRef.current = false;
  };

  const handleRedo = () => {
    if (historyIndexRef.current >= historyRef.current.length - 1) return;
    historyIndexRef.current += 1;
    isUndoRedoRef.current = true;
    const restored = JSON.parse(historyRef.current[historyIndexRef.current]);
    setPages(restored);
    setCanUndo(true);
    setCanRedo(historyIndexRef.current < historyRef.current.length - 1);
    isUndoRedoRef.current = false;
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().catch((err) => {
        console.error(`Full-screen error: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const [showSidebar, setShowSidebar] = useState(true);
  const [showCoverPresets, setShowCoverPresets] = useState(false);
  const [activeEditorIndex, setActiveEditorIndex] = useState(0);
  const [activeTheme, setActiveTheme] = useState("Modern");
  const [activeFormats, setActiveFormats] = useState({});
  const [activeFont, setActiveFont] = useState("Default (Sans)");
  const [activeFontSize, setActiveFontSize] = useState("16pt");
  const [showFontMenu, setShowFontMenu] = useState(false);
  const [showFontSizeMenu, setShowFontSizeMenu] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [showCropModal, setShowCropModal] = useState(false);
  const [imageStyle, setImageStyle] = useState({});
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const activePageRef = useRef(null);
  const [sidebarGroup, setSidebarGroup] = useState(0);
  const [recentColors, setRecentColors] = useState([
    "#6366f1",
    "#ec4899",
    "#8b5cf6",
    "#10b981",
    "#f59e0b",
  ]);
  const [recentTextColors, setRecentTextColors] = useState([
    "#1e293b",
    "#6366f1",
    "#ef4444",
    "#22c55e",
    "#f59e0b",
  ]);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const PAGES_PER_GROUP = 10;

  // Keyboard shortcuts: Ctrl+Z = Undo, Ctrl+Y / Ctrl+Shift+Z = Redo
  useEffect(() => {
    const handleKeyboard = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "z" && !e.shiftKey) {
        e.preventDefault();
        handleUndo();
      } else if (
        (e.ctrlKey || e.metaKey) &&
        (e.key === "y" || (e.key === "z" && e.shiftKey))
      ) {
        e.preventDefault();
        handleRedo();
      }
    };
    window.addEventListener("keydown", handleKeyboard);
    return () => window.removeEventListener("keydown", handleKeyboard);
  }, [canUndo, canRedo]);

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      const mob = window.innerWidth < 1024;
      setIsMobile(mob);
      if (mob) {
        setShowSidebar(false);
        setZoom(mob ? 0.45 : 0.7);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const FONTS = [
    { label: "Default (Sans)", family: "Nunito, sans-serif" },
    { label: "Storybook (Serif)", family: "'Crimson Pro', serif" },
    { label: "Typewriter (Mono)", family: "'Courier Prime', monospace" },
    { label: "Handwriting (Cursive)", family: "'Dancing Script', cursive" },
    { label: "Playful", family: "'Fredoka', sans-serif" },
  ];

  const FONT_SIZES = ["10pt", "13pt", "16pt", "18pt", "24pt", "32pt", "48pt"];

  // Refs
  const editorRefs = useRef([]);
  const selectionRef = useRef(null);

  const saveSelection = () => {
    const sel = window.getSelection();
    if (sel.rangeCount > 0) {
      const range = sel.getRangeAt(0);

      // Get all editors on the current spread
      const currentEditors =
        currentPageIndex === 0
          ? [editorRefs.current[0]]
          : [
              editorRefs.current[currentPageIndex],
              editorRefs.current[currentPageIndex + 1],
            ];

      // Check if selection is inside any of the visible editors
      const isInside = currentEditors.some((editor) =>
        editor?.contains(range.commonAncestorContainer),
      );

      if (isInside) {
        selectionRef.current = range.cloneRange();
      }
    }
  };

  const execCmd = (cmd, val = null) => {
    // Ensure we have a valid index for the current view
    let targetIndex = activeEditorIndex;
    if (currentPageIndex !== 0 && targetIndex === 0) {
      targetIndex = currentPageIndex;
    }

    const editor = editorRefs.current[targetIndex];
    if (editor) {
      editor.focus();

      // Only restore selection if it's lost and we have a saved one
      const sel = window.getSelection();
      if (!sel.rangeCount || !editor.contains(sel.anchorNode)) {
        if (selectionRef.current) {
          sel.removeAllRanges();
          sel.addRange(selectionRef.current);
        }
      }

      document.execCommand(cmd, false, val);

      checkFormats();
      saveSelection();
    }
  };

  const checkFormats = () => {
    const formats = {
      bold: document.queryCommandState("bold"),
      italic: document.queryCommandState("italic"),
      underline: document.queryCommandState("underline"),
      strikethrough: document.queryCommandState("strikethrough"),
      justifyLeft: document.queryCommandState("justifyLeft"),
      justifyCenter: document.queryCommandState("justifyCenter"),
      justifyRight: document.queryCommandState("justifyRight"),
      justifyFull: document.queryCommandState("justifyFull"),
      insertUnorderedList: document.queryCommandState("insertUnorderedList"),
      insertOrderedList: document.queryCommandState("insertOrderedList"),
    };
    setActiveFormats(formats);
  };

  const handleFontFamily = (font) => {
    setActiveFont(font.label);
    const editor = editorRefs.current[activeEditorIndex];
    if (editor) {
      editor.focus();
      if (selectionRef.current) {
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(selectionRef.current);
      }
      document.execCommand("fontName", false, font.family);
      setShowFontMenu(false);
      saveSelection();
    }
  };

  const handleFontSize = (size) => {
    setActiveFontSize(size);
    const editor = editorRefs.current[activeEditorIndex];
    if (editor) {
      editor.focus();
      if (selectionRef.current) {
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(selectionRef.current);
      }

      document.execCommand("fontSize", false, "7");
      const fontElements = document.getElementsByTagName("font");
      for (let i = 0; i < fontElements.length; i++) {
        if (fontElements[i].size === "7") {
          fontElements[i].removeAttribute("size");
          fontElements[i].style.fontSize = size;
        }
      }

      setShowFontSizeMenu(false);
      saveSelection();
      checkFormats();
    }
  };

  useEffect(() => {
    const handleClickOutside = () => {
      setShowFontMenu(false);
      setShowFontSizeMenu(false);
    };
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, []);

  // Initialize editor contents on page turn or state change
  useEffect(() => {
    const updateEditor = (index) => {
      const editor = editorRefs.current[index];
      if (editor) {
        // Only update the DOM if the editor is NOT currently focused.
        // This prevents React re-renders from resetting the cursor.
        if (document.activeElement !== editor) {
          const content = pages[index]?.content || "";
          if (editor.innerHTML !== content) {
            editor.innerHTML = content;
          }
        }
      }
    };

    if (currentPageIndex === 0) {
      updateEditor(0);
    } else {
      updateEditor(currentPageIndex);
      updateEditor(currentPageIndex + 1);
    }
  }, [currentPageIndex, pages]);

  // Sync active editor when page turns
  useEffect(() => {
    if (currentPageIndex === 0) {
      setActiveEditorIndex(0);
    } else {
      // Default to the left page of the spread
      setActiveEditorIndex(currentPageIndex);
    }

    // Update sidebar group when page turns
    setSidebarGroup(Math.floor(currentPageIndex / PAGES_PER_GROUP));
  }, [currentPageIndex]);
  const props = [
    { id: "p1", name: "Star", icon: "⭐" },
    { id: "p2", name: "Heart", icon: "❤️" },
    { id: "p3", name: "Dog", icon: "🐕" },
    { id: "p4", name: "Cat", icon: "🐈" },
    { id: "p5", name: "Tree", icon: "🌳" },
    { id: "p6", name: "Cloud", icon: "☁️" },
    { id: "p7", name: "Sun", icon: "☀️" },
    { id: "p8", name: "Rocket", icon: "🚀" },
    { id: "p9", name: "Balloon", icon: "🎈" },
  ];

  const backgrounds = [
    { name: "White", color: "#ffffff" },
    { name: "Cream", color: "#fffcf2" },
    { name: "Paper", color: "#f5f5f4" },
    { name: "Midnight", color: "#0f172a" },
    { name: "Indigo", color: "#312e81" },
    { name: "Royal", color: "#1e1b4b" },
    { name: "Ocean", color: "#075985" },
    { name: "Forest", color: "#064e3b" },
    { name: "Wine", color: "#450a0a" },
    { name: "Soft Sky", color: "#e0f2fe" },
    { name: "Rose Petal", color: "#fdf2f8" },
    { name: "Mint", color: "#f0fdf4" },
    { name: "Gold", color: "#fef3c7" },
    { name: "Lavender", color: "#f5f3ff" },
  ];

  const photos = [
    {
      id: "img1",
      url: "https://i.pinimg.com/736x/20/1e/3f/201e3f377598b9536f4646bb9a92da37.jpg",
      name: "The village",
    },
    {
      id: "img2",
      url: "https://i.pinimg.com/1200x/fb/d6/2e/fbd62e391080abf9c0fe36854a0d1221.jpg",
      name: "Mountains",
    },
    {
      id: "img3",
      url: "https://i.pinimg.com/736x/f5/1b/70/f51b70df63a91f26cdecad09e3909aaf.jpg",
      name: "Lake",
    },
    {
      id: "img4",
      url: "https://i.pinimg.com/736x/31/81/2a/31812a4684c7eb1eb5c79947417c48ef.jpg",
      name: "Space",
    },
    {
      id: "img5",
      url: "https://i.pinimg.com/736x/64/cf/b0/64cfb0379af28431a07a320e0daacb84.jpg",
      name: "Puppy",
    },
    {
      id: "img6",
      url: "https://i.pinimg.com/736x/16/b1/2c/16b12cdf38be6c4b3b66adae78443cf1.jpg",
      name: "Cat",
    },
  ];

  // Actions
  const addPage = () => {
    const newPage1 = {
      id: Date.now(),
      content: "",
      background: "#ffffff",
      illustration: null,
    };
    const newPage2 = {
      id: Date.now() + 1,
      content: "",
      background: "#ffffff",
      illustration: null,
    };
    setPages([...pages, newPage1, newPage2]);
    setCurrentPageIndex(pages.length);
  };

  const insertPageAt = (afterIndex) => {
    const newPage = {
      id: Date.now(),
      content: "",
      background: "#ffffff",
      illustration: null,
    };
    const newPages = [...pages];
    newPages.splice(afterIndex + 1, 0, newPage);
    setPages(newPages);
    // Navigate to the newly inserted page
    const newPageNavIndex =
      afterIndex + 1 === 0 ? 0 : Math.floor(afterIndex / 2) * 2 + 1;
    setCurrentPageIndex(newPageNavIndex);
  };

  const movePage = (index, direction) => {
    if (index === 0) return; // Cannot move cover

    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex <= 0 || targetIndex >= pages.length) return;

    const newPages = [...pages];
    // Swap pages
    const temp = newPages[index];
    newPages[index] = newPages[targetIndex];
    newPages[targetIndex] = temp;

    setPages(newPages);

    // If the active page was moved, follow it
    if (currentPageIndex === index) {
      setCurrentPageIndex(targetIndex);
    } else if (currentPageIndex === targetIndex) {
      setCurrentPageIndex(index);
    }
  };

  const deletePage = (index) => {
    if (pages.length <= 2 || index === 0) return; // Don't delete cover or leave less than 2 pages
    const newPages = pages.filter((_, i) => i !== index);
    setPages(newPages);
    // Adjust navigation: if we deleted a page, move to the nearest valid spread
    setCurrentPageIndex(Math.max(0, index - (index % 2 === 0 ? 2 : 1)));
  };

  const updatePageContent = (index, content) => {
    const newPages = [...pages];
    newPages[index].content = content;
    setPages(newPages);
  };

  const setPageBackground = (color) => {
    const newPages = [...pages];
    const targetIdx = activeEditorIndex;

    if (newPages[targetIdx]) {
      newPages[targetIdx].background = color;

      // Special handling for the Cover Page (index 0) due to its template structure
      if (targetIdx === 0) {
        const editor = editorRefs.current[0];
        if (editor) {
          // 1. Try to find the root container div
          const rootDiv = editor.querySelector("div");
          if (rootDiv) {
            rootDiv.style.background = color;

            // 2. Also check if it's one of our split/gradient models
            // and update any secondary color-fill divs
            const bgDivs = rootDiv.querySelectorAll("div");
            bgDivs.forEach((div) => {
              // Only update if it was already carrying a color-based background (not an image wrapper)
              if (
                div.style.background.includes("linear-gradient") ||
                div.style.backgroundColor ||
                div.style.background
              ) {
                div.style.background = color;
              }
            });

            // 3. Persist the modified HTML back to the page state
            newPages[0].content = editor.innerHTML;
          }
        }
      }

      setPages(newPages);
    }
  };

  const checkOverflow = (index) => {
    const editor = editorRefs.current[index];
    if (!editor || index === 0) return;

    // Use actual scrollHeight vs container clientHeight
    if (editor.scrollHeight > editor.clientHeight) {
      const children = Array.from(editor.childNodes);
      let fitNodes = [];
      let overflowNodes = [];
      let reachedLimit = false;

      // Create a temporary measuring container with identical styling
      const measure = document.createElement("div");
      const editorStyle = window.getComputedStyle(editor);
      measure.className = editor.className;
      measure.style.width = editorStyle.width;
      measure.style.padding = editorStyle.padding;
      measure.style.boxSizing = editorStyle.boxSizing;
      measure.style.fontFamily = editorStyle.fontFamily;
      measure.style.fontSize = editorStyle.fontSize;
      measure.style.lineHeight = editorStyle.lineHeight;
      measure.style.textAlign = editorStyle.textAlign;
      measure.style.whiteSpace = "pre-wrap";
      measure.style.wordBreak = "break-word";
      measure.style.position = "absolute";
      measure.style.visibility = "hidden";
      measure.style.top = "-9999px";
      measure.style.left = "-9999px";
      document.body.appendChild(measure);

      for (let node of children) {
        if (reachedLimit) {
          overflowNodes.push(node.cloneNode(true));
          continue;
        }

        const clone = node.cloneNode(true);
        measure.appendChild(clone);

        if (measure.scrollHeight > editor.clientHeight) {
          reachedLimit = true;
          measure.removeChild(clone);

          // Word-level split for paragraphs and headers
          if (
            node.nodeType === 1 &&
            (node.tagName === "P" || /^H[1-6]$/.test(node.tagName))
          ) {
            const words = (node.innerText || "").split(" ");
            const fitPara = node.cloneNode(false);
            const overflowPara = node.cloneNode(false);

            measure.appendChild(fitPara);
            let lastFitText = "";
            let splitIndex = 0;

            for (let i = 0; i < words.length; i++) {
              const testText =
                lastFitText + (lastFitText ? " " : "") + words[i];
              fitPara.innerText = testText;
              if (measure.scrollHeight > editor.clientHeight) {
                splitIndex = i;
                break;
              }
              lastFitText = testText;
              if (i === words.length - 1) splitIndex = words.length;
            }

            fitPara.innerText = words.slice(0, splitIndex).join(" ");
            overflowPara.innerText = words.slice(splitIndex).join(" ");

            if (fitPara.innerText.trim()) fitNodes.push(fitPara);
            if (overflowPara.innerText.trim()) overflowNodes.push(overflowPara);
          } else {
            // Move whole unsplittable nodes (images, stickers, etc.)
            overflowNodes.push(clone);
          }
        } else {
          fitNodes.push(clone);
        }
      }
      document.body.removeChild(measure);

      if (reachedLimit) {
        const fitHtml = fitNodes
          .map((n) => (n.nodeType === 3 ? n.textContent : n.outerHTML))
          .join("");
        const overflowHtml = overflowNodes
          .map((n) => (n.nodeType === 3 ? n.textContent : n.outerHTML))
          .join("");

        const newPages = [...pages];
        newPages[index].content = fitHtml;
        editor.innerHTML = fitHtml;

        const nextIndex = index + 1;
        if (nextIndex < newPages.length) {
          newPages[nextIndex].content =
            overflowHtml + (newPages[nextIndex].content || "");
          setPages(newPages);

          // Focus the next page
          setTimeout(() => {
            const nextEditor = editorRefs.current[nextIndex];
            if (nextEditor) {
              nextEditor.focus();
              const sel = window.getSelection();
              const range = document.createRange();
              range.selectNodeContents(nextEditor);
              range.collapse(true);
              sel.removeAllRanges();
              sel.addRange(range);
            }
          }, 100);
        } else {
          // Create a new spread if we're at the end
          const p1 = {
            id: Date.now(),
            content: overflowHtml,
            background: "#ffffff",
          };
          const p2 = {
            id: Date.now() + 1,
            content: "",
            background: "#ffffff",
          };
          setPages([...newPages, p1, p2]);

          // Move view to next spread
          setTimeout(() => {
            setCurrentPageIndex(nextIndex);
          }, 100);
        }
      }
    }
  };

  const syncCurrentEditors = () => {
    const newPages = [...pages];
    let changed = false;

    // Check cover
    const coverEditor = editorRefs.current[0];
    if (coverEditor && newPages[0].content !== coverEditor.innerHTML) {
      newPages[0].content = coverEditor.innerHTML;
      changed = true;
    }

    // Check current spread
    const idx1 = currentPageIndex;
    const editor1 = editorRefs.current[idx1];
    if (
      editor1 &&
      newPages[idx1] &&
      newPages[idx1].content !== editor1.innerHTML
    ) {
      newPages[idx1].content = editor1.innerHTML;
      changed = true;
    }

    const idx2 = currentPageIndex + 1;
    const editor2 = editorRefs.current[idx2];
    if (
      editor2 &&
      newPages[idx2] &&
      newPages[idx2].content !== editor2.innerHTML
    ) {
      newPages[idx2].content = editor2.innerHTML;
      changed = true;
    }

    if (changed) setPages(newPages);
    return newPages; // Return updated array for immediate use
  };

  const handleSave = () => {
    syncCurrentEditors();
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 1500);
  };

  const fileInputRef = useRef(null);

  const insertElement = (html, targetIndex = null) => {
    let idx = targetIndex;
    if (idx === null) {
      // Use activeEditorIndex if it's one of the currently visible editors
      const visibleIndices =
        currentPageIndex === 0 ? [0] : [currentPageIndex, currentPageIndex + 1];

      if (visibleIndices.includes(activeEditorIndex)) {
        idx = activeEditorIndex;
      } else {
        idx = currentPageIndex === 0 ? 0 : currentPageIndex;
      }
    }

    const editor = editorRefs.current[idx];
    if (editor) {
      editor.focus();
      if (selectionRef.current) {
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(selectionRef.current);
      }
      document.execCommand("insertHTML", false, html);
      saveSelection();
      // Check for overflow after insertion
      setTimeout(() => checkOverflow(idx), 10);
    }
  };

  const generateTOC = () => {
    // Sync all editors first to ensure we have current content
    const currentPages = syncCurrentEditors();

    const chapters = [];
    currentPages.forEach((page, index) => {
      if (page.isCover) return;

      // Use a DOM parser to extract headers
      const parser = new DOMParser();
      const doc = parser.parseFromString(page.content, "text/html");
      const headers = doc.querySelectorAll("h2, h3");

      headers.forEach((h) => {
        const text = h.innerText.trim();
        // Skip placeholders
        if (text && text !== "Chapter Title") {
          chapters.push({ title: text, page: index + 1 });
        }
      });
    });

    let tocHtml = `<br/><div class="toc-element" style="border: 4px double #e2e8f0; border-radius: 20px; padding: 40px; background: #f8fafc; margin: 30px 0; page-break-inside: avoid;">
      <h3 style="text-align: center; margin-bottom: 30px; font-weight: 900; color: #1e293b; text-transform: uppercase; letter-spacing: 2px;">Table of Contents</h3>
      <div style="display: flex; flex-direction: column; gap: 15px;">`;

    if (chapters.length > 0) {
      chapters.forEach((ch) => {
        tocHtml += `
          <div style="display: flex; justify-content: space-between; border-bottom: 2px dotted #cbd5e1; padding-bottom: 8px; align-items: flex-end;">
            <span style="font-weight: 800; color: #334155; font-size: 1.1rem; flex: 1; padding-right: 15px;">${ch.title}</span>
            <span style="font-weight: 800; color: #6366f1; font-size: 1rem; white-space: nowrap;">Page ${ch.page}</span>
          </div>`;
      });
    } else {
      tocHtml += `
        <div style="text-align: center; padding: 20px;">
          <p style="font-style: italic; color: #94a3b8; font-size: 0.9rem; margin-bottom: 15px;">No chapters found yet!</p>
          <div style="font-size: 0.8rem; color: #64748b; background: #fff; padding: 15px; border-radius: 12px; border: 1px solid #e2e8f0;">
            <strong>How to use:</strong><br/>
            Use the "Create Chapters" tool in the sidebar first. 
            Once you have chapter titles on your pages, click "Table of Contents" again to generate this list automatically.
          </div>
        </div>`;
    }

    tocHtml += `</div></div><p><br/></p>`;
    insertElement(tocHtml);
  };

  const EditorButton = ({ icon: Icon, title, active, action }) => (
    <button
      onMouseDown={(e) => {
        e.preventDefault();
        action();
      }}
      className={`w-8 h-8 flex items-center justify-center rounded-lg transition-all duration-300 ${
        active
          ? "bg-indigo-600 text-white shadow-[0_4px_12px_rgba(79,70,229,0.3)] transform scale-105 active:scale-95"
          : theme === "dark"
            ? "text-slate-500 hover:bg-slate-800 hover:text-indigo-400 active:scale-90"
            : "text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 active:scale-90"
      }`}
      title={title}
    >
      <Icon className={active ? "w-4 h-4 stroke-[3px]" : "w-4 h-4"} />
    </button>
  );

  const SidebarButton = ({ icon: Icon, label, iconBg, iconColor, onClick }) => (
    <button
      onMouseDown={(e) => {
        e.preventDefault();
        onClick();
      }}
      className={`w-full flex items-center gap-4 py-2.5 px-3 rounded-xl transition-all group ${
        theme === "dark" ? "hover:bg-slate-800" : "hover:bg-slate-50/80"
      }`}
    >
      <div
        className={`p-2.5 rounded-xl border ${iconBg} ${iconColor} shadow-sm flex items-center justify-center group-hover:scale-105 transition-transform ${
          theme === "dark" ? "border-slate-800" : "border-slate-100"
        }`}
      >
        <Icon className="w-[18px] h-[18px]" strokeWidth={2.5} />
      </div>
      <span
        className={`font-bold text-[15px] leading-none ${
          theme === "dark"
            ? "text-slate-300 group-hover:text-white"
            : "text-slate-700"
        }`}
      >
        {label}
      </span>
    </button>
  );

  const MODULES = [
    {
      icon: LayoutTemplate,
      label: "Cover Page Creator",
      iconBg: "bg-amber-50",
      iconColor: "text-amber-600",
      action: () => setShowCoverPresets(true),
    },
    {
      icon: FilePlus,
      label: "Create Chapters",
      iconBg: "bg-indigo-100/50",
      iconColor: "text-indigo-600",
      action: () =>
        insertElement(
          '<br/><h2 style="font-size: 2.25rem; font-weight: 900; color: #1e293b; margin-bottom: 1rem; border-bottom: 4px solid #f1f5f9; padding-bottom: 8px;">Chapter Title</h2><p style="font-size: 1.1rem; color: #475569; line-height: 1.8;">Once upon a time, your journey begins here...</p><p><br/></p>',
        ),
    },
    {
      icon: Users,
      label: "Add Characters",
      iconBg: "bg-rose-50",
      iconColor: "text-rose-600",
      action: () =>
        insertElement(
          '<br/><div style="padding: 15px; border-left: 5px solid #e11d48; background: #fff1f2; border-radius: 8px; margin: 15px 0;"><p style="font-size: 1rem; color: #881337;"><strong>[Character Name]:</strong> Role/Description of your character here.</p></div><p><br/></p>',
        ),
    },
    {
      icon: ImageIcon,
      label: "Add Scenes",
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
      action: () =>
        insertElement(
          '<br/><div style="text-align: center; font-style: italic; color: #334155; margin: 20px 0; padding: 10px; border-top: 1px solid #e2e8f0; border-bottom: 1px solid #e2e8f0;"><p>[Scene Setting: Time and Place]</p></div><p><br/></p>',
        ),
    },
    {
      icon: MessageSquare,
      label: "Dialogue Writer",
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
      action: () =>
        insertElement(
          '<br/><p style="margin: 10px 0;"><strong>[Name]:</strong> "Enter their dialogue here..."</p><p><br/></p>',
        ),
    },
    {
      icon: UserCircle,
      label: "Author Bio Section",
      iconBg: "bg-violet-50",
      iconColor: "text-violet-600",
      action: () =>
        insertElement(
          `<br/><div style="padding: 40px; border: 4px double #e2e8f0; border-radius: 20px; background: #fff; margin: 30px 0;">
            <div style="text-align: center;">
              <h3 style="font-size: 1.8rem; font-weight: 900; color: #1e293b; margin-bottom: 15px; text-transform: uppercase; letter-spacing: 2px;">About the Author</h3>
              <div style="width: 50px; h-px: 2px; background: #6366f1; margin: 0 auto 20px auto; border-radius: 10px;"></div>
              <p style="font-size: 1.1rem; color: #475569; line-height: 1.8; text-align: left;">[Write your biography here. Tell your readers about who you are, what you love, and why you started writing stories!]</p>
            </div>
          </div><p><br/></p>`,
        ),
    },
    {
      icon: List,
      label: "Table of Contents",
      iconBg: "bg-indigo-50",
      iconColor: "text-indigo-600",
      action: generateTOC,
    },
  ];

  const COVER_MODELS = [
    {
      id: "full_bg",
      name: "Full Background Image",
      type: "full",
      previewImg:
        "https://i.pinimg.com/736x/47/e4/5a/47e45ac49883e9d35c1381f1c49304ab.jpg",
      html: `<div style="height: 100%; width: 100%; position: relative; overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; padding: 60px 40px; text-align: center; color: white;"><div style="position: absolute; inset: 0; z-index: 0;"><img src="https://i.pinimg.com/736x/47/e4/5a/47e45ac49883e9d35c1381f1c49304ab.jpg" class="editable-image" style="width: 100%; height: 100%; object-fit: cover;" alt="Cover" /><div style="position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.8));"></div></div><div style="position: relative; z-index: 10;"><h1 style="font-size: 3rem; font-weight: 900; line-height: 1.1; margin-bottom: 20px;">BOOK TITLE</h1><h3 style="font-size: 1.2rem; opacity: 0.8;">The Great Adventure</h3></div><div style="position: relative; z-index: 10;"><p style="font-size: 12px; letter-spacing: 3px; font-weight: 700; color: #fff; text-transform: uppercase;">By</p><p style="font-size: 2.2rem; font-family: 'Dancing Script', cursive; margin-top: 5px;">Author Name</p></div></div><p><br/></p>`,
    },
    {
      id: "split_classic",
      name: "Split Narrative Spread",
      type: "half",
      previewImg:
        "https://i.pinimg.com/1200x/ed/1d/ca/ed1dcaf590490d15d86ed06bbdf0e198.jpg",
      html: `<div style="height: 100%; width: 100%; display: flex; flex-direction: column; background: white; overflow: hidden;"><div style="height: 50%; width: 100%; overflow: hidden;"><img src="https://i.pinimg.com/1200x/ed/1d/ca/ed1dcaf590490d15d86ed06bbdf0e198.jpg" class="editable-image" style="width: 100%; height: 100%; object-fit: cover;" alt="Cover" /></div><div style="height: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 40px; text-align: center;"><h1 style="font-size: 2.5rem; font-weight: 900; color: #1e293b; margin-bottom: 10px;">TITLE</h1><div style="width: 60px; height: 4px; background: #6366f1; margin: 15px 0;"></div><p style="font-size: 1.1rem; color: #64748b; font-style: italic; font-weight: 600;">Subtitle here</p><p style="margin-top: 30px; font-weight: 800; color: #475569; font-size: 12px;">A STORY BY AUTHOR NAME</p></div></div><p><br/></p>`,
    },
    {
      id: "aura_circle",
      name: "Aura Circle Portrait",
      type: "circle",
      previewImg:
        "https://i.pinimg.com/736x/e4/71/a7/e471a7eab4b7f5e811bfbfea6498651b.jpg",
      html: `<div style="height: 100%; width: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 40px; background: #fafafa; border: 15px solid #fff; box-shadow: inset 0 0 50px rgba(0,0,0,0.05);"><div style="width: 260px; height: 260px; border-radius: 50%; border: 12px solid white; overflow: hidden; box-shadow: 0 20px 40px -10px rgba(0,0,0,0.2); margin-bottom: 30px;"><img src="https://i.pinimg.com/736x/e4/71/a7/e471a7eab4b7f5e811bfbfea6498651b.jpg" class="editable-image" style="width: 100%; height: 100%; object-fit: cover;" alt="Cover" /></div><h1 style="font-size: 3rem; font-weight: 900; color: #1e1b4b; line-height: 1; letter-spacing: -1px;">BOOK TITLE</h1><div style="margin-top: 20px; font-family: 'Georgia', serif; font-style: italic; color: #64748b; font-size: 1.2rem;">The Legend of the Forest</div><div style="margin-top: 40px; display: flex; align-items: center; gap: 12px;"><div style="width: 30px; height: 1px; background: #cbd5e1;"></div><div style="font-weight: 800; text-transform: uppercase; color: #4f46e5; letter-spacing: 2px; font-size: 10px;">AUTHOR NAME</div><div style="width: 30px; height: 1px; background: #cbd5e1;"></div></div></div><p><br/></p>`,
    },
    {
      id: "minimal_modern",
      name: "Minimalist Modern",
      type: "half",
      previewImg:
        "https://i.pinimg.com/736x/46/3d/2e/463d2e42170a8b7c552fd7b6a521970d.jpg",
      html: `<div style="height: 100%; width: 100%; display: flex; flex-direction: column; background: #fff; padding: 50px;"><div style="flex: 1; display: flex; flex-direction: column; justify-content: center;"><p style="font-weight: 900; color: #6366f1; letter-spacing: 3px; font-size: 12px; margin-bottom: 10px;">VOLUME ONE</p><h1 style="font-size: 4rem; font-weight: 900; line-height: 1; color: #0f172a; letter-spacing: -2px;">TITLE</h1><p style="font-size: 1.4rem; color: #94a3b8; font-weight: 500; margin-top: 10px;">By Author Name</p></div><div style="height: 40%; width: 100%; border-radius: 20px; overflow: hidden;"><img src="https://i.pinimg.com/736x/46/3d/2e/463d2e42170a8b7c552fd7b6a521970d.jpg" class="editable-image" style="width: 100%; height: 100%; object-fit: cover;" alt="Cover" /></div></div><p><br/></p>`,
    },
    {
      id: "business_geo",
      name: "Corporate Geometric",
      type: "full",
      previewImg:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200",
      html: `<div style="height: 100%; width: 100%; display: flex; flex-direction: column; background: white; position: relative; overflow: hidden; font-family: sans-serif;"><div style="position: absolute; inset: 15% 0 15% 0; z-index: 1; overflow: hidden;"><img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200" class="editable-image" style="width: 100%; height: 100%; object-fit: cover;" alt="Cover" /></div><div style="position: absolute; top: 0; left: 0; width: 100%; height: 40%; background: white; z-index: 2; clip-path: polygon(0 0, 100% 0, 100% 30%, 40% 100%, 0 60%);"><div style="padding: 50px 40px;"><h1 style="font-size: 2.5rem; font-weight: 900; color: #1e293b; margin: 0; line-height: 1;">TITLE</h1><p style="font-size: 1.4rem; color: #f97316; font-weight: 400; margin-top: 5px;">Creative Book</p></div></div><div style="position: absolute; bottom: 40px; left: 40px; z-index: 20;"><p style="font-size: 1.4rem; font-weight: 800; color: #1e293b;">Book Writer Name</p></div></div><p><br/></p>`,
    },
    {
      id: "golden_wave",
      name: "Golden Premium spread",
      type: "full",
      previewImg:
        "https://images.unsplash.com/photo-1557683316-973673baf926?w=1200",
      html: `<div style="height: 100%; width: 100%; display: flex; flex-direction: column; background: white; position: relative; overflow: hidden; font-family: sans-serif;"><div style="height: 50%; background: #1a365d; padding: 60px 40px 0; text-align: center; color: white; position: relative; z-index: 1;"><h1 style="font-size: 3.5rem; font-weight: 900; color: #d4af37; margin: 0; line-height: 1; letter-spacing: -1px;">BOOK TITLE</h1><p style="font-size: 1rem; letter-spacing: 3px; opacity: 0.8; margin-top: 10px; text-transform: uppercase;">Creative Story Template</p></div><div style="flex: 1; padding: 40px; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; text-align: center;"><div style="color: #d4af37; font-size: 1.6rem; font-weight: 900; letter-spacing: 1px; text-transform: uppercase;">Author Name</div></div></div><p><br/></p>`,
    },
  ];

  const PAGE_LAYOUTS = [
    {
      id: "full_bg",
      name: "Full Background Image",
      type: "full",
      previewImg:
        "https://i.pinimg.com/736x/47/e4/5a/47e45ac49883e9d35c1381f1c49304ab.jpg",
      html: `<div style="height: 100%; width: 100%; position: relative; overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; padding: 60px 40px; text-align: center; color: white;"><div style="position: absolute; inset: 0; z-index: 0;"><img src="https://i.pinimg.com/736x/47/e4/5a/47e45ac49883e9d35c1381f1c49304ab.jpg" class="editable-image" style="width: 100%; height: 100%; object-fit: cover;" alt="Cover" /><div style="position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.8));"></div></div><div style="position: relative; z-index: 10;"><h1 style="font-size: 3rem; font-weight: 900; line-height: 1.1; margin-bottom: 20px;">BOOK TITLE</h1><h3 style="font-size: 1.2rem; opacity: 0.8;">The Great Adventure</h3></div><div style="position: relative; z-index: 10;"><p style="font-size: 12px; letter-spacing: 3px; font-weight: 700; color: #fff; text-transform: uppercase;">By</p><p style="font-size: 2.2rem; font-family: 'Dancing Script', cursive; margin-top: 5px;">Author Name</p></div></div><p><br/></p>`,
    },
    {
      id: "split_classic",
      name: "Split Narrative Spread",
      type: "half",
      previewImg:
        "https://i.pinimg.com/1200x/ed/1d/ca/ed1dcaf590490d15d86ed06bbdf0e198.jpg",
      html: `<div style="height: 100%; width: 100%; display: flex; flex-direction: column; background: white; overflow: hidden;"><div style="height: 50%; width: 100%; overflow: hidden;"><img src="https://i.pinimg.com/1200x/ed/1d/ca/ed1dcaf590490d15d86ed06bbdf0e198.jpg" class="editable-image" style="width: 100%; height: 100%; object-fit: cover;" alt="Cover" /></div><div style="height: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 40px; text-align: center;"><h1 style="font-size: 2.5rem; font-weight: 900; color: #1e293b; margin-bottom: 10px;">TITLE</h1><div style="width: 60px; height: 4px; background: #6366f1; margin: 15px 0;"></div><p style="font-size: 1.1rem; color: #64748b; font-style: italic; font-weight: 600;">Subtitle here</p><p style="margin-top: 30px; font-weight: 800; color: #475569; font-size: 12px;">A STORY BY AUTHOR NAME</p></div></div><p><br/></p>`,
    },
    {
      id: "aura_circle",
      name: "Aura Circle Portrait",
      type: "circle",
      previewImg:
        "https://i.pinimg.com/736x/e4/71/a7/e471a7eab4b7f5e811bfbfea6498651b.jpg",
      html: `<div style="height: 100%; width: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 40px; background: #fafafa; border: 15px solid #fff; box-shadow: inset 0 0 50px rgba(0,0,0,0.05);"><div style="width: 260px; height: 260px; border-radius: 50%; border: 12px solid white; overflow: hidden; box-shadow: 0 20px 40px -10px rgba(0,0,0,0.2); margin-bottom: 30px;"><img src="https://i.pinimg.com/736x/e4/71/a7/e471a7eab4b7f5e811bfbfea6498651b.jpg" class="editable-image" style="width: 100%; height: 100%; object-fit: cover;" alt="Cover" /></div><h1 style="font-size: 3rem; font-weight: 900; color: #1e1b4b; line-height: 1; letter-spacing: -1px;">BOOK TITLE</h1><div style="margin-top: 20px; font-family: 'Georgia', serif; font-style: italic; color: #64748b; font-size: 1.2rem;">The Legend of the Forest</div><div style="margin-top: 40px; display: flex; align-items: center; gap: 12px;"><div style="width: 30px; height: 1px; background: #cbd5e1;"></div><div style="font-weight: 800; text-transform: uppercase; color: #4f46e5; letter-spacing: 2px; font-size: 10px;">AUTHOR NAME</div><div style="width: 30px; height: 1px; background: #cbd5e1;"></div></div></div><p><br/></p>`,
    },
    {
      id: "minimal_modern",
      name: "Minimalist Modern",
      type: "half",
      previewImg:
        "https://i.pinimg.com/736x/46/3d/2e/463d2e42170a8b7c552fd7b6a521970d.jpg",
      html: `<div style="height: 100%; width: 100%; display: flex; flex-direction: column; background: #fff; padding: 50px;"><div style="flex: 1; display: flex; flex-direction: column; justify-content: center;"><p style="font-weight: 900; color: #6366f1; letter-spacing: 3px; font-size: 12px; margin-bottom: 10px;">VOLUME ONE</p><h1 style="font-size: 4rem; font-weight: 900; line-height: 1; color: #0f172a; letter-spacing: -2px;">TITLE</h1><p style="font-size: 1.4rem; color: #94a3b8; font-weight: 500; margin-top: 10px;">By Author Name</p></div><div style="height: 40%; width: 100%; border-radius: 20px; overflow: hidden;"><img src="https://i.pinimg.com/736x/46/3d/2e/463d2e42170a8b7c552fd7b6a521970d.jpg" class="editable-image" style="width: 100%; height: 100%; object-fit: cover;" alt="Cover" /></div></div><p><br/></p>`,
    },
    {
      id: "business_geo",
      name: "Corporate Geometric",
      type: "full",
      previewImg:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200",
      html: `<div style="height: 100%; width: 100%; display: flex; flex-direction: column; background: white; position: relative; overflow: hidden; font-family: sans-serif;"><div style="position: absolute; inset: 15% 0 15% 0; z-index: 1; overflow: hidden;"><img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200" class="editable-image" style="width: 100%; height: 100%; object-fit: cover;" alt="Cover" /></div><div style="position: absolute; top: 0; left: 0; width: 100%; height: 40%; background: white; z-index: 2; clip-path: polygon(0 0, 100% 0, 100% 30%, 40% 100%, 0 60%);"><div style="padding: 50px 40px;"><h1 style="font-size: 2.5rem; font-weight: 900; color: #1e293b; margin: 0; line-height: 1;">TITLE</h1><p style="font-size: 1.4rem; color: #f97316; font-weight: 400; margin-top: 5px;">Creative Book</p></div></div><div style="position: absolute; bottom: 40px; left: 40px; z-index: 20;"><p style="font-size: 1.4rem; font-weight: 800; color: #1e293b;">Book Writer Name</p></div></div><p><br/></p>`,
    },
    {
      id: "golden_wave",
      name: "Golden Premium spread",
      type: "full",
      previewImg:
        "https://images.unsplash.com/photo-1557683316-973673baf926?w=1200",
      html: `<div style="height: 100%; width: 100%; display: flex; flex-direction: column; background: white; position: relative; overflow: hidden; font-family: sans-serif;"><div style="height: 50%; background: #1a365d; padding: 60px 40px 0; text-align: center; color: white; position: relative; z-index: 1;"><h1 style="font-size: 3.5rem; font-weight: 900; color: #d4af37; margin: 0; line-height: 1; letter-spacing: -1px;">BOOK TITLE</h1><p style="font-size: 1rem; letter-spacing: 3px; opacity: 0.8; margin-top: 10px; text-transform: uppercase;">Creative Story Template</p></div><div style="flex: 1; padding: 40px; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; text-align: center;"><div style="color: #d4af37; font-size: 1.6rem; font-weight: 900; letter-spacing: 1px; text-transform: uppercase;">Author Name</div></div></div><p><br/></p>`,
    },
  ];

  const applyPageLayout = (layout) => {
    const targetIdx = activeEditorIndex;
    const editor = editorRefs.current[targetIdx];
    if (editor) {
      editor.innerHTML = layout.html;
      syncCurrentEditors();
    }
  };

  const handlePhotoSelect = (url) => {
    // Special case for front cover - Full Background Layout
    if (currentPageIndex === 0) {
      const editor = editorRefs.current[0];
      // If there's already a model applied with an image, just replace the image src
      if (editor) {
        const coverImg = editor.querySelector("img");
        if (coverImg) {
          coverImg.src = url;
          syncCurrentEditors();
          return;
        }
      }

      const newPages = [...pages];
      newPages[0].content = `
        <div style="height: 100%; width: 100%; display: flex; flex-direction: column; position: relative; color: white; text-align: center; overflow: hidden;">
          <div style="position: absolute; inset: 0; z-index: 0;">
            <img src="${url}" class="editable-image" style="width: 100%; height: 100%; object-fit: cover;" alt="Cover Background" />
            <div style="position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(0,0,0,0.5), transparent, rgba(0,0,0,0.8));"></div>
          </div>
          <div style="position: relative; z-index: 10; height: 100%; display: flex; flex-direction: column; justify-content: space-between; padding: 40px 30px;">
            <div style="font-weight: 800; letter-spacing: 0.5em; font-size: 11px; text-transform: uppercase; opacity: 0.9;">Nation Young Author Presents</div>
            <div style="padding-top: 40px;">
              <h1 style="font-size: 5rem; font-weight: 900; line-height: 1; margin-bottom: 15px; text-shadow: 0 10px 30px rgba(0,0,0,0.6); color: white;">${predefinedData?.basics?.title || "STORY TITLE"}</h1>
              <h2 style="font-size: 2rem; font-weight: 500; opacity: 0.9; text-shadow: 0 2px 15px rgba(0,0,0,0.5); font-style: italic;">${predefinedData?.basics?.subtitle || "Your story starts here..."}</h2>
            </div>
            <div style="padding-bottom: 20px;">
              <div style="font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.3em; margin-bottom: 10px; opacity: 0.8;">A Tale Written By</div>
              <div style="font-size: 3.5rem; font-weight: 900; font-family: 'Handwriting', cursive; color: white; text-shadow: 0 4px 10px rgba(0,0,0,0.3);">${predefinedData?.basics?.author || predefinedData?.author || "AUTHOR NAME"}</div>
            </div>
          </div>
        </div>
      `;
      setPages(newPages);
    } else {
      insertElement(
        `<div class="image-wrapper" contenteditable="false" style="position: relative; margin: 20px auto; display: block; width: 60%; overflow: hidden; border-radius: 12px; line-height: 0; text-align: center;">
          <img src="${url}" class="editable-image" style="width: 100%; display: block; cursor: move; transition: all 0.2s;" alt="Story Image" />
        </div><p><br/></p>`,
      );
    }
  };

  useEffect(() => {
    const handleGlobalClick = (e) => {
      const img = e.target.closest(".editable-image");
      if (img) {
        document
          .querySelectorAll(".editable-image")
          .forEach((el) => el.removeAttribute("data-selected"));
        img.setAttribute("data-selected", "true");
        setSelectedImage(img);
        updateToolbarPos(img);

        // Start move immediately on click
        const wrapper = img.closest(".image-wrapper") || img;
        const rect = wrapper.getBoundingClientRect();
        setDragOffset({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
        setIsDragging(true);
      } else if (
        !e.target.closest(".image-toolbar") &&
        !isDragging &&
        !e.target.closest(".crop-modal-content")
      ) {
        document
          .querySelectorAll(".editable-image")
          .forEach((el) => el.removeAttribute("data-selected"));
        setSelectedImage(null);
      }
    };

    const handleMouseMove = (e) => {
      if (isDragging) {
        const liveImg = document.querySelector(
          '.editable-image[data-selected="true"]',
        );
        if (!liveImg) return;

        const wrapper = liveImg.closest(".image-wrapper") || liveImg;
        const editor = wrapper.closest("[contenteditable]");
        if (!editor) return;

        const rect = editor.getBoundingClientRect();
        const wrapperRect = wrapper.getBoundingClientRect();

        // Calculate new position relative to the editor
        let x = e.clientX - rect.left - dragOffset.x;
        let y = e.clientY - rect.top - dragOffset.y;

        // CLAMP TO PAGE BOUNDS
        x = Math.max(0, Math.min(x, rect.width - wrapperRect.width));
        y = Math.max(0, Math.min(y, rect.height - wrapperRect.height));

        // Use translate for smoother movement and to not break text-flow as much
        wrapper.style.display = "block";
        wrapper.style.position = "relative";
        wrapper.style.transform = `translate(${x}px, ${y}px)`;
        // Also keep margins 0 to avoid compounding offsets
        wrapper.style.marginLeft = "0px";
        wrapper.style.marginTop = "0px";
        updateToolbarPos(liveImg);
      }
    };

    const handleMouseUp = () => {
      if (isDragging) {
        setIsDragging(false);
        syncCurrentEditors();
      }
    };

    document.addEventListener("click", handleGlobalClick);
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
    return () => {
      document.removeEventListener("click", handleGlobalClick);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, dragOffset]);

  const updateToolbarPos = (img) => {
    const rect = img.getBoundingClientRect();
    setImageStyle({
      top: rect.top + window.scrollY,
      left: rect.left + window.scrollX,
      width: rect.width,
    });
  };

  const startDrag = (e) => {
    const liveImg = document.querySelector(
      '.editable-image[data-selected="true"]',
    );
    if (!liveImg) return;
    e.preventDefault();
    const wrapper = liveImg.closest(".image-wrapper") || liveImg;
    const rect = wrapper.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setIsDragging(true);
  };

  const [crop, setCrop] = useState();
  const [completedCrop, setCompletedCrop] = useState();

  const handleImageAction = async (action) => {
    const liveImg = document.querySelector(
      '.editable-image[data-selected="true"]',
    );

    if (action === "delete") {
      if (!liveImg) return;
      const wrapper = liveImg.closest(".image-wrapper");
      if (wrapper) wrapper.remove();
      else liveImg.remove();
      setSelectedImage(null);
      syncCurrentEditors();
    } else if (action === "crop") {
      if (!liveImg) return;

      // PRE-FLIGHT CORS CHECK: Only attempt crop if site allows it
      // This prevents the red error logs in the console.
      const testImg = new Image();
      testImg.crossOrigin = "anonymous";
      testImg.src = liveImg.src;

      try {
        await new Promise((resolve, reject) => {
          testImg.onload = resolve;
          testImg.onerror = reject;
          // Timeout if it hangs
          setTimeout(() => reject(new Error("Timeout")), 1000);
        });

        // If it got here, CORS is supported!
        // Now safely add it to the live image for the canvas work.
        liveImg.setAttribute("crossOrigin", "anonymous");
        const initialCrop = {
          unit: "%",
          width: 50,
          height: 50,
          x: 10,
          y: 10,
        };
        setCrop(initialCrop);
        setShowCropModal(true);
      } catch (e) {
        alert("'Upload' tab to edit it!");
      }
    }
  };

  const applyCrop = async () => {
    const liveImg = document.querySelector(
      '.editable-image[data-selected="true"]',
    );
    const modalImg = document.querySelector(".crop-modal-content img");

    if (!liveImg || !modalImg || !completedCrop) {
      console.warn("Crop failed: missing elements");
      setShowCropModal(false);
      return;
    }

    try {
      const canvas = document.createElement("canvas");
      // CRITICAL: Use natural vs rendered ratio for accurate pixel mapping
      const scaleX = liveImg.naturalWidth / modalImg.width;
      const scaleY = liveImg.naturalHeight / modalImg.height;

      // Ensure we have valid, non-zero dimensions
      const targetWidth = Math.max(1, Math.floor(completedCrop.width * scaleX));
      const targetHeight = Math.max(
        1,
        Math.floor(completedCrop.height * scaleY),
      );

      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const ctx = canvas.getContext("2d");

      if (!ctx) throw new Error("Could not get canvas context");

      // Set highest quality
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      ctx.drawImage(
        liveImg,
        completedCrop.x * scaleX,
        completedCrop.y * scaleY,
        completedCrop.width * scaleX,
        completedCrop.height * scaleY,
        0,
        0,
        targetWidth,
        targetHeight,
      );

      const croppedBase64 = canvas.toDataURL("image/png", 1.0);

      // Apply to original image
      liveImg.src = croppedBase64;
      liveImg.style.width = "100%";
      const wrapper = liveImg.closest(".image-wrapper");
      if (wrapper) {
        // Keep the wrapper width manageable but allow it to grow if needed
        wrapper.style.width = "60%";
        wrapper.style.margin = "20px auto";
        wrapper.style.transform = "translate(0px, 0px)"; // Reset transform after crop
      }
    } catch (err) {
      console.error("Crop error:", err);
      alert("'Upload' tab to crop it!");
    } finally {
      setShowCropModal(false);
    }

    // RE-SELECT to bring back the toolbar buttons immediately
    setTimeout(() => {
      setSelectedImage(liveImg);
      updateToolbarPos(liveImg);
      syncCurrentEditors();
    }, 100);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        handlePhotoSelect(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`flex flex-col font-['Nunito'] transition-colors duration-300 ${theme === "dark" ? "bg-slate-950" : "bg-[#f8fafc]"} ${isFullscreen ? "h-screen overflow-hidden" : ""}`}
    >
      <header
        className={`h-14 flex items-center justify-between px-4 sm:px-6 border-b transition-all duration-500 z-[110] sticky top-0 shrink-0 ${
          theme === "dark"
            ? "bg-slate-900/95 border-slate-800 backdrop-blur-md"
            : "bg-white/95 border-slate-200 shadow-sm backdrop-blur-md"
        }`}
      >
        <div className="flex items-center gap-4 sm:gap-8">
          {/* Title & Brand */}
          <div className="flex flex-col ml-2">
            <h1
              className={`text-[12px] font-black uppercase tracking-tight leading-none ${theme === "dark" ? "text-white" : "text-slate-900"}`}
            >
              Nation's Young <span className="text-indigo-600">Author's</span>
            </h1>
          </div>

          <div className="hidden lg:flex items-center gap-6 border-l pl-6 border-slate-100 h-8">
            {/* Page Navigation Indicator */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-full select-none">
              <span className="text-[9px] font-black text-slate-400 tracking-widest uppercase">
                Page
              </span>
              <span className="text-[11px] font-black text-indigo-600">
                {currentPageIndex + 1}
              </span>
              <span className="text-[9px] font-bold text-slate-300">/</span>
              <span className="text-[11px] font-black text-slate-500">
                {pages.length}
              </span>
            </div>

            {/* Zoom Controls */}
            <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 rounded-full px-2 py-1">
              <button
                onClick={() => setZoom(Math.max(0.3, zoom - 0.1))}
                className="w-5 h-5 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-white rounded-full transition-all"
                title="Zoom Out"
              >
                <Minus className="w-3 h-3" strokeWidth={3} />
              </button>
              <span className="text-[10px] font-black text-indigo-600 min-w-[35px] text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                onClick={() => setZoom(Math.min(1.5, zoom + 0.1))}
                className="w-5 h-5 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-white rounded-full transition-all"
                title="Zoom In"
              >
                <Plus className="w-3 h-3" strokeWidth={3} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Undo Button */}
          <button
            onClick={handleUndo}
            disabled={!canUndo}
            className={`hidden sm:flex p-2 rounded-xl transition-all ${
              !canUndo
                ? "opacity-30 cursor-not-allowed " +
                  (theme === "dark"
                    ? "bg-slate-800 text-slate-600"
                    : "bg-slate-50 text-slate-300 border border-slate-100")
                : theme === "dark"
                  ? "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-indigo-400"
                  : "bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-indigo-600 border border-slate-100"
            }`}
            title="Undo (Ctrl+Z)"
          >
            <Undo className="w-4 h-4" />
          </button>

          {/* Redo Button */}
          <button
            onClick={handleRedo}
            disabled={!canRedo}
            className={`hidden sm:flex p-2 rounded-xl transition-all ${
              !canRedo
                ? "opacity-30 cursor-not-allowed " +
                  (theme === "dark"
                    ? "bg-slate-800 text-slate-600"
                    : "bg-slate-50 text-slate-300 border border-slate-100")
                : theme === "dark"
                  ? "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-indigo-400"
                  : "bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-indigo-600 border border-slate-100"
            }`}
            title="Redo (Ctrl+Y)"
          >
            <Redo className="w-4 h-4" />
          </button>

          {/* Help & Tips Button */}
          <button
            onClick={() => setShowHelpModal(true)}
            className={`hidden sm:flex p-2 rounded-xl transition-all ${
              theme === "dark"
                ? "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-indigo-400"
                : "bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-indigo-600 border border-slate-100"
            }`}
            title="Help & Tips"
          >
            <HelpCircle className="w-4 h-4" />
          </button>

          {/* Fullscreen Button */}
          <button
            onClick={toggleFullscreen}
            className={`hidden sm:flex p-2 rounded-xl transition-all group ${
              theme === "dark"
                ? "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-indigo-400"
                : "bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-indigo-600 border border-slate-100"
            }`}
            title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>

          <button
            onClick={() => {
              const updatedPages = syncCurrentEditors();
              // Force immediate save before navigation
              localStorage.setItem(
                "storybook_draft_pages",
                JSON.stringify(updatedPages),
              );
              navigate("/storybook-reader", { state: { pages: updatedPages } });
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${
              theme === "dark"
                ? "bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-indigo-200 shadow-sm"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Preview</span>
          </button>

          <button
            onClick={() => navigate("/writer-pad")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${
              theme === "dark"
                ? "bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-indigo-200 shadow-sm"
            }`}
          >
            <Type className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Young Writer Pad</span>
          </button>

          <button
            onClick={() => navigate("/illustration-board")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${
              theme === "dark"
                ? "bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-indigo-200 shadow-sm"
            }`}
          >
            <Palette className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Illustration Board</span>
          </button>

          <button
            onClick={handleSave}
            disabled={isSaving}
            className={`flex items-center gap-2 px-5 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${
              isSaving
                ? "bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-100"
                : "bg-indigo-600 text-white shadow-lg shadow-indigo-100/50 hover:bg-indigo-700 hover:-translate-y-0.5 active:translate-y-0 active:shadow-md"
            }`}
          >
            {isSaving ? (
              "Saving..."
            ) : (
              <>
                <Save className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Save</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 flex relative overflow-hidden">
        <button
          onClick={() => setShowSidebar(!showSidebar)}
          className={`absolute z-[100] top-24 w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-2xl hover:bg-indigo-700 hover:scale-110 active:scale-95 transition-all duration-500 border-4 border-white ${
            showSidebar ? "left-[255px]" : "left-4"
          }`}
          title={showSidebar ? "Collapse Sidebar" : "Expand Sidebar"}
        >
          {showSidebar ? (
            <ChevronLeft className="w-6 h-6" strokeWidth={3} />
          ) : (
            <ChevronRight className="w-6 h-6" strokeWidth={3} />
          )}
        </button>

        <aside
          className={`${
            showSidebar
              ? isMobile
                ? "w-[280px] fixed inset-y-0 left-0"
                : "w-[280px] pt-0 overflow-hidden"
              : "w-0 overflow-hidden opacity-0 pointer-events-none"
          } border-r flex flex-col shadow-xl z-[90] transition-all duration-500 ${
            theme === "dark"
              ? "bg-slate-900 border-slate-800"
              : "bg-white border-slate-200"
          }`}
        >
          {isMobile && showSidebar && (
            <button
              onClick={() => setShowSidebar(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-indigo-600 z-[80]"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          <div className="relative group/tabs flex-shrink-0">
            {/* Scroll Navigation Buttons */}
            <button
              onClick={() => {
                if (tabScrollRef.current) {
                  tabScrollRef.current.scrollBy({
                    left: -100,
                    behavior: "smooth",
                  });
                }
              }}
              className="absolute left-0 top-0 bottom-0 z-10 w-8 flex items-center justify-start pl-1 text-slate-400 hover:text-indigo-600 opacity-0 group-hover/tabs:opacity-100 transition-opacity"
            >
              <ChevronLeft className="w-3.5 h-3.5" strokeWidth={3} />
            </button>

            <button
              onClick={() => {
                if (tabScrollRef.current) {
                  tabScrollRef.current.scrollBy({
                    left: 100,
                    behavior: "smooth",
                  });
                }
              }}
              className="absolute right-0 top-0 bottom-0 z-10 w-8 flex items-center justify-end pr-1 text-slate-400 hover:text-indigo-600 opacity-0 group-hover/tabs:opacity-100 transition-opacity"
            >
              <ChevronRight className="w-3.5 h-3.5" strokeWidth={3} />
            </button>

            <div
              ref={tabScrollRef}
              className={`flex border-b overflow-x-auto flex-nowrap whitespace-nowrap transition-all duration-300 relative scroll-smooth ${
                theme === "dark" ? "border-slate-800" : "border-slate-100"
              }`}
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                overflowX: "auto",
              }}
            >
              {[
                { id: "Modules", icon: LayoutTemplate },
                { id: "Add Pages", icon: FilePlus },
                { id: "Photos", icon: ImageIcon },
                { id: "Text", icon: TypeIcon },
                { id: "Scenes", icon: Mountain },
                { id: "Props", icon: Sticker },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveSidebarTab(tab.id)}
                  className={`flex-shrink-0 px-5 py-2 flex flex-col items-center gap-1 transition-all relative ${
                    activeSidebarTab === tab.id
                      ? "text-indigo-600 bg-indigo-50/50"
                      : theme === "dark"
                        ? "text-slate-500 hover:text-slate-300 hover:bg-slate-800"
                        : "text-slate-400 hover:text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <tab.icon
                    className={`w-4 h-4 ${activeSidebarTab === tab.id ? "scale-110" : ""}`}
                    strokeWidth={activeSidebarTab === tab.id ? 2.5 : 2}
                  />
                  <span className="text-[9px] font-black uppercase tracking-widest whitespace-nowrap">
                    {tab.id}
                  </span>
                  {activeSidebarTab === tab.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 shadow-[0_-2px_6px_rgba(79,70,229,0.3)]"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 p-5 custom-scrollbar overflow-hidden flex flex-col">
            {activeSidebarTab === "Modules" && (
              <div className="h-full flex flex-col overflow-hidden">
                {!showCoverPresets ? (
                  <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-8">
                    <div className="space-y-4">
                      <h3
                        className={`text-xs font-black uppercase tracking-widest flex items-center gap-2 ${
                          theme === "dark" ? "text-slate-500" : "text-slate-400"
                        }`}
                      >
                        <Palette className="w-4 h-4" />
                        Creative Modules
                      </h3>
                      <div className="grid grid-cols-1 gap-2">
                        {MODULES.map((module, idx) => (
                          <SidebarButton
                            key={idx}
                            icon={module.icon}
                            label={module.label}
                            iconBg={module.iconBg}
                            iconColor={module.iconColor}
                            onClick={module.action}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex flex-col overflow-hidden">
                    <div className="mb-4 flex items-center justify-between">
                      <button
                        onClick={() => setShowCoverPresets(false)}
                        className="flex items-center gap-2 text-indigo-600 font-black text-[10px] uppercase tracking-widest hover:bg-indigo-50 px-2 py-1 rounded-lg"
                      >
                        <ChevronLeft className="w-3 h-3" />
                        Back to Tools
                      </button>
                    </div>
                    <h3
                      className={`text-xs font-black uppercase tracking-widest mb-4 flex items-center gap-2 ${
                        theme === "dark" ? "text-slate-500" : "text-slate-400"
                      }`}
                    >
                      <LayoutTemplate className="w-4 h-4" />
                      Cover Models
                    </h3>
                    <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
                      {COVER_MODELS.map((model, idx) => (
                        <div
                          key={idx}
                          onMouseDown={(e) => {
                            e.preventDefault(); // Maintain editor focus
                            const editor = editorRefs.current[currentPageIndex];
                            if (editor) {
                              editor.innerHTML = model.html;
                              syncCurrentEditors();
                            }
                          }}
                          className={`flex items-center gap-3 p-3 rounded-2xl border-2 transition-all cursor-pointer group ${
                            theme === "dark"
                              ? "border-slate-800 bg-slate-800/20 hover:border-indigo-500 hover:bg-slate-800"
                              : "border-slate-50 bg-white hover:border-indigo-400 hover:bg-indigo-50/50 shadow-sm"
                          }`}
                        >
                          <div
                            className={`w-12 h-16 rounded-lg overflow-hidden border border-slate-200 relative bg-slate-50 flex flex-col`}
                          >
                            {model.type === "half" ? (
                              <div className="h-full flex flex-col">
                                <img
                                  src={model.previewImg}
                                  className="h-1/2 w-full object-cover"
                                />
                                <div className="h-1/2 w-full p-1 space-y-1 bg-white">
                                  <div className="h-0.5 w-full bg-slate-100 rounded" />
                                  <div className="h-0.5 w-2/3 bg-slate-100 rounded" />
                                </div>
                              </div>
                            ) : model.type === "circle" ? (
                              <div className="h-full w-full flex flex-col items-center justify-center p-1 bg-slate-50">
                                <div className="w-8 h-8 rounded-full overflow-hidden border border-white shadow-sm mb-1">
                                  <img
                                    src={model.previewImg}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="space-y-0.5 w-full flex flex-col items-center">
                                  <div className="h-0.5 w-4 bg-slate-200 rounded" />
                                  <div className="h-0.5 w-6 bg-slate-200 rounded" />
                                </div>
                              </div>
                            ) : (
                              <img
                                src={model.previewImg}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                alt={model.name}
                              />
                            )}
                            <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div
                              className={`text-[12px] font-black truncate ${theme === "dark" ? "text-slate-100" : "text-slate-800"}`}
                            >
                              {model.name}
                            </div>
                            <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                              Apply Model
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeSidebarTab === "Add Pages" && (
              <div className="h-full flex flex-col overflow-hidden">
                <div className="space-y-4 pb-4 border-b border-slate-100 shrink-0">
                  <div className="flex items-center justify-between">
                    <h3
                      className={`font-black flex items-center gap-2 ${theme === "dark" ? "text-slate-100" : "text-slate-800"}`}
                    >
                      <LayoutTemplate className="w-5 h-5 text-indigo-500" />
                      Book Pages
                    </h3>
                    <span
                      className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase ${
                        theme === "dark"
                          ? "text-slate-400 bg-slate-800"
                          : "text-slate-400 bg-slate-100"
                      }`}
                    >
                      {pages.length} Pages
                    </span>
                  </div>

                  <button
                    onClick={addPage}
                    className="w-full py-4 bg-indigo-600 text-white rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 group mb-2"
                  >
                    <Plus className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    Add New Page
                  </button>

                  {/* Sidebar Pagination Controls - Top */}
                  {pages.length > PAGES_PER_GROUP && (
                    <div className="flex items-center justify-between py-3 border-y border-slate-100 shrink-0">
                      <button
                        onClick={() =>
                          setSidebarGroup(Math.max(0, sidebarGroup - 1))
                        }
                        disabled={sidebarGroup === 0}
                        className={`p-2 rounded-lg border transition-all ${
                          sidebarGroup === 0
                            ? "text-slate-200 border-slate-50 cursor-not-allowed"
                            : "text-indigo-600 border-slate-200 hover:bg-indigo-50"
                        }`}
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <div className="flex flex-col items-center">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                          Group
                        </span>
                        <span className="text-[11px] font-black text-indigo-600">
                          {sidebarGroup * PAGES_PER_GROUP + 1}-
                          {Math.min(
                            (sidebarGroup + 1) * PAGES_PER_GROUP,
                            pages.length,
                          )}
                        </span>
                      </div>
                      <button
                        onClick={() =>
                          setSidebarGroup(
                            Math.min(
                              Math.ceil(pages.length / PAGES_PER_GROUP) - 1,
                              sidebarGroup + 1,
                            ),
                          )
                        }
                        disabled={
                          (sidebarGroup + 1) * PAGES_PER_GROUP >= pages.length
                        }
                        className={`p-2 rounded-lg border transition-all ${
                          (sidebarGroup + 1) * PAGES_PER_GROUP >= pages.length
                            ? "text-slate-200 border-slate-50 cursor-not-allowed"
                            : "text-indigo-600 border-slate-200 hover:bg-indigo-50"
                        }`}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                {/* SCROLLABLE PAGE LIST ONLY */}
                <div className="flex-1 overflow-y-auto py-4 space-y-3 custom-scrollbar">
                  {pages
                    .slice(
                      sidebarGroup * PAGES_PER_GROUP,
                      (sidebarGroup + 1) * PAGES_PER_GROUP,
                    )
                    .map((page, index) => {
                      const actualIndex =
                        sidebarGroup * PAGES_PER_GROUP + index;
                      const isActive =
                        currentPageIndex === actualIndex ||
                        (currentPageIndex !== 0 &&
                          currentPageIndex + 1 === actualIndex);

                      return (
                        <React.Fragment key={page.id}>
                          {/* Page Card */}
                          <div
                            ref={isActive ? activePageRef : null}
                            className={`group relative flex items-center gap-4 p-3 rounded-2xl border-2 transition-all cursor-pointer ${
                              isActive
                                ? "border-indigo-600 bg-indigo-50/30 shadow-sm"
                                : "border-slate-100 hover:border-indigo-200 hover:bg-slate-50"
                            }`}
                            onClick={() => {
                              syncCurrentEditors();
                              setCurrentPageIndex(
                                actualIndex === 0
                                  ? 0
                                  : Math.floor((actualIndex - 1) / 2) * 2 + 1,
                              );
                            }}
                          >
                            {/* Thumbnail */}
                            <div className="w-16 aspect-[1/1.414] bg-[#ffffff] rounded-lg border border-slate-200 overflow-hidden relative shadow-sm shrink-0">
                              <div
                                className="w-full h-full p-1 scale-[0.1] origin-top-left overflow-hidden opacity-30 select-none pointer-events-none"
                                dangerouslySetInnerHTML={{
                                  __html: page.content,
                                }}
                              />
                              {page.isCover && (
                                <div className="absolute inset-0 flex items-center justify-center bg-indigo-600/10">
                                  <span className="text-[6px] font-black text-indigo-600 uppercase tracking-tighter">
                                    Cover
                                  </span>
                                </div>
                              )}
                              {isActive && (
                                <div className="absolute top-1 right-1">
                                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                                </div>
                              )}
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">
                                Page {actualIndex + 1}
                              </div>
                              <div className="text-[11px] font-bold text-slate-600 truncate">
                                {page.isCover
                                  ? "Front Cover"
                                  : page.content
                                      ?.replace(/<[^>]*>/g, "")
                                      .slice(0, 30) || "Blank Page"}
                              </div>
                            </div>

                            {/* Actions Overlay */}
                            <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-all absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-1 rounded-lg border border-slate-200 shadow-sm z-10">
                              {actualIndex > 1 && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    movePage(actualIndex, "up");
                                  }}
                                  className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors"
                                  title="Move Up"
                                >
                                  <ChevronUp className="w-3.5 h-3.5" />
                                </button>
                              )}
                              {!page.isCover && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    deletePage(actualIndex);
                                  }}
                                  className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-md transition-colors"
                                  title="Delete Page"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                              {actualIndex > 0 &&
                                actualIndex < pages.length - 1 && (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      movePage(actualIndex, "down");
                                    }}
                                    className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors"
                                    title="Move Down"
                                  >
                                    <ChevronDown className="w-3.5 h-3.5" />
                                  </button>
                                )}
                            </div>
                          </div>

                          {/* ── Insert-Between "+" Button ── */}
                          {actualIndex > 0 &&
                            actualIndex < pages.length - 1 && (
                              <div className="group/ins flex items-center justify-center h-5 relative my-0.5">
                                <div className="absolute inset-x-6 top-1/2 h-px bg-slate-100 group-hover/ins:bg-indigo-300 transition-colors" />
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    syncCurrentEditors();
                                    insertPageAt(actualIndex);
                                  }}
                                  title={`Insert new page after page ${actualIndex + 1}`}
                                  className="relative opacity-0 group-hover/ins:opacity-100 w-5 h-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full flex items-center justify-center shadow-md transition-all hover:scale-125 active:scale-95 z-10"
                                >
                                  <Plus
                                    className="w-2.5 h-2.5"
                                    strokeWidth={3}
                                  />
                                </button>
                              </div>
                            )}
                        </React.Fragment>
                      );
                    })}
                </div>

                {/* Sidebar Pagination Controls - Fixed at Bottom */}
                {pages.length > PAGES_PER_GROUP && (
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100 shrink-0">
                    <button
                      onClick={() =>
                        setSidebarGroup(Math.max(0, sidebarGroup - 1))
                      }
                      disabled={sidebarGroup === 0}
                      className={`p-2 rounded-lg border transition-all ${
                        sidebarGroup === 0
                          ? "text-slate-200 border-slate-50 cursor-not-allowed"
                          : "text-indigo-600 border-slate-200 hover:bg-indigo-50"
                      }`}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <div className="flex flex-col items-center">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                        Group
                      </span>
                      <span className="text-[11px] font-black text-indigo-600">
                        {sidebarGroup * PAGES_PER_GROUP + 1}-
                        {Math.min(
                          (sidebarGroup + 1) * PAGES_PER_GROUP,
                          pages.length,
                        )}
                      </span>
                    </div>
                    <button
                      onClick={() =>
                        setSidebarGroup(
                          Math.min(
                            Math.ceil(pages.length / PAGES_PER_GROUP) - 1,
                            sidebarGroup + 1,
                          ),
                        )
                      }
                      disabled={
                        (sidebarGroup + 1) * PAGES_PER_GROUP >= pages.length
                      }
                      className={`p-2 rounded-lg border transition-all ${
                        (sidebarGroup + 1) * PAGES_PER_GROUP >= pages.length
                          ? "text-slate-200 border-slate-50 cursor-not-allowed"
                          : "text-indigo-600 border-slate-200 hover:bg-indigo-50"
                      }`}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeSidebarTab !== "Modules" &&
              activeSidebarTab !== "Add Pages" && (
                <div className="flex-1 overflow-y-auto space-y-6 custom-scrollbar pr-2">
                  {activeSidebarTab === "Photos" && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h3
                          className={`font-black flex items-center gap-2 ${theme === "dark" ? "text-slate-100" : "text-slate-800"}`}
                        >
                          <ImageIcon className="w-5 h-5 text-rose-500" />
                          Story Photos
                        </h3>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {photos.map((photo) => (
                          <button
                            key={photo.id}
                            onMouseDown={(e) => {
                              e.preventDefault();
                              handlePhotoSelect(photo.url);
                            }}
                            className="group relative aspect-video bg-slate-100 rounded-xl overflow-hidden border-2 border-transparent hover:border-indigo-500 transition-all shadow-sm"
                          >
                            <img
                              src={photo.url}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                              alt={photo.name}
                            />
                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <Plus className="text-white w-6 h-6" />
                            </div>
                          </button>
                        ))}
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          className="aspect-video bg-indigo-50 border-2 border-dashed border-indigo-200 rounded-xl flex flex-col items-center justify-center gap-1 hover:bg-indigo-100 transition-all"
                        >
                          <Save className="w-5 h-5 text-indigo-400" />
                          <span className="text-[10px] font-bold text-indigo-600 uppercase">
                            Upload
                          </span>
                        </button>
                        <input
                          type="file"
                          ref={fileInputRef}
                          className="hidden"
                          accept="image/*"
                          onChange={handleFileUpload}
                        />
                      </div>
                    </div>
                  )}

                  {activeSidebarTab === "Props" && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h3
                          className={`font-black flex items-center gap-2 ${theme === "dark" ? "text-slate-100" : "text-slate-800"}`}
                        >
                          <Sticker className="w-5 h-5 text-indigo-500" />
                          Stickers & Props
                        </h3>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        {props.map((prop) => (
                          <button
                            key={prop.id}
                            onMouseDown={(e) => {
                              e.preventDefault();
                              insertElement(
                                `<span style="font-size: 40px; cursor: move;" contenteditable="false">${prop.icon}</span>`,
                              );
                            }}
                            className="aspect-square bg-slate-50 hover:bg-indigo-50 border border-slate-100 hover:border-indigo-200 rounded-2xl flex items-center justify-center text-3xl transition-all hover:scale-105 active:scale-95 shadow-sm hover:shadow-md cursor-pointer"
                          >
                            {prop.icon}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeSidebarTab === "Scenes" && (
                    <div className="space-y-8">
                      {/* Header */}
                      <div className="space-y-2">
                        <h3
                          className={`font-black flex items-center gap-2 ${theme === "dark" ? "text-slate-100" : "text-slate-800"}`}
                        >
                          <Mountain className="w-5 h-5 text-emerald-500" />
                          Color Board
                        </h3>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-7">
                          Customize Page Background
                        </p>
                      </div>

                      {/* Custom Color Picker Card */}
                      <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-black text-indigo-900 uppercase">
                            Custom Pick
                          </span>
                          <Palette className="w-4 h-4 text-indigo-400" />
                        </div>
                        <div className="flex gap-3">
                          <div className="flex-1 relative h-12">
                            <input
                              type="color"
                              value={
                                pages[currentPageIndex]?.background || "#ffffff"
                              }
                              onChange={(e) => {
                                const color = e.target.value;
                                setPageBackground(color);
                              }}
                              onBlur={(e) => {
                                const color = e.target.value;
                                if (!recentColors.includes(color)) {
                                  setRecentColors([
                                    color,
                                    ...recentColors.slice(0, 4),
                                  ]);
                                }
                              }}
                              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                            />
                            <div className="absolute inset-0 border-2 border-dashed border-indigo-200 rounded-xl flex items-center justify-center bg-white">
                              <span className="font-mono text-[10px] font-bold text-indigo-600">
                                {pages[
                                  currentPageIndex
                                ]?.background?.toUpperCase() || "#FFFFFF"}
                              </span>
                            </div>
                          </div>
                          <button
                            onClick={() => setPageBackground("#ffffff")}
                            className="px-4 bg-white border border-indigo-100 text-indigo-600 font-bold text-[10px] rounded-xl hover:bg-indigo-600 hover:text-white transition-colors uppercase"
                          >
                            Reset
                          </button>
                        </div>
                      </div>

                      {/* Recent Colors */}
                      {recentColors.length > 0 && (
                        <div className="space-y-3">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">
                            Recently Used
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {recentColors.map((color, i) => (
                              <button
                                key={i}
                                onClick={() => setPageBackground(color)}
                                className="w-8 h-8 rounded-lg border-2 border-white shadow-sm hover:scale-110 transition-transform active:scale-90"
                                style={{
                                  backgroundColor: color,
                                  borderColor:
                                    pages[currentPageIndex].background === color
                                      ? "#6366f1"
                                      : "white",
                                }}
                              />
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Preset Palette */}
                      <div className="space-y-3">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">
                          Professional Palette
                        </span>
                        <div className="grid grid-cols-2 gap-3">
                          {backgrounds.map((bg) => (
                            <button
                              key={bg.name}
                              onClick={() => setPageBackground(bg.color)}
                              className="group flex flex-col gap-2"
                            >
                              <div
                                className="w-full h-16 rounded-xl border-2 transition-all group-hover:scale-[1.02] shadow-sm flex items-end justify-end p-2"
                                style={{
                                  backgroundColor: bg.color,
                                  borderColor:
                                    pages[currentPageIndex].background ===
                                    bg.color
                                      ? "#6366f1"
                                      : "#f1f5f9",
                                }}
                              >
                                {pages[currentPageIndex].background ===
                                  bg.color && (
                                  <div className="bg-indigo-600 rounded-full p-1 text-white shadow-lg">
                                    <Check
                                      className="w-3 h-3"
                                      strokeWidth={4}
                                    />
                                  </div>
                                )}
                              </div>
                              <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider text-center">
                                {bg.name}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeSidebarTab === "Text" && (
                    <div className="space-y-6">
                      {/* Character Formatting Tools */}
                      <div className="space-y-4 p-5 bg-stone-50 rounded-2xl border border-stone-200 shadow-sm mb-6">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-black text-stone-400 uppercase tracking-widest">
                            Format Selection
                          </span>
                        </div>

                        <div className="space-y-4">
                          {/* Font & Size Rows */}
                          <div className="grid grid-cols-2 gap-2">
                            <div className="relative">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setShowFontSizeMenu(false);
                                  setShowFontMenu(!showFontMenu);
                                }}
                                className="w-full flex items-center justify-between px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-[12px] font-bold text-slate-700 hover:border-indigo-300 transition-all shadow-sm"
                              >
                                <span className="truncate max-w-[80px]">
                                  {activeFont}
                                </span>
                                <ChevronRight
                                  className={`w-3 h-3 text-slate-400 transition-transform duration-300 ${showFontMenu ? "rotate-90" : ""}`}
                                />
                              </button>
                              <AnimatePresence>
                                {showFontMenu && (
                                  <motion.div
                                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                                    className="absolute top-full left-0 mt-2 w-56 bg-white border border-slate-100 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.15)] rounded-2xl py-2 z-50 overflow-hidden"
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    <div className="px-4 py-1.5 text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 mb-1">
                                      Select Font Style
                                    </div>
                                    {FONTS.map((font) => (
                                      <button
                                        key={font.label}
                                        onMouseDown={(e) => {
                                          e.preventDefault();
                                          handleFontFamily(font);
                                        }}
                                        className={`w-full px-4 py-2.5 text-left text-[13px] transition-all flex items-center justify-between group ${
                                          activeFont === font.label
                                            ? "bg-indigo-50 text-indigo-600 font-bold"
                                            : "text-slate-600 hover:bg-slate-50"
                                        }`}
                                        style={{ fontFamily: font.family }}
                                      >
                                        {font.label}
                                        {activeFont === font.label && (
                                          <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full" />
                                        )}
                                      </button>
                                    ))}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>

                            <div className="relative">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setShowFontMenu(false);
                                  setShowFontSizeMenu(!showFontSizeMenu);
                                }}
                                className="w-full flex items-center justify-between px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-[12px] font-bold text-slate-700 hover:border-indigo-300 transition-all shadow-sm"
                              >
                                <span>{activeFontSize}</span>
                                <ChevronRight
                                  className={`w-3 h-3 text-slate-400 transition-transform duration-300 ${showFontSizeMenu ? "rotate-90" : ""}`}
                                />
                              </button>
                              <AnimatePresence>
                                {showFontSizeMenu && (
                                  <motion.div
                                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                                    className="absolute top-full right-0 mt-2 w-32 bg-white border border-slate-100 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.15)] rounded-xl py-2 z-50 overflow-hidden"
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    {FONT_SIZES.map((size) => (
                                      <button
                                        key={size}
                                        onMouseDown={(e) => {
                                          e.preventDefault();
                                          handleFontSize(size);
                                        }}
                                        className={`w-full px-4 py-2 text-left text-[13px] transition-all relative ${
                                          activeFontSize === size
                                            ? "text-indigo-600 font-bold bg-indigo-50/50"
                                            : "text-slate-600 hover:bg-slate-50 hover:text-indigo-600"
                                        }`}
                                      >
                                        {size}
                                      </button>
                                    ))}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          </div>

                          {/* Formatting Row */}
                          <div className="flex flex-wrap items-center gap-1 bg-white rounded-xl p-1 border border-slate-100 shadow-sm">
                            <EditorButton
                              icon={Bold}
                              title="Bold"
                              active={activeFormats.bold}
                              action={() => execCmd("bold")}
                            />
                            <EditorButton
                              icon={Italic}
                              title="Italic"
                              active={activeFormats.italic}
                              action={() => execCmd("italic")}
                            />
                            <EditorButton
                              icon={Underline}
                              title="Underline"
                              active={activeFormats.underline}
                              action={() => execCmd("underline")}
                            />
                            <EditorButton
                              icon={Strikethrough}
                              title="Strikethrough"
                              active={activeFormats.strikethrough}
                              action={() => execCmd("strikethrough")}
                            />
                            <div className="w-px h-4 bg-slate-100 mx-1" />
                            <EditorButton
                              icon={AlignLeft}
                              title="Align Left"
                              active={activeFormats.justifyLeft}
                              action={() => execCmd("justifyLeft")}
                            />
                            <EditorButton
                              icon={AlignCenter}
                              title="Align Center"
                              active={activeFormats.justifyCenter}
                              action={() => execCmd("justifyCenter")}
                            />
                            <EditorButton
                              icon={AlignRight}
                              title="Align Right"
                              active={activeFormats.justifyRight}
                              action={() => execCmd("justifyRight")}
                            />
                            <div className="w-px h-4 bg-slate-100 mx-1" />
                            <EditorButton
                              icon={List}
                              title="Bullet List"
                              active={activeFormats.insertUnorderedList}
                              action={() => execCmd("insertUnorderedList")}
                            />
                            <EditorButton
                              icon={ListOrdered}
                              title="Numbered List"
                              active={activeFormats.insertOrderedList}
                              action={() => execCmd("insertOrderedList")}
                            />
                          </div>

                          {/* Text Color Board */}
                          <div className="pt-4 border-t border-slate-100 space-y-4">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                Text Color
                              </span>
                              <Palette className="w-3.5 h-3.5 text-indigo-400" />
                            </div>

                            <div className="flex gap-2">
                              <div className="flex-1 relative h-10">
                                <input
                                  type="color"
                                  onChange={(e) => {
                                    const color = e.target.value;
                                    execCmd("foreColor", color);
                                  }}
                                  onBlur={(e) => {
                                    const color = e.target.value;
                                    if (!recentTextColors.includes(color)) {
                                      setRecentTextColors([
                                        color,
                                        ...recentTextColors.slice(0, 4),
                                      ]);
                                    }
                                  }}
                                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                />
                                <div className="absolute inset-0 border border-slate-200 rounded-xl flex items-center justify-center bg-white shadow-sm">
                                  <span className="font-mono text-[10px] font-bold text-slate-500 uppercase tracking-tighter">
                                    Custom Pick
                                  </span>
                                </div>
                              </div>
                              <button
                                onClick={() => execCmd("foreColor", "#1e293b")}
                                className="px-4 bg-white border border-slate-200 text-slate-400 font-bold text-[10px] rounded-xl hover:bg-slate-50 transition-colors uppercase"
                              >
                                Reset
                              </button>
                            </div>

                            {/* Recent Text Colors */}
                            <div className="flex flex-wrap gap-2">
                              {recentTextColors.map((color, i) => (
                                <button
                                  key={i}
                                  onMouseDown={(e) => {
                                    e.preventDefault();
                                    execCmd("foreColor", color);
                                  }}
                                  className="w-7 h-7 rounded-lg border border-slate-100 shadow-sm hover:scale-110 hover:shadow-md transition-all active:scale-95"
                                  style={{ backgroundColor: color }}
                                />
                              ))}
                            </div>

                            {/* Preset Text Palette */}
                            <div className="grid grid-cols-4 gap-2">
                              {[
                                "#1e293b",
                                "#64748b",
                                "#ef4444",
                                "#f59e0b",
                                "#22c55e",
                                "#06b6d4",
                                "#6366f1",
                                "#a855f7",
                              ].map((color) => (
                                <button
                                  key={color}
                                  onMouseDown={(e) => {
                                    e.preventDefault();
                                    execCmd("foreColor", color);
                                  }}
                                  className="h-6 rounded-md hover:scale-105 transition-transform"
                                  style={{ backgroundColor: color }}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                      <h3
                        className={`font-black flex items-center gap-2 ${theme === "dark" ? "text-slate-100" : "text-slate-800"}`}
                      >
                        <TypeIcon className="w-5 h-5 text-blue-500" />
                        Add Text Styles
                      </h3>
                      <div className="space-y-3">
                        <button
                          onMouseDown={(e) => {
                            e.preventDefault();
                            insertElement(
                              '<h1 style="font-size: 48px; font-weight: 900; margin-bottom: 20px;">Heading</h1>',
                            );
                          }}
                          className="w-full p-4 bg-slate-50 hover:bg-blue-50 border border-slate-200 rounded-xl text-left transition-all"
                        >
                          <span className="text-xl font-black text-slate-800">
                            Large Heading
                          </span>
                        </button>
                        <button
                          onMouseDown={(e) => {
                            e.preventDefault();
                            insertElement(
                              '<p style="font-size: 18px; line-height: 1.6;">Your story text here...</p>',
                            );
                          }}
                          className="w-full p-4 bg-slate-50 hover:bg-blue-50 border border-slate-200 rounded-xl text-left transition-all"
                        >
                          <span className="text-sm font-bold text-slate-600">
                            Standard Story Body
                          </span>
                        </button>
                        <button
                          onMouseDown={(e) => {
                            e.preventDefault();
                            insertElement(
                              '<div style="width: 100%; height: 2px; background: #e2e8f0; margin: 24px 0;"></div>',
                            );
                          }}
                          className="w-full p-4 bg-slate-50 hover:bg-blue-50 border border-slate-200 rounded-xl text-left transition-all"
                        >
                          <span className="text-[10px] font-black uppercase text-slate-400">
                            Page Divider
                          </span>
                        </button>
                        <button
                          onMouseDown={(e) => {
                            e.preventDefault();
                            insertElement(
                              '<table style="width:100%; border-collapse: collapse; margin: 20px 0; border: 1px solid #e2e8f0;">' +
                                '<thead><tr style="background: #f8fafc;"><th style="border: 1px solid #e2e8f0; padding: 12px; text-align: left;">Header 1</th><th style="border: 1px solid #e2e8f0; padding: 12px; text-align: left;">Header 2</th></tr></thead>' +
                                '<tbody><tr><td style="border: 1px solid #e2e8f0; padding: 12px;">Data Cell</td><td style="border: 1px solid #e2e8f0; padding: 12px;">Data Cell</td></tr></tbody></table><p><br/></p>',
                            );
                          }}
                          className="w-full p-4 bg-slate-50 hover:bg-indigo-50 border border-slate-200 rounded-xl text-left transition-all flex items-center gap-3 group"
                        >
                          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-slate-100 group-hover:border-indigo-200">
                            <TableIcon className="w-5 h-5 text-indigo-500" />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm font-black text-slate-800">
                              Insert Table
                            </span>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                              Add structured data
                            </span>
                          </div>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
          </div>

          <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
            <button className="p-2 hover:bg-white rounded-lg transition-colors text-slate-400 italic text-xs font-bold">
              Help & Tips
            </button>
            <div className="flex gap-1">
              <button className="p-2 hover:bg-white rounded-lg transition-colors text-slate-400">
                <Undo className="w-4 h-4" />
              </button>
              <button className="p-2 hover:bg-white rounded-lg transition-colors text-slate-400">
                <Redo className="w-4 h-4" />
              </button>
            </div>
          </div>
        </aside>

        {/* Main Canvas Area */}
        <main
          className={`flex-1 flex flex-col relative overflow-hidden transition-colors duration-300 ${theme === "dark" ? "bg-slate-900" : "bg-[#f0f4ff]"}`}
        >
          {/* Canvas Toolbar */}

          {/* Page Viewport - Cover & Spread Logic */}
          <div className="flex-1 overflow-auto pt-8 pb-32 flex justify-center items-start relative custom-scrollbar">
            <button
              onClick={() => {
                syncCurrentEditors();
                const moveAmount =
                  currentPageIndex === 1 ? 1 : isMobile ? 1 : 2;
                setCurrentPageIndex(Math.max(0, currentPageIndex - moveAmount));
              }}
              disabled={currentPageIndex === 0}
              className={`absolute left-4 sm:left-8 z-[60] w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white shadow-2xl flex items-center justify-center text-slate-400 transition-all ${
                currentPageIndex === 0
                  ? "opacity-20 cursor-not-allowed"
                  : "hover:scale-110 hover:text-indigo-600 cursor-pointer"
              }`}
            >
              <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>

            {/* 3D BOOK CONTAINER - Zoomed via Scale to preserve internal layout */}
            <div
              className={`relative flex perspective-1000 transition-transform duration-300 ${isMobile ? "flex-col items-center gap-12" : "gap-0"}`}
              style={{
                transform: `scale(${zoom})`,
                transformOrigin: "top center",
              }}
            >
              {currentPageIndex === 0 ? (
                /* FRONT COVER VIEW */
                <motion.div
                  key="front-cover"
                  initial={{ rotateY: 5, x: 20, opacity: 0 }}
                  animate={{ rotateY: 0, x: 0, opacity: 1 }}
                  transition={{ type: "spring", damping: 20 }}
                  className="bg-[#ffffff] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] relative overflow-hidden group"
                  style={{
                    width: `${PAGE_BASE_WIDTH}px`,
                    height: `${PAGE_BASE_HEIGHT}px`,
                    borderRadius: "4px 24px 24px 4px",
                    backgroundColor: "#fff8e7",
                  }}
                >
                  {/* Paper Texture Overlay */}
                  <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]" />
                  {/* Left Spine Shadow */}
                  <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black/20 to-transparent pointer-events-none z-10" />

                  <div
                    ref={(el) => (editorRefs.current[0] = el)}
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => {
                      saveSelection();
                      updatePageContent(0, e.currentTarget.innerHTML);
                    }}
                    onFocus={() => setActiveEditorIndex(0)}
                    onInput={(e) => {
                      checkFormats();
                    }}
                    onMouseUp={saveSelection}
                    onKeyUp={() => {
                      saveSelection();
                      checkFormats();
                    }}
                    onClick={saveSelection}
                    className="w-full h-full focus:outline-none relative z-0 prose-book overflow-hidden"
                    style={{ color: "#1e293b" }}
                  />
                </motion.div>
              ) : (
                /* INSIDE SPREAD VIEW */
                <>
                  {/* LEFT PAGE (Main view in mobile) */}
                  <motion.div
                    key={`left-${currentPageIndex}`}
                    initial={{ rotateY: 10, x: 20, opacity: 0 }}
                    animate={{ rotateY: 0, x: 0, opacity: 1 }}
                    transition={{ type: "spring", damping: 20 }}
                    className={`bg-[#ffffff] shadow-[-20px_40px_60px_-10px_rgba(0,0,0,0.3)] relative overflow-hidden group origin-right ${!isMobile ? "border-l border-slate-200" : ""}`}
                    style={{
                      width: `${PAGE_BASE_WIDTH}px`,
                      height: `${PAGE_BASE_HEIGHT}px`,
                      backgroundColor:
                        pages[currentPageIndex]?.background || "#fff8e7",
                      borderTopLeftRadius: isMobile ? "24px" : "5px",
                      borderBottomLeftRadius: "40px",
                      borderTopRightRadius: isMobile ? "24px" : "2px",
                      borderBottomRightRadius: isMobile ? "40px" : "2px",
                    }}
                  >
                    {/* Paper Texture Overlay */}
                    <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]" />
                    <div className="absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-black/20 to-transparent pointer-events-none z-10" />
                    <div
                      ref={(el) => (editorRefs.current[currentPageIndex] = el)}
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => {
                        saveSelection();
                        updatePageContent(
                          currentPageIndex,
                          e.currentTarget.innerHTML,
                        );
                      }}
                      onFocus={() => setActiveEditorIndex(currentPageIndex)}
                      onInput={() => {
                        checkFormats();
                        checkOverflow(currentPageIndex);
                      }}
                      onMouseUp={saveSelection}
                      onKeyUp={() => {
                        saveSelection();
                        checkFormats();
                        checkOverflow(currentPageIndex);
                      }}
                      onClick={saveSelection}
                      className="w-full h-[calc(100%-216px)] mt-[108px] pl-16 pr-24 focus:outline-none relative z-0 prose-book overflow-hidden"
                      style={{
                        fontSize: "18px",
                        lineHeight: 1.6,
                        color: "#1e293b",
                      }}
                    />
                    {/* Visual Page Header */}
                    <div className="absolute top-0 left-0 right-0 h-20 px-12 pt-8 flex flex-col justify-start pointer-events-none">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-[10px] font-black text-sky-600/50 uppercase tracking-[0.3em] italic font-serif">
                          {(() => {
                            let chapterText = "The Beginning";
                            for (let i = currentPageIndex; i >= 0; i--) {
                              const content = pages[i]?.content || "";
                              const match = content.match(
                                /<(h[1-3])[^>]*>(.*?)<\/\1>/i,
                              );
                              if (match) {
                                chapterText = match[2]
                                  .replace(/<[^>]*>/g, "")
                                  .trim();
                                break;
                              }
                            }
                            return chapterText;
                          })()}
                        </span>
                        <div className="w-24 h-px bg-gradient-to-r from-indigo-500 to-transparent" />
                      </div>
                      <div className="w-full h-px bg-slate-200/50" />
                    </div>
                    {/* Visual Page Footer */}
                    <div className="absolute bottom-0 left-0 right-0 h-20 px-12 pb-6 flex flex-col justify-end pointer-events-none">
                      <div className="w-full h-px bg-slate-200/50 mb-4" />
                      <div className="flex justify-between items-center">
                        <span className="text-[18px] font-black text-slate-400 uppercase tracking-[0.2em] italic font-serif">
                          {currentPageIndex + 1}
                        </span>
                        <span className="text-[8px] font-bold text-slate-300 uppercase tracking-widest">
                          Nation's Young Author
                        </span>
                      </div>
                    </div>
                  </motion.div>

                  {/* CENTRAL SPINE */}
                  {!isMobile && (
                    <div className="w-1 h-full bg-slate-400/30 relative z-20 shadow-[inset_0_0_10px_rgba(0,0,0,0.2)]">
                      <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-white/10 to-black/20" />
                    </div>
                  )}

                  {/* RIGHT PAGE */}
                  {!isMobile && currentPageIndex + 1 < pages.length && (
                    <motion.div
                      key={`right-${currentPageIndex}`}
                      initial={{ rotateY: -10, x: -20, opacity: 0 }}
                      animate={{ rotateY: 0, x: 0, opacity: 1 }}
                      transition={{ type: "spring", damping: 20 }}
                      className="bg-[#ffffff] shadow-[20px_40px_60px_-10px_rgba(0,0,0,0.3)] relative overflow-hidden group origin-left border-r border-slate-200"
                      style={{
                        width: `${PAGE_BASE_WIDTH}px`,
                        height: `${PAGE_BASE_HEIGHT}px`,
                        backgroundColor:
                          pages[currentPageIndex + 1]?.background || "#fff8e7",
                        borderTopRightRadius: "5px",
                        borderBottomRightRadius: "40px",
                        borderTopLeftRadius: "2px",
                        borderBottomLeftRadius: "2px",
                      }}
                    >
                      {/* Paper Texture Overlay */}
                      <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]" />
                      <div className="absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-black/20 to-transparent pointer-events-none z-10" />
                      <div
                        ref={(el) =>
                          (editorRefs.current[currentPageIndex + 1] = el)
                        }
                        contentEditable
                        suppressContentEditableWarning
                        onBlur={(e) => {
                          saveSelection();
                          updatePageContent(
                            currentPageIndex + 1,
                            e.currentTarget.innerHTML,
                          );
                        }}
                        onFocus={() =>
                          setActiveEditorIndex(currentPageIndex + 1)
                        }
                        onInput={() => {
                          checkFormats();
                          checkOverflow(currentPageIndex + 1);
                        }}
                        onMouseUp={saveSelection}
                        onKeyUp={() => {
                          saveSelection();
                          checkFormats();
                          checkOverflow(currentPageIndex + 1);
                        }}
                        onClick={saveSelection}
                        className="w-full h-[calc(100%-216px)] mt-[108px] pl-24 pr-16 focus:outline-none relative z-0 prose-book overflow-hidden"
                        style={{
                          fontSize: "18px",
                          lineHeight: 1.6,
                          color: "#1e293b",
                        }}
                      />
                      {/* Visual Page Header */}
                      <div className="absolute top-0 left-0 right-0 h-20 px-12 pt-8 flex flex-col justify-start pointer-events-none text-right">
                        <div className="flex justify-between items-center mb-4 flex-row-reverse">
                          <span className="text-[10px] font-black text-sky-600/50 uppercase tracking-[0.3em] italic font-serif">
                            {(() => {
                              let chapterText = "Story Progress";
                              for (let i = currentPageIndex + 1; i >= 0; i--) {
                                const content = pages[i]?.content || "";
                                const match = content.match(
                                  /<(h[1-3])[^>]*>(.*?)<\/\1>/i,
                                );
                                if (match) {
                                  chapterText = match[2]
                                    .replace(/<[^>]*>/g, "")
                                    .trim();
                                  break;
                                }
                              }
                              return chapterText;
                            })()}
                          </span>
                          <div className="w-24 h-px bg-gradient-to-l from-indigo-100 to-transparent" />
                        </div>
                        <div className="w-full h-px bg-slate-200/50" />
                      </div>
                      {/* Visual Page Footer */}
                      <div className="absolute bottom-0 left-0 right-0 h-20 px-12 pb-6 flex flex-col justify-end pointer-events-none text-right">
                        <div className="w-full h-px bg-slate-200/50 mb-4" />
                        <div className="flex justify-between items-center flex-row-reverse">
                          <span className="text-[18px] font-black text-slate-400 uppercase tracking-[0.2em] italic font-serif">
                            {currentPageIndex + 2}
                          </span>
                          <span className="text-[8px] font-bold text-slate-300 uppercase tracking-widest">
                            Nation's Young Author
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </>
              )}
            </div>

            {/* Right Page Arrow */}
            <button
              onClick={() => {
                syncCurrentEditors();
                const moveAmount =
                  currentPageIndex === 0 ? 1 : isMobile ? 1 : 2;
                if (currentPageIndex + moveAmount < pages.length) {
                  setCurrentPageIndex(currentPageIndex + moveAmount);
                } else {
                  addPage();
                }
              }}
              className="absolute right-4 sm:right-8 z-[60] w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white shadow-2xl flex items-center justify-center text-indigo-600 hover:scale-110 hover:bg-slate-50 transition-all cursor-pointer"
            >
              <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>
          </div>

          {/* Floating Image Toolbar */}
          {selectedImage && (
            <div
              className={`image-toolbar fixed z-[100] flex gap-1 p-1 bg-slate-900/90 backdrop-blur shadow-2xl rounded-xl border border-white/20 transition-opacity ${isDragging ? "opacity-40" : "opacity-100"}`}
              style={{
                top: `${imageStyle.top - 60}px`,
                left: `${imageStyle.left}px`,
              }}
            >
              <div
                onMouseDown={startDrag}
                className="p-2 text-white hover:bg-white/20 rounded-lg transition-colors cursor-move"
                title="Drag to Move"
              >
                <Move className="w-4 h-4" />
              </div>
              <div className="w-px h-6 bg-white/20 my-auto mx-1" />
              <button
                onClick={() => handleImageAction("crop")}
                className="p-2 text-white hover:bg-white/20 rounded-lg transition-colors"
                title="Crop Image"
              >
                <CropIcon className="w-4 h-4" />
              </button>
              <div className="w-px h-6 bg-white/20 my-auto mx-1" />
              <button
                onClick={() => handleImageAction("delete")}
                className="p-2 text-rose-400 hover:bg-rose-500/20 rounded-lg transition-colors"
                title="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Crop Modal */}
          <AnimatePresence>
            {showCropModal && (
              <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setShowCropModal(false)}
                  className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
                />
                <motion.div
                  initial={{ scale: 0.9, opacity: 0, y: 20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.9, opacity: 0, y: 20 }}
                  className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden p-8 crop-modal-content"
                >
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">
                        Crop Story Photo
                      </h3>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                        Select area to keep
                      </p>
                    </div>
                    <button
                      onClick={() => setShowCropModal(false)}
                      className="p-2 hover:bg-slate-100 rounded-full"
                    >
                      <X className="w-6 h-6 text-slate-400" />
                    </button>
                  </div>

                  <div className="bg-slate-900 rounded-2xl p-6 flex items-center justify-center max-h-[60vh] overflow-hidden">
                    <ReactCrop
                      crop={crop}
                      onChange={(c) => setCrop(c)}
                      onComplete={(c, pixelCrop) => setCompletedCrop(pixelCrop)}
                      style={{ maxHeight: "100%" }}
                    >
                      <img
                        src={selectedImage?.src}
                        onLoad={(e) => {
                          // Initialize pixel crop based on loaded dimensions
                          const { width, height } = e.currentTarget;
                          setCompletedCrop({
                            unit: "px",
                            width: width * 0.8,
                            height: height * 0.8,
                            x: width * 0.1,
                            y: height * 0.1,
                          });
                        }}
                        className="max-h-[400px] w-auto block border border-white/10"
                        style={{ objectFit: "contain" }}
                        alt="Crop source"
                      />
                    </ReactCrop>
                  </div>

                  <div className="mt-8 flex gap-4">
                    <button
                      onClick={() => setShowCropModal(false)}
                      className="flex-1 py-4 bg-slate-100 text-slate-500 rounded-2xl font-black uppercase tracking-widest hover:bg-slate-200 transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={applyCrop}
                      className="flex-[2] py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
                    >
                      <Check className="w-5 h-5" /> Apply Crop
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* ── Help & Tips Modal ── */}
      <AnimatePresence>
        {showHelpModal && (
          <div className="fixed inset-0 z-[300] flex items-start justify-center pt-16 px-4 pb-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHelpModal(false)}
              className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: -40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ type: "spring", stiffness: 340, damping: 30 }}
              className={`relative w-full max-w-2xl max-h-[82vh] overflow-y-auto rounded-3xl shadow-2xl ${
                theme === "dark"
                  ? "bg-slate-900 border border-slate-800"
                  : "bg-white"
              }`}
            >
              {/* Modal Header */}
              <div
                className="sticky top-0 z-10 flex items-center justify-between px-8 py-5 border-b rounded-t-3xl
                "
                style={{ background: theme === "dark" ? "#0f172a" : "#fff" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-200">
                    <HelpCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2
                      className={`text-lg font-black leading-none ${theme === "dark" ? "text-white" : "text-slate-900"}`}
                    >
                      Help &amp; Tips
                    </h2>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Book Studio Guide
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowHelpModal(false)}
                  className="p-2 hover:bg-slate-100 rounded-full transition-all"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <div className="px-8 py-6 space-y-6">
                {/* Quick tip banner */}
                <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-start gap-3">
                  <span className="text-2xl">💡</span>
                  <p className="text-sm font-semibold text-indigo-700 leading-relaxed">
                    Click anywhere on the page canvas and start typing. Use the{" "}
                    <strong>sidebar tabs</strong> on the left to add modules,
                    photos, text styles and more!
                  </p>
                </div>

                {/* Section helper */}
                {[
                  {
                    emoji: "📚",
                    title: "Modules — Creative Tools",
                    color: "bg-amber-50 border-amber-100",
                    titleColor: "text-amber-700",
                    tips: [
                      {
                        icon: "🎨",
                        text: "Cover Page Creator — Choose a stunning cover layout from ready-made templates.",
                      },
                      {
                        icon: "📖",
                        text: "Create Chapters — Insert a styled chapter title + paragraph instantly.",
                      },
                      {
                        icon: "👤",
                        text: "Add Characters — Insert a character profile block to define your story cast.",
                      },
                      {
                        icon: "🌄",
                        text: "Add Scenes — Drop a scene-setting block to describe Time & Place.",
                      },
                      {
                        icon: "💬",
                        text: "Dialogue Writer — Quickly add a formatted speech block for your characters.",
                      },
                      {
                        icon: "✍️",
                        text: "Author Bio Section — Insert an 'About the Author' section at the end.",
                      },
                      {
                        icon: "📋",
                        text: "Table of Contents — Auto-generates a TOC from your Chapter headings!",
                      },
                    ],
                  },
                  {
                    emoji: "🖼️",
                    title: "Photos — Add Images",
                    color: "bg-emerald-50 border-emerald-100",
                    titleColor: "text-emerald-700",
                    tips: [
                      {
                        icon: "🔍",
                        text: "Browse the built-in photo library and click any image to insert it.",
                      },
                      {
                        icon: "📤",
                        text: "Upload your own photos using the Upload button.",
                      },
                      {
                        icon: "🖱️",
                        text: "Drag inserted images around the page to reposition them.",
                      },
                      {
                        icon: "✂️",
                        text: "Click an image → crop icon to crop it (uploaded images only).",
                      },
                      {
                        icon: "🗑️",
                        text: "Click an image → trash icon to delete it from the page.",
                      },
                    ],
                  },
                  {
                    emoji: "✏️",
                    title: "Text Formatting Toolbar",
                    color: "bg-blue-50 border-blue-100",
                    titleColor: "text-blue-700",
                    tips: [
                      { icon: "B", text: "Bold — Make selected text bold." },
                      {
                        icon: "I",
                        text: "Italic — Make selected text italic.",
                      },
                      {
                        icon: "U",
                        text: "Underline — Underline selected text.",
                      },
                      {
                        icon: "≡",
                        text: "Alignment — Left, Center, Right, or Justify your paragraphs.",
                      },
                      {
                        icon: "🔤",
                        text: "Font — Switch between 5 beautiful fonts (Sans, Serif, Mono, Cursive, Playful).",
                      },
                      {
                        icon: "Aa",
                        text: "Font Size — Choose from 10pt to 48pt.",
                      },
                      {
                        icon: "🎨",
                        text: "Text Color & Highlight — Colorize your writing with the color pickers.",
                      },
                    ],
                  },
                  {
                    emoji: "📄",
                    title: "Page Management",
                    color: "bg-violet-50 border-violet-100",
                    titleColor: "text-violet-700",
                    tips: [
                      {
                        icon: "➕",
                        text: "Click 'Add New Page' in the 'Add Pages' tab to add a new spread.",
                      },
                      {
                        icon: "🗑️",
                        text: "Delete a page using the trash icon on each page card.",
                      },
                      {
                        icon: "↕️",
                        text: "Reorder pages using the up/down arrows on each page card.",
                      },
                      {
                        icon: "🔢",
                        text: "Page overflow is handled automatically — text flows to the next page!",
                      },
                    ],
                  },
                  {
                    emoji: "⌨️",
                    title: "Keyboard Shortcuts",
                    color: "bg-slate-50 border-slate-200",
                    titleColor: "text-slate-700",
                    tips: [
                      { icon: "↩", text: "Ctrl + Z — Undo last change." },
                      {
                        icon: "↪",
                        text: "Ctrl + Y — Redo last undone change.",
                      },
                      {
                        icon: "💾",
                        text: "Use the Save button to persist your book draft in browser storage.",
                      },
                      {
                        icon: "👁",
                        text: "Click Preview to read your book in full reader mode.",
                      },
                      {
                        icon: "⛶",
                        text: "Click the Fullscreen icon for a distraction-free writing experience.",
                      },
                    ],
                  },
                ].map((section) => (
                  <div
                    key={section.title}
                    className={`rounded-2xl border p-5 ${section.color}`}
                  >
                    <h3
                      className={`text-sm font-black mb-3 flex items-center gap-2 ${section.titleColor}`}
                    >
                      <span className="text-lg">{section.emoji}</span>
                      {section.title}
                    </h3>
                    <ul className="space-y-2">
                      {section.tips.map((tip, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="w-6 h-6 flex-shrink-0 rounded-lg bg-white/70 border border-white flex items-center justify-center text-[11px] font-black text-slate-500 shadow-sm mt-0.5">
                            {tip.icon}
                          </span>
                          <span
                            className={`text-[13px] font-semibold leading-relaxed ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}
                          >
                            {tip.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                <button
                  onClick={() => setShowHelpModal(false)}
                  className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 text-sm"
                >
                  Got it-Let's start Writing!
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <style>{`
        .prose-book h1 { margin: 0 0 0.5em 0; color: #1e293b; font-family: inherit; line-height: 1.1; font-weight: 900; }
        .prose-book h2 { margin: 0 0 1em 0; color: #334155; font-family: inherit; font-weight: 800; }
        .prose-book p { margin: 0 0 1em 0; color: #1e293b; font-family: 'Nunito', sans-serif; font-size: 18px; line-height: 1.6; }
        .prose-book img { display: block; max-width: 100%; border-radius: 12px; margin: 1.5em 0; box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
        .prose-book ul, .prose-book ol { margin-left: 1.5rem; margin-bottom: 1.5rem; color: #1e293b; }
        .prose-book li { margin-bottom: 0.5rem; line-height: 1.6; color: #1e293b; }
        .prose-book .text-white, .prose-book .text-white * { color: #ffffff; }
        .prose-book *:first-child { margin-top: 0 !important; }
      `}</style>
    </div>
  );
};

export default BookStudio;
