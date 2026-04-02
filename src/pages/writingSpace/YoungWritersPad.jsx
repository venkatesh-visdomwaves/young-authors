import React, { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "../../utils/ThemeContext";
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Quote,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Image,
  Type,
  TypeOutline,
  SpellCheck,
  Settings,
  Download,
  Save,
  Eye,
  FileText,
  FilePlus,
  Users,
  ImagePlus,
  UserCircle,
  PenTool,
  PaintBucket,
  LayoutTemplate,
  Brush,
  Sticker,
  Smile,
  History,
  Undo,
  Redo,
  ChevronDown,
  MessageSquare,
  CheckCircle,
  Mic,
  Languages,
  BookOpen,
  Palette,
  Plus,
  Minus,
  Eraser,
  Trash2,
  Link as LinkIcon,
  ChevronRight,
  ChevronLeft,
  Move,
} from "lucide-react";

const FORMAT_SUBMENUS = {
  Text: [
    { label: "Bold", cmd: "bold" },
    { label: "Italic", cmd: "italic" },
    { label: "Underline", cmd: "underline" },
    { label: "Strikethrough", cmd: "strikethrough" },
  ],
  "Paragraph Styles": [
    { label: "Normal Text", cmd: "formatBlock", val: "<P>" },
    { label: "Heading 1", cmd: "formatBlock", val: "<H1>" },
    { label: "Heading 2", cmd: "formatBlock", val: "<H2>" },
    { label: "Heading 3", cmd: "formatBlock", val: "<H3>" },
  ],
  "Align & Indent": [
    { label: "Left", cmd: "justifyLeft" },
    { label: "Center", cmd: "justifyCenter" },
    { label: "Right", cmd: "justifyRight" },
    { label: "Justified", cmd: "justifyFull" },
  ],
  "Line Spacing": [
    { label: "Single (1.0)", cmd: "lineHeight", val: "1" },
    { label: "1.15", cmd: "lineHeight", val: "1.15" },
    { label: "1.5", cmd: "lineHeight", val: "1.5" },
    { label: "Double (2.0)", cmd: "lineHeight", val: "2" },
  ],
};

const WRITING_THEMES = [
  {
    id: "magical",
    name: "Magical Fantasy",
    bg: "bg-gradient-to-br from-purple-300 via-indigo-300 to-blue-300",
    paper:
      "bg-[#ffffff] backdrop-blur-2xl shadow-[0_0_40px_rgba(167,139,250,0.3)] rounded-3xl border border-indigo-200/50",
    text: "text-[#1e293b]",
    heading: "text-[#0f172a]",
    quote: "border-purple-400 text-slate-700",
    panelBg: "bg-purple-100/70 backdrop-blur-2xl",
    panelBorder: "border-purple-200/50",
  },
  {
    id: "gradient",
    name: "Soft Gradient",
    bg: "bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100",
    paper:
      "bg-[#ffffff] backdrop-blur-2xl shadow-[0_10px_40px_rgba(236,72,153,0.1)] rounded-3xl border border-white/60",
    text: "text-[#1e293b]",
    heading: "text-[#0f172a]",
    quote: "border-fuchsia-400 text-slate-700",
    panelBg: "bg-white/50 backdrop-blur-2xl",
    panelBorder: "border-white/40",
  },
  {
    id: "mesh",
    name: "Premium Mesh",
    bg: "bg-mesh",
    paper: "bg-[#ffffff] shadow-sm border border-slate-200 rounded-sm",
    text: "text-[#1e293b]",
    heading: "text-[#0f172a]",
    quote: "border-indigo-500 text-slate-700",
    panelBg: "bg-white/80 backdrop-blur-2xl",
    panelBorder: "border-indigo-100/50",
  },
  {
    id: "cloud",
    name: "Minimal Cloud",
    bg: "bg-sky-100",
    paper: "bg-[#ffffff] shadow-sm border border-sky-200 rounded-[2rem]",
    text: "text-[#1e293b]",
    heading: "text-[#0f172a]",
    quote: "border-sky-400 text-slate-700",
    panelBg: "bg-sky-50/80 backdrop-blur-xl",
    panelBorder: "border-sky-200/50",
  },
  {
    id: "nature",
    name: "Nature Writer",
    bg: "bg-[#d1e8d8]",
    paper: "bg-[#ffffff] border-2 border-[#2f855a]/20 shadow-xl rounded-2xl",
    text: "text-[#1e293b]",
    heading: "text-[#0f172a]",
    quote: "border-[#2f855a]/40 text-slate-700",
    panelBg: "bg-[#d1ebd8]/90 backdrop-blur-xl",
    panelBorder: "border-[#a5d6b4]",
  },
];

const ILLUSTRATION_CATEGORIES = {
  "Sports & Games": [
    "Sports",
    "Cricket",
    "Football / Soccer",
    "Basketball",
    "Badminton",
    "Swimming",
    "Cycling",
    "Cricket Stars",
    "Football Stars",
    "Olympic Games",
    "Indoor Games",
    "Traditional Games",
    "My Own Images",
  ],
  "Vacation and Holiday": [
    "Summer Beach",
    "Mountain Trip",
    "Winter Vibes",
    "City Tour",
    "Camping",
    "Road Trip",
    "Festival Celebration",
    "My Own Images",
  ],
  Wallpapers: [
    "Nature Abstract",
    "Space Galaxy",
    "Modern Art",
    "Vintage Styles",
    "Landscapes",
    "Flowers & Garden",
    "Sunrise & Sunset",
    "My Own Images",
  ],
  "Young Author's": [
    "Fantasy Realm",
    "School Friends",
    "Magic Spells",
    "Pet Animals",
    "Fairy Tales",
    "Superheroes",
    "Village Life",
    "My Own Images",
  ],
  "Science & Technology": [
    "Future City",
    "Spacecraft",
    "Robots & AI",
    "Inventors",
    "Computers",
    "Lab Experiments",
    "Nature Science",
    "My Own Images",
  ],
  "Nature & Animals": [
    "Wild Animals",
    "Birds",
    "Ocean Life",
    "Insects",
    "Forests",
    "Mountains",
    "Deserts",
    "My Own Images",
  ],
  "Indian Culture": [
    "Festivals",
    "Classical Dance",
    "Traditional Food",
    "Historical Monuments",
    "Folk Art",
    "Yoga & Meditation",
    "My Own Images",
  ],
  "Write on Both Sides": [
    "Left Page Art",
    "Right Page Art",
    "Full Spread",
    "Border Frames",
    "Page Dividers",
    "My Own Images",
  ],
};

const EditorButton = ({ icon: Icon, active, action, title }) => {
  const { theme } = useTheme();
  return (
    <button
      onMouseDown={(e) => {
        e.preventDefault();
        if (action) action();
      }}
      title={title}
      className={`p-2 rounded-lg transition-colors ${
        active 
          ? (theme === 'dark' ? "bg-indigo-900/40 text-indigo-400" : "bg-indigo-100 text-indigo-700") 
          : (theme === 'dark' ? "text-slate-500 hover:bg-slate-800" : "text-slate-600 hover:bg-slate-100")
      }`}
    >
      <Icon className="w-4 h-4" />
    </button>
  );
};

const SidebarButton = ({ icon: Icon, label, iconBg, iconColor, onClick }) => {
  const { theme } = useTheme();
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-4 py-2.5 px-3 rounded-xl transition-all group ${
          theme === 'dark' ? "hover:bg-slate-800" : "hover:bg-slate-50/80"
      }`}
    >
      <div
        className={`p-2.5 rounded-xl border ${iconBg} ${iconColor} shadow-sm flex items-center justify-center group-hover:scale-105 transition-transform ${
            theme === 'dark' ? "border-slate-800" : "border-slate-100"
        }`}
      >
        <Icon className="w-[18px] h-[18px]" strokeWidth={2.5} />
      </div>
      <span className={`font-bold text-[15px] leading-none ${
          theme === 'dark' ? "text-slate-300 group-hover:text-white" : "text-slate-700"
      }`}>
        {label}
      </span>
    </button>
  );
};

const MENUS = {
  Edit: ["Find & Replace"],
  View: ["Print Layout", "Outline", "Full Screen", "Zoom"],
  Insert: [
    "Image",
    "Image from URL",
    "Related Images",
    "Table",
    "Drawing",
    // "Link",
    "Special Characters",
  ],
  Format: ["Text", "Paragraph Styles", "Align & Indent", "Line Spacing"],
  Tools: [
    "Spelling & Grammar",
    "Word Count",
    "Dictionary",
    "Accessibility",
    "Voice Dictation",
    "Translator",
  ],
  Export: ["Download as PDF", "Download as Word", "Publish Online"],
};

const FONTS = [
  { name: "Default (Sans)", family: "'Nunito', sans-serif" },
  { name: "Storybook (Serif)", family: "Georgia, serif" },
  { name: "Typewriter (Mono)", family: "'Courier New', Courier, monospace" },
  { name: "Handwriting (Cursive)", family: "'Comic Sans MS', cursive" },
  { name: "Playful", family: "'Trebuchet MS', sans-serif" },
];

const SIZE_MAP = {
  1: "10pt",
  2: "13pt",
  3: "16pt",
  4: "18pt",
  5: "24pt",
  6: "32pt",
  7: "48pt",
};

const YoungWritersPad = () => {
  const { theme } = useTheme();
  const [showLeftSidebar, setShowLeftSidebar] = React.useState(false);
  const [showRightSidebarMobile, setShowRightSidebarMobile] =
    React.useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const predefinedData = location.state?.storyData || null;
  const [activeMenu, setActiveMenu] = useState(null);
  const [activeFont, setActiveFont] = useState(FONTS[0]);
  const [activeSize, setActiveSize] = useState("3");
  const [showFontMenu, setShowFontMenu] = useState(false);
  const [showSizeMenu, setShowSizeMenu] = useState(false);
  const [activeFormats, setActiveFormats] = useState({});
  const [pageCount, setPageCount] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const containerRef = useRef(null);
  const editorRef = useRef(null);
  const fileInputRef = useRef(null);
  const activePlaceholderRef = useRef(null);

  // New states for View menu
  const [zoom, setZoom] = useState(100);
  const [showOutline, setShowOutline] = useState(false);
  const [showRelatedWriters, setShowRelatedWriters] = useState(false);

  // New states for Insert menu
  const [showSpecialChars, setShowSpecialChars] = useState(false);
  const [showDrawing, setShowDrawing] = useState(false);

  // New states for Tools menu
  const [showWordCount, setShowWordCount] = useState(false);
  const [showDictionary, setShowDictionary] = useState(false);
  const [showAccessibility, setShowAccessibility] = useState(false);
  const [showGrammar, setShowGrammar] = useState(false);
  const [showDictation, setShowDictation] = useState(false);
  const [showTranslator, setShowTranslator] = useState(false);
  const [isDictating, setIsDictating] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [dictationLang, setDictationLang] = useState("en-IN");
  const [translateLang, setTranslateLang] = useState("hi");

  // New states for Export menu
  const [showDownloadPopup, setShowDownloadPopup] = useState(false);
  const [downloadType, setDownloadType] = useState("");
  const [showPublishPopup, setShowPublishPopup] = useState(false);

  // New states for Formatting toolbar features
  const [showShapesPopup, setShowShapesPopup] = useState(false);
  const [showStickersPopup, setShowStickersPopup] = useState(false);
  const [showIconsPopup, setShowIconsPopup] = useState(false);
  const [showIllustrationsSidebar, setShowIllustrationsSidebar] =
    useState(false);

  // States for Illustrations Sidebar
  const [illusCategory, setIllusCategory] = useState("Sports & Games");
  const [illusSubcategory, setIllusSubcategory] = useState("Cricket");
  const [showIllusCategoryMenu, setShowIllusCategoryMenu] = useState(false);
  const [showIllusSubcategoryMenu, setShowIllusSubcategoryMenu] =
    useState(false);
  const [illusURLInput, setIllusURLInput] = useState("");
  const [illusSearchQuery, setIllusSearchQuery] = useState("");

  const [selectedImage, setSelectedImage] = useState(null);
  const [isDraggingImage, setIsDraggingImage] = useState(false);
  const [dragStartPos, setDragStartPos] = useState({ x: 0, y: 0 });
  const [imageInitialOffset, setImageInitialOffset] = useState({ x: 0, y: 0 });
  const [selectedTable, setSelectedTable] = useState(null);
  const [imageToolbarPos, setImageToolbarPos] = useState({ top: 0, left: 0 });
  const [tableToolbarPos, setTableToolbarPos] = useState({ top: 0, left: 0 });

  const [activeThemeId, setActiveThemeId] = useState("magical");
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const activeThemeObj =
    WRITING_THEMES.find((t) => t.id === activeThemeId) || WRITING_THEMES[0];

  const PAGE_HEIGHT = 1056; // 33 lines of 32px
  const PAGE_GAP = 64; // Visual space between sheets (2 lines)
  const TOP_MARGIN = 32; // Gap at top of every page (1 line)
  const BOTTOM_MARGIN = 64; // Gap at bottom of every page (2 lines)
  const PAGE_UNIT = PAGE_HEIGHT + PAGE_GAP;

  const checkPagination = () => {
    if (editorRef.current) {
      const height = editorRef.current.scrollHeight;
      // Using the combined height of page and gap for accurate count
      const count = Math.max(1, Math.ceil(height / PAGE_UNIT));
      if (count !== pageCount) {
        setPageCount(count);
      }
      handleAutoPagination();
    }
  };

  const handleAutoPagination = () => {
    if (!editorRef.current) return;

    // 1. Handle Tables & Images (Block Overlaps)
    const blocks = editorRef.current.querySelectorAll(
      "table, img:not(.title-page-section img)",
    );
    blocks.forEach((block) => {
      const rect = block.getBoundingClientRect();
      const editorRect = editorRef.current.getBoundingClientRect();
      const relativeTop =
        rect.top - editorRect.top + editorRef.current.scrollTop;
      const posInPage = relativeTop % PAGE_UNIT;

      // If a table or image starts in the "Danger Zone" (last 100px of a page)
      // we push it to the next page to avoid splitting it awkwardly across the gap.
      if (posInPage > PAGE_HEIGHT - 120 && posInPage < PAGE_HEIGHT) {
        const prev = block.previousElementSibling;
        // Only insert if not already pushed
        if (!prev || !prev.classList.contains("page-break-element")) {
          const jump = PAGE_UNIT - posInPage + TOP_MARGIN;
          const spacer = document.createElement("div");
          spacer.className = "page-break-element";
          spacer.contentEditable = "false";
          spacer.style.height = `${jump}px`;
          spacer.style.width = "100%";
          spacer.style.borderBottom = "2px dashed #cbd5e1";
          spacer.style.margin = "10px 0";
          spacer.style.display = "flex";
          spacer.style.alignItems = "flex-end";
          spacer.style.justifyContent = "center";
          spacer.style.overflow = "hidden";
          spacer.innerHTML =
            '<span style="color: #cbd5e1; font-size: 10px; font-weight: bold; margin-bottom: 4px; background: white; padding: 0 10px;">TABLE/IMAGE PUSHED TO NEXT PAGE</span>';
          block.parentNode.insertBefore(spacer, block);
        }
      }
    });

    // 2. Handle Cursor Selection (Typing Flow)
    const selection = window.getSelection();
    if (selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      const rects = range.getClientRects();
      if (rects.length > 0) {
        const editorRect = editorRef.current.getBoundingClientRect();
        const y = rects[0].top - editorRect.top + editorRef.current.scrollTop;
        const posInPage = y % PAGE_UNIT;

        // If typing reaches the very bottom of the page (last 20px)
        if (posInPage > PAGE_HEIGHT - 20 && posInPage < PAGE_HEIGHT) {
          const jump = PAGE_UNIT - posInPage + TOP_MARGIN;
          insertHTML(
            `<div contentEditable="false" class="page-break-element" style="height: ${jump}px; width: 100%; border-bottom: 2px dashed #cbd5e1; margin: 10px 0; display: flex; align-items: flex-end; justify-content: center; overflow: hidden; pointer-events: none;"><span style="color: #cbd5e1; font-size: 10px; font-weight: bold; margin-bottom: 4px; background: white; padding: 0 10px;">CONTINUING TO NEXT PAGE</span></div><p><br/></p>`,
          );
        }
      }
    }
  };

  useEffect(() => {
    const timer = setTimeout(checkPagination, 100);
    return () => clearTimeout(timer);
  }, []);

  // Set up Speech Recognition
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const reco = new SpeechRecognition();
      reco.continuous = true;
      reco.interimResults = false;

      reco.onresult = (event) => {
        const lastResultIndex = event.results.length - 1;
        const text = event.results[lastResultIndex][0].transcript;
        if (editorRef.current) {
          editorRef.current.focus();
          document.execCommand("insertHTML", false, text + " ");
        }
      };

      reco.onerror = (event) => {
        console.error("Speech recognition error", event.error);
        setIsDictating(false);
      };

      reco.onend = () => {
        setIsDictating(false);
      };

      setRecognition(reco);
    }
  }, []);

  useEffect(() => {
    if (recognition) {
      if (isDictating) {
        try {
          recognition.lang = dictationLang;
          recognition.start();
        } catch (e) {}
      } else {
        try {
          recognition.stop();
        } catch (e) {}
      }
    }
  }, [isDictating, recognition, dictationLang]);

  useEffect(() => {
    const handleEditorClick = (e) => {
      const clickedPageBreak = e.target.closest(".page-break-element");
      const clickedTOC = e.target.closest(".toc-element");

      if (clickedPageBreak) {
        if (window.confirm("Do you want to delete this Page Break?")) {
          clickedPageBreak.remove();
          checkPagination();
        }
        return;
      }

      const clickedPlaceholder = e.target.closest(".cover-image-placeholder");
      if (clickedPlaceholder) {
        activePlaceholderRef.current = clickedPlaceholder;
        fileInputRef.current?.click();
        return;
      }

      if (clickedTOC) {
        // Toggle contentEditable for the TOC so user can edit the text manually
        if (!clickedTOC.isContentEditable) {
          clickedTOC.contentEditable = "true";
          clickedTOC.focus();
          clickedTOC.title =
            "Click outside to save edits. Right-click to delete.";
          clickedTOC.oncontextmenu = (ce) => {
            ce.preventDefault();
            if (window.confirm("Delete this Table of Contents?"))
              clickedTOC.remove();
          };
        }
        return;
      }

      // If clicking elsewhere, make sure all TOCs are non-editable again
      document.querySelectorAll(".toc-element").forEach((toc) => {
        if (toc !== clickedTOC) {
          toc.contentEditable = "false";
          toc.title = "Click to edit text. Right-click to delete.";
        }
      });

      if (e.target.tagName === "IMG") {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNode(e.target);
        selection.removeAllRanges();
        selection.addRange(range);

        setSelectedImage(e.target);
        const rect = e.target.getBoundingClientRect();
        const editorRect =
          editorRef.current.parentElement.getBoundingClientRect();
        setImageToolbarPos({
          top:
            rect.top -
            editorRect.top +
            editorRef.current.parentElement.scrollTop -
            50,
          left: rect.left - editorRect.left + rect.width / 2 - 80, // center tool over image roughly
        });
      } else {
        setSelectedImage(null);
      }

      const clickedTable = e.target.closest("table");
      if (clickedTable) {
        setSelectedTable(clickedTable);
        const rect = clickedTable.getBoundingClientRect();
        const editorRect =
          editorRef.current.parentElement.getBoundingClientRect();
        setTableToolbarPos({
          top:
            rect.top -
            editorRect.top +
            editorRef.current.parentElement.scrollTop -
            50,
          left: rect.left - editorRect.left + rect.width / 2 - 150,
        });
      } else {
        setSelectedTable(null);
      }
    };

    // Add scroll handler to hide the toolbar while scrolling to avoid mispositioning
    const handleScroll = () => {
      if (selectedImage) {
        setSelectedImage(null);
      }
      if (selectedTable) {
        setSelectedTable(null);
      }
    };

    const handleMouseMove = (e) => {
      if (isDraggingImage && selectedImage) {
        const dx = e.clientX - dragStartPos.x;
        const dy = e.clientY - dragStartPos.y;
        selectedImage.style.transform = `translate(${imageInitialOffset.x + dx}px, ${imageInitialOffset.y + dy}px)`;
      }
    };

    const handleMouseUp = () => {
      setIsDraggingImage(false);
    };

    const editorParentEl = editorRef.current?.parentElement;
    const editorEl = editorRef.current;
    if (editorEl && editorParentEl) {
      editorEl.addEventListener("click", handleEditorClick);
      editorParentEl.addEventListener("scroll", handleScroll);
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      return () => {
        editorEl.removeEventListener("click", handleEditorClick);
        editorParentEl.removeEventListener("scroll", handleScroll);
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [
    selectedImage,
    selectedTable,
    isDraggingImage,
    dragStartPos,
    imageInitialOffset,
  ]);

  const handleResizeImage = (size) => {
    if (!selectedImage) return;
    if (size === "small") selectedImage.style.maxWidth = "30%";
    if (size === "medium") selectedImage.style.maxWidth = "50%";
    if (size === "large") selectedImage.style.maxWidth = "80%";
    setSelectedImage(null);
  };

  const handleAddRow = () => {
    if (!selectedTable) return;
    const selection = window.getSelection();
    let rowIndex = -1;
    if (selection.rangeCount > 0) {
      const node = selection.anchorNode;
      const cell =
        node.nodeType === 3
          ? node.parentElement.closest("td, th")
          : node.closest("td, th");
      if (cell && cell.closest("table") === selectedTable) {
        rowIndex = cell.parentElement.rowIndex + 1;
      }
    }
    const row = selectedTable.insertRow(rowIndex);
    const cols = selectedTable.rows[0].cells.length;
    for (let i = 0; i < cols; i++) {
      const cell = row.insertCell(i);
      cell.innerHTML = "<br/>";
      cell.style.padding = "10px";
      cell.style.border = "1px solid #cbd5e1";
    }
    checkPagination();
  };

  const handleDeleteRow = () => {
    if (!selectedTable || selectedTable.rows.length <= 1) return;
    const selection = window.getSelection();
    let rowIndex = -1;
    if (selection.rangeCount > 0) {
      const node = selection.anchorNode;
      const cell =
        node.nodeType === 3
          ? node.parentElement.closest("td, th")
          : node.closest("td, th");
      if (cell && cell.closest("table") === selectedTable) {
        rowIndex = cell.parentElement.rowIndex;
      }
    }
    selectedTable.deleteRow(rowIndex);
    checkPagination();
  };

  const handleAddColumn = () => {
    if (!selectedTable) return;
    const selection = window.getSelection();
    let colIndex = -1;
    if (selection.rangeCount > 0) {
      const node = selection.anchorNode;
      const cell =
        node.nodeType === 3
          ? node.parentElement.closest("td, th")
          : node.closest("td, th");
      if (cell && cell.closest("table") === selectedTable) {
        colIndex = cell.cellIndex + 1;
      }
    }
    for (let i = 0; i < selectedTable.rows.length; i++) {
      const cell = selectedTable.rows[i].insertCell(colIndex);
      cell.innerHTML = "<br/>";
      cell.style.padding = "10px";
      cell.style.border = "1px solid #cbd5e1";
      if (i === 0) {
        cell.style.fontWeight = "bold";
        cell.style.backgroundColor = "#f8fafc";
      }
    }
    checkPagination();
  };

  const handleDeleteColumn = () => {
    if (!selectedTable || selectedTable.rows[0].cells.length <= 1) return;
    const selection = window.getSelection();
    let colIndex = -1;
    if (selection.rangeCount > 0) {
      const node = selection.anchorNode;
      const cell =
        node.nodeType === 3
          ? node.parentElement.closest("td, th")
          : node.closest("td, th");
      if (cell && cell.closest("table") === selectedTable) {
        colIndex = cell.cellIndex;
      }
    }
    if (colIndex === -1) colIndex = selectedTable.rows[0].cells.length - 1;
    for (let i = 0; i < selectedTable.rows.length; i++) {
      selectedTable.rows[i].deleteCell(colIndex);
    }
    checkPagination();
  };

  const handleDeleteTable = () => {
    if (!selectedTable) return;
    if (window.confirm("Delete this table?")) {
      selectedTable.remove();
      setSelectedTable(null);
      checkPagination();
    }
  };

  const handleDeleteImage = () => {
    if (!selectedImage) return;
    selectedImage.remove();
    setSelectedImage(null);
    checkPagination();
  };

  const handleAlignImage = (alignment) => {
    if (!selectedImage) return;
    selectedImage.style.display = "block";
    selectedImage.style.transform = "none"; // Clear drag transform when aligning
    if (alignment === "left") {
      selectedImage.style.marginLeft = "0";
      selectedImage.style.marginRight = "auto";
    } else if (alignment === "center") {
      selectedImage.style.marginLeft = "auto";
      selectedImage.style.marginRight = "auto";
    } else if (alignment === "right") {
      selectedImage.style.marginLeft = "auto";
      selectedImage.style.marginRight = "0";
    }
    setSelectedImage(null);
    checkPagination();
  };

  const handleStartDragImage = (e) => {
    if (!selectedImage) return;
    e.preventDefault();
    setIsDraggingImage(true);
    setDragStartPos({ x: e.clientX, y: e.clientY });

    // Parse current transform to keep offset
    const transform = selectedImage.style.transform;
    let initialX = 0;
    let initialY = 0;
    if (transform && transform.includes("translate")) {
      const parts = transform.match(/translate\((.+)px,\s*(.+)px\)/);
      if (parts) {
        initialX = parseFloat(parts[1]);
        initialY = parseFloat(parts[2]);
      }
    }
    setImageInitialOffset({ x: initialX, y: initialY });
  };

  const handleTranslate = async (targetLang) => {
    if (!editorRef.current) return;
    setIsTranslating(true);
    try {
      const text = editorRef.current.innerText;
      if (!text || text.trim() === "") {
        alert("There is no text to translate!");
        setIsTranslating(false);
        return;
      }

      const res = await fetch(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`,
      );
      const data = await res.json();

      const translatedText = data[0].map((item) => item[0]).join("");

      editorRef.current.innerHTML = `<h1 style="font-size: 2.25rem; font-weight: 900; color: #1e293b; margin-bottom: 1rem; outline: none;">${translatedText.split(" ").slice(0, 3).join(" ")}...</h1><p style="font-size: 1.125rem; color: #475569; line-height: 2; outline: none;">${translatedText}</p>`;

      setShowTranslator(false);
    } catch (error) {
      console.error("Translation failed:", error);
      alert("Uh oh! The translator couldn't connect right now.");
    } finally {
      setIsTranslating(false);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (activePlaceholderRef.current) {
          activePlaceholderRef.current.outerHTML = `
            <div class="cover-image-container" style="width: 100%; max-width: 480px; height: 320px; margin: 0 auto 50px auto; border-radius: 40px; overflow: hidden; box-shadow: 0 40px 80px -15px rgba(0,0,0,0.3); border: 10px solid white; transform: rotate(-1deg); display: block;">
              <img src="${event.target.result}" style="width: 100%; height: 100%; object-fit: cover;" alt="Cover" />
            </div>
          `;
          activePlaceholderRef.current = null;
        } else {
          const imgHtml = `<br/><img src="${event.target.result}" style="display: block; margin: 20px auto; max-width: 80%; border-radius: 12px; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1); cursor: pointer;" alt="Story Illustration" /><p><br/></p>`;
          insertHTML(imgHtml);
        }
      };
      reader.readAsDataURL(file);
      e.target.value = null;
    }
  };

  const handleMenuClick = (item) => {
    setActiveMenu(activeMenu === item ? null : item);
    setShowFontMenu(false);
    setShowSizeMenu(false);
  };

  const execCmd = (command, value = null) => {
    document.execCommand(command, false, value);
    if (editorRef.current) {
      editorRef.current.focus();
    }
    checkFormats();
  };

  const generateTitlePageHTML = () => {
    const title = predefinedData?.basics?.title || "TITLE";
    const subtitle = predefinedData?.basics?.subtitle || "SUBTITLE";
    const author =
      predefinedData?.basics?.author || predefinedData?.author || "BY NAME";

    const IMAGE_PLUS_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="filter: drop-shadow(0 4px 6px rgba(99, 102, 241, 0.2))"><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7"/><line x1="16" x2="22" y1="5" y2="5"/><line x1="19" x2="19" y1="2" y2="8"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>`;

    return `
      <div class="title-page-section" style="height: 1000px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 40px; margin-bottom: 32px; background: white; background: linear-gradient(to bottom, #ffffff, rgba(99, 102, 241, 0.03)); border-radius: 30px; border: 1px solid rgba(99, 102, 241, 0.1);">
        <div style="margin-bottom: 25px; font-weight: 800; color: #6366f1; letter-spacing: 0.3em; font-size: 12px; text-transform: uppercase;">Nation Young Author Presents</div>
        <h1 style="font-size: 4.5rem; font-weight: 900; margin-bottom: 15px; color: #1e293b; line-height: 1.1; text-shadow: 0 10px 20px rgba(0,0,0,0.05);">${title}</h1>
        <h2 style="font-size: 1.75rem; font-weight: 600; color: #64748b; margin-bottom: 50px; max-width: 80%;">${subtitle}</h2>
        
        <div class="cover-image-placeholder" contentEditable="false" style="width: 100%; max-width: 480px; height: 320px; margin: 0 auto 50px auto; border-radius: 40px; overflow: hidden; box-shadow: 0 20px 40px -10px rgba(99, 102, 241, 0.1); border: 4px dashed #6366f1; background: #fff; display: flex; align-items: center; justify-content: center; transform: rotate(-1deg); cursor: pointer; transition: all 0.3s ease;">
          <div style="display: flex; flex-direction: column; align-items: center; justify-content: center;">
            ${IMAGE_PLUS_SVG}
            <div style="margin-top: 15px; font-weight: 800; font-size: 12px; color: #6366f1; text-transform: uppercase; letter-spacing: 0.1em;">Click to Upload Cover</div>
          </div>
        </div>

        <div style="margin-top: 20px;">
          <div style="font-size: 0.9rem; font-weight: 700; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.2em; margin-bottom: 10px;">Created By</div>
          <div style="font-size: 2.5rem; font-weight: 900; color: #4f46e5; font-family: 'Handwriting (Cursive)', cursive;">${author}</div>
        </div>
      </div>
      <div contentEditable="false" class="page-break-element" style="height: 64px; width: 100%; display: flex; align-items: center; justify-content: center; overflow: hidden; pointer-events: none; margin: 0;">
        <div style="width: 100%; border-bottom: 2px dashed #cbd5e1; position: relative;">
          <span style="position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); color: #94a3b8; font-size: 10px; font-weight: bold; background: white; padding: 0 15px; text-transform: uppercase;">Story Starts Below</span>
        </div>
      </div>
      <p><br/></p>
      <h2 style="font-weight: 900; color: #1e293b; margin-top: 40px;">Title of Your First Chapter</h2>
      <p>Once upon a time, my story began...</p>
    `;
  };

  const checkAutoPagination = () => {
    if (editorRef.current) {
      handleAutoPagination();
    }
  };

  const insertHTML = (html) => {
    if (editorRef.current) {
      editorRef.current.focus();

      // Check if we lost the selection (happens on some browser interactions)
      const selection = window.getSelection();
      if (
        !selection.rangeCount ||
        !editorRef.current.contains(selection.anchorNode)
      ) {
        // Selection is lost or outside, try to restore if we have a saved range
        // or just put it at the end of the current content
        const range = document.createRange();
        range.selectNodeContents(editorRef.current);
        range.collapse(false);
        selection.removeAllRanges();
        selection.addRange(range);
      }

      document.execCommand("insertHTML", false, html);
      checkPagination();
    }
  };

  useEffect(() => {
    // Initialize editor with Title Page if empty
    if (editorRef.current) {
      const content = editorRef.current.innerHTML.trim();
      if (
        !content ||
        content === "<p><br></p>" ||
        content === "<p><br /></p>"
      ) {
        editorRef.current.innerHTML = generateTitlePageHTML();
        setTimeout(checkPagination, 100);
      }
    }
  }, [predefinedData]);

  const checkFormats = () => {
    setActiveFormats({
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
    });
  };

  const handleEditAction = async (action) => {
    switch (action) {
      case "Undo":
        execCmd("undo");
        break;
      case "Redo":
        execCmd("redo");
        break;
      case "Cut":
        execCmd("cut");
        break;
      case "Copy":
        execCmd("copy");
        break;
      case "Paste":
        try {
          const text = await navigator.clipboard.readText();
          insertHTML(text.replace(/\n/g, "<br/>"));
        } catch (e) {
          console.error(e);
        }
        break;
      case "Find & Replace":
        const findText = prompt("Find what:");
        if (findText) {
          const replaceText = prompt("Replace with:");
          if (replaceText !== null && editorRef.current) {
            editorRef.current.innerHTML = editorRef.current.innerHTML
              .split(findText)
              .join(replaceText);
          }
        }
        break;
      default:
        break;
    }
    setActiveMenu(null);
  };

  const handleViewAction = (action) => {
    switch (action) {
      case "Print Layout":
        // Show related writers as requested
        setShowRelatedWriters(true);
        break;
      case "Outline":
        setShowOutline(!showOutline);
        break;
      case "Full Screen":
        if (!document.fullscreenElement) {
          containerRef.current?.requestFullscreen().catch((err) => {
            console.error(
              `Error attempting to enable full-screen mode: ${err.message} (${err.name})`,
            );
          });
        } else {
          document.exitFullscreen();
        }
        break;
      case "Zoom":
        setZoom(zoom === 100 ? 125 : zoom === 125 ? 150 : 100);
        break;
      default:
        break;
    }
    setActiveMenu(null);
  };

  const handleInsertAction = (action) => {
    switch (action) {
      case "Image":
        fileInputRef.current?.click();
        break;
      case "Image from URL":
        const imageUrl = prompt("Paste the image address (URL):");
        if (imageUrl) {
          insertHTML(
            `<img src="${imageUrl}" style="max-width: 100%; height: auto; border-radius: 12px; margin: 15px 0; display: block; box-shadow: 0 4px 20px rgba(0,0,0,0.1);" />`,
          );
          setTimeout(checkPagination, 500); // Wait for image to load to adjust pagination
        }
        break;
      case "Table":
        insertHTML(
          '<br/><table border="1" style="width:100%; border-collapse: collapse; border-color: #cbd5e1; margin: 20px 0;"><tbody><tr><td style="padding: 10px; border: 1px solid #cbd5e1; font-weight: bold; background-color: #f8fafc;">Header 1</td><td style="padding: 10px; border: 1px solid #cbd5e1; font-weight: bold; background-color: #f8fafc;">Header 2</td></tr><tr><td style="padding: 10px; border: 1px solid #cbd5e1;">Data 1</td><td style="padding: 10px; border: 1px solid #cbd5e1;">Data 2</td></tr></tbody></table><p><br/></p>',
        );
        break;
      case "Drawing":
        setShowDrawing(true);
        break;
      case "Link":
        handleInsertLink();
        break;
      case "Related Images":
        setShowIllustrationsSidebar(true);
        setShowRightSidebarMobile(true);
        setIllusCategory("Young Author's");
        setIllusSubcategory("Fantasy Realm");
        break;
      case "Special Characters":
        setShowSpecialChars(true);
        break;
      default:
        break;
    }
    setActiveMenu(null);
  };

  const handleFormatAction = (action, option = null) => {
    if (editorRef.current) editorRef.current.focus();

    if (option) {
      if (option.cmd === "lineHeight") {
        const selection = window.getSelection();
        if (selection.rangeCount > 0) {
          const range = selection.getRangeAt(0);

          if (range.collapsed) {
            let parent = range.startContainer.parentElement;
            // Traverse up until we find a block element or reach the editor
            while (
              parent &&
              parent !== editorRef.current &&
              ![
                "P",
                "DIV",
                "H1",
                "H2",
                "H3",
                "H4",
                "H5",
                "H6",
                "LI",
                "BLOCKQUOTE",
              ].includes(parent.tagName)
            ) {
              parent = parent.parentElement;
            }
            if (parent && parent !== editorRef.current) {
              parent.style.lineHeight = option.val;
            } else {
              execCmd("formatBlock", "P");
              setTimeout(() => {
                const newParent =
                  window.getSelection().anchorNode.parentElement;
                if (newParent) newParent.style.lineHeight = option.val;
              }, 0);
            }
          } else {
            const span = document.createElement("span");
            span.style.lineHeight = option.val;
            span.style.display = "inline-block";
            span.appendChild(range.extractContents());
            range.insertNode(span);
          }
        }
      } else {
        execCmd(option.cmd, option.val);
      }
      setActiveMenu(null);
      return;
    }

    // Default category actions
    switch (action) {
      case "Text":
        execCmd("bold");
        break;
      case "Paragraph Styles":
        break; // Do nothing on category click
      case "Align & Indent":
        execCmd("justifyCenter");
        break;
      case "Line Spacing":
        handleFormatAction("Line Spacing", { cmd: "lineHeight", val: "1.5" });
        break;
      default:
        break;
    }
    setActiveMenu(null);
  };

  const handleToolsAction = (action) => {
    switch (action) {
      case "Spelling & Grammar":
        setShowGrammar(true);
        break;
      case "Word Count":
        setShowWordCount(true);
        break;
      case "Dictionary":
        setShowDictionary(true);
        break;
      case "Accessibility":
        setShowAccessibility(true);
        break;
      case "Voice Dictation":
        setShowDictation(true);
        break;
      case "Translator":
        setShowTranslator(true);
        break;
      default:
        break;
    }
    setActiveMenu(null);
  };

  const handleExportAction = (action) => {
    switch (action) {
      case "Download as PDF":
        handleDownload("PDF");
        break;
      case "Download as Word":
        handleDownload("DOCX");
        break;
      case "Publish Online":
        setShowPublishPopup(true);
        break;
      default:
        break;
    }
    setActiveMenu(null);
  };

  const handleSaveDraft = () => {
    if (!editorRef.current) return;
    const content = editorRef.current.innerHTML;
    const blob = new Blob([content], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Draft_${predefinedData?.basics?.title || "Untitled"}.html`;
    link.click();
    URL.revokeObjectURL(url);
    alert("Draft saved and downloaded successfully!");
  };

  const handleDownload = (type) => {
    if (!editorRef.current) return;
    const title = predefinedData?.basics?.title || "My_Masterpiece";

    // Immediate feedback for the user
    alert(`Preparing your ${type} export... Please wait a moment.`);

    // ─── Step 1: Deep-clone and Clean ──────────────────────────────────────────
    const editorClone = editorRef.current.cloneNode(true);

    // Remove all page-break artifacts and the empty paragraphs that often follow them
    editorClone.querySelectorAll(".page-break-element").forEach((el) => {
      // Create a clean break for PDF that forces a new page without extra space
      el.style.cssText =
        "height: 0px !important; margin: 0 !important; padding: 0 !important; border: none !important; page-break-after: always !important; display: block !important; visibility: hidden !important;";
      el.innerHTML = "";

      // Clean up following paragraphs that are just remnants of the editor jump
      let next = el.nextElementSibling;
      if (next && next.tagName === "P") {
        if (!next.innerText.trim() && !next.querySelector("img, canvas")) {
          next.remove();
        }
      }
    });

    // Remove empty list items that cause "phantom dots"
    editorClone.querySelectorAll("li").forEach((li) => {
      const hasContent =
        li.innerText.trim().length > 0 ||
        li.querySelector("img") ||
        li.querySelector("canvas");
      if (!hasContent) li.remove();
    });

    // Remove empty lists
    editorClone.querySelectorAll("ul, ol").forEach((list) => {
      if (list.children.length === 0) list.remove();
    });

    // Strip editor-only padding/min-height
    editorClone.style.paddingBottom = "0";
    editorClone.style.minHeight = "auto";

    // Ensure all content is non-editable
    editorClone
      .querySelectorAll("[contenteditable]")
      .forEach((el) => el.removeAttribute("contenteditable"));

    const cleanHTML = editorClone.innerHTML;

    // ─── Step 2: Shared Styling ────────────────────────────────────────────────
    const fontFamily =
      activeFont && activeFont.family
        ? activeFont.family.replace(/"/g, "'").replace(/;/g, "")
        : "sans-serif";

    const PD = "96px"; // 1 inch approx
    const LH = "32px"; // matching editor line height
    const FS = "18px"; // matching editor font size

    // ─── Step 3: Handle Export Logic ───────────────────────────────────────────
    switch (type) {
      case "PDF":
      case "PRINT": {
        const printCSS = `
          @page { 
            size: A4 portrait; 
            margin-top: ${TOP_MARGIN}px;
            margin-bottom: ${BOTTOM_MARGIN}px;
            margin-left: 20mm;
            margin-right: 20mm;
          }
          *, *::before, *::after { box-sizing: border-box !important; }
          body { 
            margin: 0 !important; 
            padding: 0 !important; 
            background: white !important; 
            -webkit-print-color-adjust: exact;
          }
          .pw {
            width: 180mm;
            margin: 0 auto !important;
            font-family: ${fontFamily}, sans-serif !important;
            font-size: ${FS} !important;
            line-height: ${LH} !important;
            color: #1e293b;
            background: white !important;
          }
          .pw p, .pw div:not(.toc-element):not(.page-break-element) {
            margin: 0 !important;
            padding: 0 !important;
            min-height: ${LH};
          }
          .pw h1 { font-size: 2.25rem; font-weight: 900; line-height: 1.2; margin: 0 0 16px 0; color: #0f172a; }
          .pw h2 { font-size: 1.5rem; font-weight: 700; line-height: 1.3; margin: 24px 0 8px 0; color: #1e293b; }
          .pw ul, .pw ol { margin: 8px 0; padding-left: 1.5em; }
          .pw li { line-height: ${LH}; margin-bottom: 4px; }
          .pw img { max-width: 100%; height: auto; display: block; border-radius: 8px; margin: 16px auto; }
          .pw .page-break-element { 
            height: 0 !important; 
            margin: 0 !important; 
            padding: 0 !important;
            page-break-after: always !important; 
            break-after: page !important; 
            display: block !important;
            border: none !important;
          }
          .pw .toc-element { border: 1px solid #e2e8f0; padding: 32px; border-radius: 12px; background: #fafafa; margin: 20px 0; page-break-inside: avoid; }
        `;

        const oldFrame = document.getElementById("wysiwyg-export-frame");
        if (oldFrame) oldFrame.remove();

        const iframe = document.createElement("iframe");
        iframe.id = "wysiwyg-export-frame";
        iframe.style.cssText =
          "position:fixed; top:0; left:-9999px; width:794px; height:1123px; border:none; opacity:0;";
        document.body.appendChild(iframe);

        const iDoc = iframe.contentWindow.document;
        iDoc.open();
        iDoc.write(
          `<html><head><title>${title}</title><style>${printCSS}</style></head><body><div class="pw">${cleanHTML}</div></body></html>`,
        );
        iDoc.close();

        setTimeout(() => {
          iframe.contentWindow.focus();
          iframe.contentWindow.print();
          if (type === "PDF")
            alert(
              "Download complete! If the window didn't open, please check your pop-up blocker.",
            );
        }, 1000);
        break;
      }

      case "DOCX": {
        const docCSS = `body { font-family: ${fontFamily}, sans-serif; padding: ${PD}; line-height: ${LH}; } .page-break-element { page-break-after: always; }`;
        const source = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><style>${docCSS}</style></head><body>${cleanHTML}</body></html>`;
        const blob = new Blob(["\ufeff", source], {
          type: "application/msword",
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${title}.doc`;
        a.click();
        URL.revokeObjectURL(url);
        break;
      }

      case "EPUB": {
        // E-book ready HTML format (often preferred for EPUB readers)
        const epubStyles = `body { font-family: ${fontFamily}, sans-serif; max-width: 800px; margin: 0 auto; padding: 40px; line-height: 1.6; } h1 { text-align: center; } .page-break-element { border-top: 1px solid #eee; margin: 40px 0; } img { max-width: 100%; }`;
        const source = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${title}</title><style>${epubStyles}</style></head><body>${cleanHTML}</body></html>`;
        const blob = new Blob([source], { type: "text/html" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${title}.epub.html`;
        a.click();
        URL.revokeObjectURL(url);
        break;
      }

      default: {
        // Plain text
        const text = editorRef.current.innerText;
        const blob = new Blob([text], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${title}_Draft.txt`;
        a.click();
        URL.revokeObjectURL(url);
        break;
      }
    }
  };

  const handleFontChange = (font) => {
    setActiveFont(font);
    setShowFontMenu(false);
    execCmd("fontName", font.family);
  };

  const handleSizeChange = (size) => {
    setActiveSize(size);
    setShowSizeMenu(false);
    execCmd("fontSize", size);
  };

  const handleInsertLink = () => {
    const selection = window.getSelection();
    let range;
    if (selection.rangeCount > 0) {
      range = selection.getRangeAt(0);
    } else {
      if (editorRef.current) {
        editorRef.current.focus();
        selection.selectAllChildren(editorRef.current);
        selection.collapseToEnd();
        range = selection.getRangeAt(0);
      } else {
        return;
      }
    }

    const url = prompt("Enter the link URL:", "https://");
    if (!url) return;

    if (range.collapsed) {
      const text = prompt(
        "Enter the text to display for the link:",
        "Click here",
      );
      if (!text) return;

      const link = document.createElement("a");
      link.href = url;
      link.innerText = text;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      range.insertNode(link);

      // Add a space after the link for easier continuing typing
      const space = document.createTextNode("\u00A0");
      range.setStartAfter(link);
      range.insertNode(space);
      range.setStartAfter(space);
      range.collapse(true);
      selection.removeAllRanges();
      selection.addRange(range);
    } else {
      document.execCommand("createLink", false, url);
      // Attempt to set target="_blank" on the newly created link
      setTimeout(() => {
        const parent = selection.anchorNode.parentElement;
        const link = parent.closest("a");
        if (link) {
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        }
      }, 0);
    }
    if (editorRef.current) editorRef.current.focus();
    checkPagination();
  };

  const handleTemplateClick = (templateName) => {
    setActiveMenu(null);
    if (!editorRef.current) return;

    let templateTitle = templateName;
    let templateContent = "";

    switch (templateName) {
      case "Blank document":
        templateTitle = "Untitled Story";
        templateContent = "";
        break;
      case "Fairy Tale":
        templateTitle = "Once Upon a Time...";
        templateContent =
          "<p>In a faraway kingdom where dragons soared above cloud-capped mountains, there lived a brave young soul named [Name]. The kingdom was known for its magical enchanted forests.</p><div style='text-align: center; margin: 20px 0; color: #6366f1; font-style: italic; font-weight: bold;'>~ ~ ~</div><p>One sunny morning, [Name] discovered a mysterious glowing object hidden beneath the roots of the oldest oak tree.</p>";
        break;
      case "Sci-Fi Adventure":
        templateTitle = "Mission to Sector 7";
        templateContent =
          "<p>Captain's Log, Stardate 3421.5. Our ship, the <em>Stellar Voyager</em>, has just entered the asteroid belt of Sector 7. The radar is picking up strange, rhythmic signals.</p><p style='background-color: #f1f5f9; padding: 10px; border-left: 4px solid #3b82f6; margin: 15px 0;'>ALERT: Unknown vessel approaching at warp speed.</p><p>We have to act fast before they lock onto our navigation systems.</p>";
        break;
      case "Mystery":
        templateTitle = "The Secret of the Old Mansion";
        templateContent =
          "<p>The floorboards creaked loudly as Detective [Name] stepped into the abandoned hallway. The air was thick with dust and the smell of ancient secrets.</p><p>A single, muddy footprint led towards the locked library door. Who could have been here? And more importantly... what were they looking for?</p>";
        break;
      case "Super Hero":
        templateTitle = "The Rise of [Hero Name]";
        templateContent =
          "<p>Metro City was in chaos. The sky had turned a strange shade of purple, and giant robots were marching down Main Street.</p><p>Just when all hope seemed lost, a figure swooped down from the clouds. It was [Hero Name]! With a flash of [color] energy, the first robot was sent flying.</p>";
        break;
      default:
        break;
    }

    editorRef.current.innerHTML = `<h1 style="font-size: 2.25rem; font-weight: 900; color: #1e293b; margin-bottom: 1rem; outline: none;">${templateTitle}</h1><div style="font-size: 1.125rem; color: #475569; line-height: 2; outline: none;">${templateContent}</div>`;
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        !e.target.closest(".menu-container") &&
        !e.target.closest(".font-menu-container") &&
        !e.target.closest(".size-menu-container") &&
        !e.target.closest(".theme-menu-container")
      ) {
        setActiveMenu(null);
        setShowFontMenu(false);
        setShowSizeMenu(false);
        setShowThemeMenu(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  return (
    <div
      ref={containerRef}
      className={`font-['Nunito'] flex flex-col min-h-[600px] overflow-hidden w-full relative border-b transition-colors duration-500 ${theme === 'dark' ? 'bg-slate-950' : activeThemeObj.bg} ${activeThemeObj.panelBorder} ${isFullscreen ? "h-screen" : "h-[calc(100vh-150px)]"}`}
    >
      <style>{`
        .editor-content a {
          color: #4f46e5;
          text-decoration: underline;
          cursor: pointer;
        }
        .editor-content h1 { font-size: 2.5em; font-weight: 900; margin: 1rem 0; line-height: 1.2; }
        .editor-content h2 { font-size: 1.8em; font-weight: 800; margin: 0.8rem 0; line-height: 1.3; }
        .editor-content h3 { font-size: 1.4em; font-weight: 700; margin: 0.6rem 0; line-height: 1.4; }
        .editor-content p { margin-bottom: 1rem; }
        .editor-content ul { list-style-type: disc; padding-left: 2rem; margin: 1rem 0; }
        .editor-content ol { list-style-type: decimal; padding-left: 2rem; margin: 1rem 0; }
        .editor-content li { margin-bottom: 0.5rem; display: list-item; }
        .editor-content p, .editor-content h1, .editor-content h2, .editor-content h3, .editor-content li {
          color: ${theme === 'dark' ? '#cbd5e1' : '#1e293b'} !important;
        }
        .title-page-section * {
          color: ${theme === 'dark' ? '#cbd5e1' : '#1e293b'} !important;
        }
        .title-page-section h1 {
          color: ${theme === 'dark' ? '#cbd5e1' : '#1e293b'} !important;
        }
        .title-page-section h2 {
          color: ${theme === 'dark' ? '#94a3b8' : '#64748b'} !important;
        }
      `}</style>
      {/* MOBILE TOOLBAR TOGGLE */}
      <div
        className={`md:hidden flex items-center gap-2 border-b px-3 py-2 shrink-0 transition-colors duration-500 ${activeThemeObj.panelBg} ${activeThemeObj.panelBorder}`}
      >
        <button
          onClick={() => setShowLeftSidebar(!showLeftSidebar)}
          className={`p-2 rounded-lg transition-colors ${
              theme === 'dark' ? "bg-slate-800 text-slate-400 hover:bg-indigo-900/40 hover:text-indigo-400" : "bg-slate-100 text-slate-600 hover:bg-indigo-100 hover:text-indigo-600"
          }`}
          title="Story Tools"
        >
          <MessageSquare className="w-4 h-4" />
        </button>
        <span className={`text-sm font-black flex-1 text-center truncate ${theme === 'dark' ? "text-slate-200" : "text-slate-700"}`}>
          Young Writer's Pad
        </span>
        <button
          onClick={() => setShowRightSidebarMobile(!showRightSidebarMobile)}
          className={`p-2 rounded-lg transition-colors ${
              theme === 'dark' ? "bg-slate-800 text-slate-400 hover:bg-indigo-900/40 hover:text-indigo-400" : "bg-slate-100 text-slate-600 hover:bg-indigo-100 hover:text-indigo-600"
          }`}
          title="Book Tools"
        >
          <BookOpen className="w-4 h-4" />
        </button>
      </div>
      {/* TOP BAR - MENU OPTIONS */}
      <div
        className={`border-b px-4 py-2 flex items-center justify-between shrink-0 transition-colors duration-500 relative z-50 ${
          theme === 'dark' ? 'bg-slate-900 border-slate-800' : `${activeThemeObj.panelBg} ${activeThemeObj.panelBorder}`
        }`}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/book-studio")}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all ${
              theme === "dark"
                ? "bg-slate-800 text-slate-400 hover:bg-indigo-900/40 hover:text-indigo-400"
                : "bg-slate-50 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 border border-slate-100"
            }`}
            title="Back to Creative Book"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="text-sm font-bold">Back</span>
          </button>
          <div className="flex flex-col">
          <input
            type="text"
            className={`text-xl font-black outline-none bg-transparent px-2 py-1 rounded-lg transition-colors ${
                theme === 'dark' ? "text-slate-100 hover:bg-slate-800" : "text-slate-800 hover:bg-slate-50"
            }`}
            defaultValue="Young Writer's Pad"
          />
          <div className="flex gap-1 ml-1 mt-1 menu-container relative">
            {[
              "File",
              "Edit",
              "View",
              "Insert",
              "Format",
              "Tools",
              "Export",
            ].map((item) => (
              <div key={item} className="relative">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleMenuClick(item);
                  }}
                  className={`text-[13px] font-bold px-3 py-1 rounded-md transition-colors ${
                      activeMenu === item 
                      ? (theme === 'dark' ? "bg-slate-800 text-indigo-400" : "bg-slate-200 text-slate-800") 
                      : (theme === 'dark' ? "text-slate-500 hover:bg-slate-800 hover:text-slate-300" : "text-slate-500 hover:bg-slate-100")
                  }`}
                >
                  {item}
                </button>
                {activeMenu === item &&
                  (item === "File" ? (
                    <div
                      className={`absolute top-full left-0 mt-1 border shadow-xl rounded-lg p-5 w-[700px] z-[60] cursor-default transition-colors ${
                          theme === 'dark' ? "bg-slate-900 border-slate-700 shadow-none" : "bg-white border-slate-200 shadow-xl"
                      }`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex justify-between items-center mb-4">
                        <div className={`font-extrabold text-lg ${theme === 'dark' ? "text-slate-100" : "text-slate-800"}`}>
                          New Story Templates
                        </div>
                      </div>
                      <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
                        <div
                          onClick={() => handleTemplateClick("Blank document")}
                          className="flex flex-col items-center gap-2 cursor-pointer group min-w-[120px]"
                        >
                          <div className="w-[110px] h-[140px] bg-white border-2 border-slate-200 group-hover:border-indigo-500 rounded-lg flex items-center justify-center transition-colors shadow-sm group-hover:shadow-md">
                            <FilePlus className="w-10 h-10 text-slate-400 group-hover:text-indigo-500" />
                          </div>
                          <span className="text-[13px] font-bold text-slate-600 text-center">
                            Blank document
                          </span>
                        </div>
                        <div
                          onClick={() => handleTemplateClick("Fairy Tale")}
                          className="flex flex-col items-center gap-2 cursor-pointer group min-w-[120px]"
                        >
                          <div className="w-[110px] h-[140px] bg-indigo-50/50 border-2 border-slate-200 group-hover:border-indigo-500 rounded-lg p-3 transition-colors shadow-sm group-hover:shadow-md border-t-8 border-t-indigo-400">
                            <div className="h-3 bg-indigo-200 rounded w-3/4 mb-3 mt-1"></div>
                            <div className="h-2 bg-indigo-100 rounded w-full mb-1.5"></div>
                            <div className="h-2 bg-indigo-100 rounded w-full mb-1.5"></div>
                            <div className="h-2 bg-indigo-100 rounded w-5/6 mb-4"></div>
                            <div className="h-10 bg-indigo-100/50 rounded w-full mt-auto"></div>
                          </div>
                          <span className="text-[13px] font-bold text-slate-600 text-center">
                            Fairy Tale
                          </span>
                        </div>
                        <div
                          onClick={() =>
                            handleTemplateClick("Sci-Fi Adventure")
                          }
                          className="flex flex-col items-center gap-2 cursor-pointer group min-w-[120px]"
                        >
                          <div className="w-[110px] h-[140px] bg-emerald-50/50 border-2 border-slate-200 group-hover:border-emerald-500 rounded-lg p-3 transition-colors flex flex-col items-center shadow-sm group-hover:shadow-md border-t-8 border-t-emerald-400">
                            <div className="w-full h-12 bg-emerald-100 rounded mb-3 mt-1"></div>
                            <div className="h-2 bg-emerald-200 rounded w-full mb-1.5"></div>
                            <div className="h-2 bg-emerald-200 rounded w-full mb-1.5"></div>
                            <div className="h-2 bg-emerald-200 rounded w-3/4"></div>
                          </div>
                          <span className="text-[13px] font-bold text-slate-600 text-center">
                            Sci-Fi Adventure
                          </span>
                        </div>
                        <div
                          onClick={() => handleTemplateClick("Mystery")}
                          className="flex flex-col items-center gap-2 cursor-pointer group min-w-[120px]"
                        >
                          <div className="w-[110px] h-[140px] bg-rose-50/50 border-2 border-slate-200 group-hover:border-rose-500 rounded-lg p-3 transition-colors shadow-sm group-hover:shadow-md border-t-8 border-t-rose-400">
                            <div className="h-5 bg-rose-200 rounded w-full mb-4 mt-1"></div>
                            <div className="h-2 bg-rose-100 rounded w-full mb-2"></div>
                            <div className="h-2 bg-rose-100 rounded w-full mb-2"></div>
                            <div className="h-2 bg-rose-100 rounded w-4/5 mb-2"></div>
                            <div className="h-2 bg-rose-100 rounded w-3/4"></div>
                          </div>
                          <span className="text-[13px] font-bold text-slate-600 text-center">
                            Mystery
                          </span>
                        </div>
                        <div
                          onClick={() => handleTemplateClick("Super Hero")}
                          className="flex flex-col items-center gap-2 cursor-pointer group min-w-[120px]"
                        >
                          <div className="w-[110px] h-[140px] bg-amber-50/50 border-2 border-slate-200 group-hover:border-amber-500 rounded-lg p-3 transition-colors flex flex-col items-center shadow-sm group-hover:shadow-md border-t-8 border-t-amber-400">
                            <div className="w-10 h-10 rounded-full bg-amber-200 mb-3 mt-1"></div>
                            <div className="h-2 bg-amber-100 rounded w-full mb-2"></div>
                            <div className="h-2 bg-amber-100 rounded w-5/6"></div>
                          </div>
                          <span className="text-[13px] font-bold text-slate-600 text-center">
                            Super Hero
                          </span>
                        </div>
                      </div>
                      <div className={`border-t mt-2 pt-4 flex flex-col gap-1 ${theme === 'dark' ? "border-slate-800" : "border-slate-100"}`}>
                        {["Open...", "Make a copy", "Rename", "Print"].map(
                          (subItem) => (
                            <div
                              key={subItem}
                              onClick={() => {
                                if (subItem === "Print") handleDownload("PDF");
                                setActiveMenu(null);
                              }}
                              className={`px-3 py-2 text-[13px] font-bold cursor-pointer rounded transition-colors ${
                                  theme === 'dark' ? "text-slate-400 hover:bg-slate-800 hover:text-slate-200" : "text-slate-600 hover:bg-slate-50"
                              }`}
                            >
                              {subItem}
                            </div>
                          ),
                        )}
                      </div>
                    </div>
                  ) : (
                    <div
                      className={`absolute top-full left-0 mt-1 border shadow-xl rounded-lg py-2 w-56 z-[60] cursor-default transition-colors ${
                          theme === 'dark' ? "bg-slate-900 border-slate-700 shadow-none" : "bg-white border-slate-200 shadow-xl"
                      }`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {MENUS[item]?.map((subItem) => (
                        <div
                          key={subItem}
                          onMouseDown={(e) => {
                            e.preventDefault(); // CRITICAL: Stop editor from losing focus selection
                            if (subItem === "Zoom") {
                              e.stopPropagation();
                              return;
                            }
                            // If it has a submenu, we might want to prevent click closure but still allow interaction
                            if (FORMAT_SUBMENUS[subItem]) {
                              e.stopPropagation();
                              return;
                            }

                            // Trigger action here on mouse down to ensure cursor position is preserved
                            if (item === "Edit") {
                              handleEditAction(subItem);
                            } else if (item === "View") {
                              handleViewAction(subItem);
                            } else if (item === "Insert") {
                              handleInsertAction(subItem);
                            } else if (item === "Format") {
                              handleFormatAction(subItem);
                            } else if (item === "Tools") {
                              handleToolsAction(subItem);
                            } else if (item === "Export") {
                              handleExportAction(subItem);
                            }
                          }}
                          className={`relative px-4 py-2 hover:bg-slate-50 text-[13px] font-bold text-slate-600 cursor-pointer transition-colors flex justify-between items-center group ${subItem === "Zoom" ? "cursor-default hover:bg-transparent" : ""}`}
                        >
                          <div className="flex items-center gap-2">
                            {subItem}
                          </div>
                          {FORMAT_SUBMENUS[subItem] && (
                            <ChevronRight className="w-3 h-3 text-slate-400" />
                          )}
                          {FORMAT_SUBMENUS[subItem] && (
                            <div className="absolute left-full top-[-8px] ml-0 hidden group-hover:block bg-white border border-slate-200 shadow-2xl rounded-xl py-2 w-48 z-[100] animate-in fade-in slide-in-from-left-2 duration-200">
                              {FORMAT_SUBMENUS[subItem].map((opt) => (
                                <div
                                  key={opt.label}
                                  onMouseDown={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                  }}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleFormatAction(subItem, opt);
                                  }}
                                  className="px-4 py-2.5 hover:bg-indigo-50 hover:text-indigo-600 text-[13px] font-bold text-slate-600 transition-colors flex items-center justify-between"
                                >
                                  {opt.label}
                                </div>
                              ))}
                            </div>
                          )}
                          {subItem === "Zoom" && (
                            <div
                              className="flex items-center gap-3 bg-slate-100 rounded-lg px-2 py-1"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <button
                                onClick={() => setZoom(Math.max(50, zoom - 10))}
                                className="p-1 hover:bg-white rounded-md transition-colors text-slate-500 hover:text-indigo-600"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span
                                className="min-w-[45px] text-center text-xs font-black text-indigo-600 cursor-pointer hover:underline"
                                onClick={() => setZoom(100)}
                                title="Reset to 100%"
                              >
                                {zoom}%
                              </span>
                              <button
                                onClick={() =>
                                  setZoom(Math.min(200, zoom + 10))
                                }
                                className="p-1 hover:bg-white rounded-md transition-colors text-slate-500 hover:text-indigo-600"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ))}
              </div>
            ))}
          </div>
        </div>
      </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleSaveDraft}
            className={`hidden sm:flex px-4 py-2 font-bold rounded-lg items-center gap-2 text-sm transition-all active:scale-95 ${
                theme === 'dark' ? "bg-slate-800 text-slate-300 hover:bg-slate-700" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Save className="w-4 h-4" /> Save Draft
          </button>
          <button
            onClick={handleSaveDraft}
            className={`p-2 sm:hidden font-bold rounded-lg flex items-center transition-all active:scale-95 ${
                theme === 'dark' ? "bg-slate-800 text-slate-300 hover:bg-slate-700" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
            title="Save Draft"
          >
            <Save className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleDownload("PDF")}
            className={`hidden sm:flex px-4 py-2 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 items-center gap-2 text-sm transition-all active:scale-95 ${
                theme === 'dark' ? "shadow-none" : "shadow-md"
            }`}
          >
            <Download className="w-4 h-4" /> Export
          </button>
          <button
            onClick={() => handleDownload("PDF")}
            className="p-2 sm:hidden bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 flex items-center shadow-md transition-colors"
            title="Export"
          >
            <Download className="w-4 h-4" />
          </button>

          {/* Quick Action Tools */}
          <div className={`flex items-center gap-1 border-l pl-2 ${theme === 'dark' ? "border-slate-800" : "border-slate-200"}`}>
            <button
              onClick={() => setShowDictation(true)}
              className={`p-2 rounded-lg transition-colors ${
                  theme === 'dark' ? "text-slate-500 hover:text-indigo-400 hover:bg-slate-800" : "text-slate-400 hover:text-indigo-600 hover:bg-indigo-50"
              }`}
              title="Voice Dictation"
            >
              <Mic className="w-5 h-5" />
            </button>
            <button
              onClick={() => setShowTranslator(true)}
              className={`p-2 rounded-lg transition-colors ${
                  theme === 'dark' ? "text-slate-500 hover:text-indigo-400 hover:bg-slate-800" : "text-slate-400 hover:text-indigo-600 hover:bg-indigo-50"
              }`}
              title="Story Translator (Hindi/Telugu)"
            >
              <Languages className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        style={{ display: "none" }}
        onChange={handleImageUpload}
      />

      {/* FORMATTING TOOLBAR */}
      <div
        className={`border-b px-2 md:px-4 py-2 md:py-3 flex items-center gap-1 md:gap-2 shrink-0 flex-wrap shadow-sm z-40 w-full relative transition-colors duration-500 ${
          theme === 'dark' ? 'bg-slate-900 border-slate-800' : `${activeThemeObj.panelBg} ${activeThemeObj.panelBorder}`
        }`}
      >
        <div className={`flex items-center gap-1 border-r pr-2 relative font-menu-container ${theme === 'dark' ? "border-slate-800" : "border-slate-200"}`}>
          <button
            onClick={() => setShowFontMenu(!showFontMenu)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-bold truncate max-w-[140px] transition-colors ${
                theme === 'dark' ? "text-slate-300 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            <span className="truncate">{activeFont.name.split(" ")[0]}</span>{" "}
            <ChevronDown className="w-3 h-3 shrink-0" />
          </button>

           {showFontMenu && (
            <div className={`absolute top-full left-0 mt-1 border shadow-xl rounded-lg py-2 w-56 z-[60] transition-colors ${
                theme === 'dark' ? "bg-slate-900 border-slate-700 shadow-none" : "bg-white border-slate-200 shadow-xl"
            }`}>
              <div className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest mb-1 border-b ${
                  theme === 'dark' ? "text-slate-500 border-slate-800" : "text-slate-400 border-slate-100"
              }`}>
                SELECT FONT
              </div>
              {FONTS.map((font) => (
                <button
                  key={font.name}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleFontChange(font);
                  }}
                  className={`w-full text-left px-4 py-2 text-sm transition-colors flex items-center justify-between ${
                    activeFont.name === font.name 
                      ? (theme === 'dark' ? "text-indigo-400 bg-indigo-900/40" : "text-indigo-600 bg-indigo-50/50") 
                      : (theme === 'dark' ? "text-slate-400 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-50")
                  }`}
                  style={{ fontFamily: font.family }}
                >
                  {font.name}
                  {activeFont.name === font.name && (
                    <CheckCircle className="w-4 h-4" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={`flex items-center gap-1 border-r pr-3 pl-1 relative theme-menu-container ${theme === 'dark' ? "border-slate-800" : "border-slate-200"}`}>
          <button
            onClick={() => setShowThemeMenu(!showThemeMenu)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-bold transition-colors ${
                theme === 'dark' ? "text-slate-300 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            <Palette className="w-4 h-4" /> Theme
          </button>
          {showThemeMenu && (
            <div className="absolute top-full left-0 mt-1 bg-white border border-slate-200 shadow-xl rounded-lg py-2 w-56 z-[70] max-h-80 overflow-y-auto">
              <div className="px-4 py-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 border-b border-slate-100">
                SCENE THEMES
              </div>
              {WRITING_THEMES.map((theme) => (
                <button
                  key={theme.id}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    setActiveThemeId(theme.id);
                    setShowThemeMenu(false);
                  }}
                  className={`w-full text-left px-4 py-3 text-sm hover:bg-slate-50 transition-colors flex items-center justify-between ${activeThemeId === theme.id ? "text-indigo-600 bg-indigo-50/50" : "text-slate-700"}`}
                >
                  <span className="font-bold">{theme.name}</span>
                  {activeThemeId === theme.id && (
                    <CheckCircle className="w-4 h-4" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={`flex items-center gap-1 border-r pr-3 pl-1 relative size-menu-container ${theme === 'dark' ? "border-slate-800" : "border-slate-200"}`}>
          <button
            onClick={() => setShowSizeMenu(!showSizeMenu)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-bold transition-colors ${
                theme === 'dark' ? "text-slate-300 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            {SIZE_MAP[activeSize]} <ChevronDown className="w-3 h-3" />
          </button>
          {showSizeMenu && (
            <div className="absolute top-full left-0 mt-1 bg-white border border-slate-200 shadow-xl rounded-lg py-1 w-24 z-[60]">
              {Object.entries(SIZE_MAP).map(([size, label]) => (
                <button
                  key={size}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleSizeChange(size);
                  }}
                  className={`w-full text-center px-4 py-2 text-sm hover:bg-slate-50 transition-colors ${activeSize === size ? "text-indigo-600 font-bold bg-indigo-50/50" : "text-slate-700"}`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 border-r border-slate-200 pr-2 pl-2">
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

          <div className={`flex flex-col h-6 w-6 ml-1 cursor-pointer items-center justify-center rounded-md relative overflow-hidden group ${ theme === 'dark' ? 'hover:bg-slate-700' : 'hover:bg-slate-100' }`}>
            <Type className={`w-4 h-4 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`} />
            <div className="w-4 h-1 bg-red-500 rounded-full mt-[2px]" />
            <input
              type="color"
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              onChange={(e) => execCmd("foreColor", e.target.value)}
            />
          </div>
          <div className={`flex flex-col h-6 w-6 ml-1 cursor-pointer items-center justify-center rounded-md relative overflow-hidden group ${ theme === 'dark' ? 'hover:bg-slate-700' : 'hover:bg-slate-100' }`}>
            <PaintBucket className={`w-4 h-4 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`} />
            <div className="w-4 h-1 bg-yellow-400 rounded-full mt-[2px]" />
            <input
              type="color"
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              onChange={(e) => execCmd("hiliteColor", e.target.value)}
              title="Highlight Color"
            />
          </div>
          <EditorButton
            icon={Eraser}
            title="Clear Formatting"
            action={() => execCmd("removeFormat")}
          />
        </div>

        <div className={`flex items-center gap-1 border-r pr-2 pl-2 ${theme === 'dark' ? 'border-slate-700' : 'border-slate-200'}`}>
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
          <EditorButton
            icon={AlignJustify}
            title="Justify"
            active={activeFormats.justifyFull}
            action={() => execCmd("justifyFull")}
          />
        </div>

        <div className={`flex items-center gap-1 border-r pr-2 pl-2 ${theme === 'dark' ? 'border-slate-700' : 'border-slate-200'}`}>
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

        <div className={`flex items-center gap-1 border-r pr-2 pl-2 ${theme === 'dark' ? 'border-slate-700' : 'border-slate-200'}`}>
          {/* <EditorButton
            icon={Quote}
            title="Quote"
            action={() => execCmd("formatBlock", "BLOCKQUOTE")}
          /> */}
          <EditorButton
            icon={ImagePlus}
            title="Insert Image"
            action={() => fileInputRef.current?.click()}
          />
          <EditorButton
            icon={Brush}
            title="Draw Shapes"
            action={() => setShowShapesPopup(true)}
          />
          <EditorButton
            icon={Smile}
            title="Add Stickers"
            action={() => setShowStickersPopup(true)}
          />
          <EditorButton
            icon={Sticker}
            title="Add Icons"
            action={() => setShowIconsPopup(true)}
          />
          <EditorButton
            icon={TypeOutline}
            title="Add Illustrations"
            action={() => setShowIllustrationsSidebar(true)}
          />
          <EditorButton
            icon={LinkIcon}
            title="Insert Link"
            action={handleInsertLink}
          />
        </div>

        <div className="flex items-center gap-1 pl-2 ml-auto">
          <EditorButton
            icon={Undo}
            title="Undo"
            action={() => execCmd("undo")}
          />
          <EditorButton
            icon={Redo}
            title="Redo"
            action={() => execCmd("redo")}
          />
        </div>
      </div>

      {/* MAIN WORKSPACE */}
      <div className="flex-1 flex overflow-hidden">
        {/* LEFT SIDEBAR - STORY TOOLS (hidden on mobile, shown via toggle) */}
        <div
          className={`${
            showLeftSidebar ? "flex" : "hidden"
          } md:flex w-[260px] border-r flex-col overflow-y-auto shrink-0 z-20 absolute md:relative top-0 bottom-0 left-0 shadow-[4px_0_24px_rgba(0,0,0,0.02)] transition-all duration-500 ${
            theme === 'dark' ? 'bg-slate-900 border-slate-800' : `${activeThemeObj.panelBg} ${activeThemeObj.panelBorder}`
          }`}
        >
          <div className="p-4">
            <h3 className={`text-xs font-black uppercase tracking-widest mb-4 ${theme === 'dark' ? "text-slate-500" : "text-slate-400"}`}>
              Story Architecture
            </h3>
            <div className="space-y-1">
              <SidebarButton
                icon={LayoutTemplate}
                label="Cover Page Creator"
                iconBg="bg-amber-50"
                iconColor="text-amber-600"
                onClick={() => {
                  if (editorRef.current) {
                    // Position at the very top
                    const range = document.createRange();
                    range.setStart(editorRef.current, 0);
                    range.collapse(true);
                    const sel = window.getSelection();
                    sel.removeAllRanges();
                    sel.addRange(range);
                    insertHTML(generateTitlePageHTML());
                  }
                }}
              />
              <SidebarButton
                icon={FilePlus}
                label="Create Chapters"
                iconBg="bg-indigo-50"
                iconColor="text-indigo-600"
                onClick={() =>
                  insertHTML(
                    "<br/><h2><strong>Chapter Title</strong></h2><p>Start writing here...</p><br/>",
                  )
                }
              />
              <SidebarButton
                icon={Users}
                label="Add Characters"
                iconBg="bg-rose-50"
                iconColor="text-rose-600"
                onClick={() =>
                  insertHTML(
                    "<br/><p><strong>[Character Name]:</strong> (Role/Description)</p><br/>",
                  )
                }
              />
              <SidebarButton
                icon={Image}
                label="Add Scenes"
                iconBg="bg-emerald-50"
                iconColor="text-emerald-600"
                onClick={() =>
                  insertHTML(
                    "<br/><p><em>[Scene Setting: Time and Place]</em></p><br/>",
                  )
                }
              />
              <SidebarButton
                icon={MessageSquare}
                label="Dialogue Writer"
                iconBg="bg-blue-50"
                iconColor="text-blue-600"
                onClick={() =>
                  insertHTML(
                    '<br/><p><strong>[Name]:</strong> "Enter their dialogue here..."</p><br/>',
                  )
                }
              />
            </div>
          </div>

          <div className={`px-4 py-2 border-t ${theme === 'dark' ? "border-slate-800" : "border-slate-100"}`}>
            <h3 className={`text-xs font-black uppercase tracking-widest mb-4 mt-2 ${theme === 'dark' ? "text-slate-500" : "text-slate-400"}`}>
              Active Characters
            </h3>
            <div className="flex flex-wrap gap-2">
              {predefinedData &&
              predefinedData.characters &&
              predefinedData.characters.length > 0 ? (
                predefinedData.characters.map((char, idx) => (
                  <button
                    key={idx}
                    onClick={() =>
                      insertHTML(`&nbsp;<strong>${char.name}:</strong> `)
                    }
                    className={`px-3 py-1.5 ${idx % 2 === 0 ? "bg-rose-50 hover:bg-rose-100 border-rose-100 text-rose-600" : "bg-emerald-50 hover:bg-emerald-100 border-emerald-100 text-emerald-600"} border rounded-lg text-xs font-bold shadow-sm transition-colors cursor-pointer`}
                  >
                    {char.name}
                  </button>
                ))
              ) : (
                <>
                  <button
                    onClick={() =>
                      insertHTML("&nbsp;<strong>Oliver:</strong> ")
                    }
                    className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 border border-rose-100 text-rose-600 rounded-lg text-xs font-bold shadow-sm transition-colors cursor-pointer"
                  >
                    Oliver
                  </button>
                  <button
                    onClick={() =>
                      insertHTML("&nbsp;<strong>Professor:</strong> ")
                    }
                    className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 border border-emerald-100 text-emerald-600 rounded-lg text-xs font-bold shadow-sm transition-colors cursor-pointer"
                  >
                    Professor
                  </button>
                </>
              )}
              <button
                onClick={() =>
                  insertHTML("<br/><p><strong>[New Character]:</strong> </p>")
                }
                className="px-3 py-1.5 border border-dashed border-slate-300 text-slate-400 rounded-lg text-xs font-bold hover:bg-slate-50 cursor-pointer transition-colors"
              >
                + Add
              </button>
            </div>
          </div>

          <div className={`px-4 py-2 mt-2 border-t flex-1 ${theme === 'dark' ? "border-slate-800" : "border-slate-100"}`}>
            <h3 className={`text-xs font-black uppercase tracking-widest mb-4 mt-2 ${theme === 'dark' ? "text-slate-500" : "text-slate-400"}`}>
              Chapters
            </h3>
            <div className="space-y-2">
              {predefinedData &&
              predefinedData.chapters &&
              predefinedData.chapters.length > 0 ? (
                predefinedData.chapters.map((chap, idx) => (
                  <div
                    key={idx}
                    onClick={() =>
                      insertHTML(
                        `<br/><h2><strong>Chapter ${idx + 1}: ${chap.title}</strong></h2><br/>`,
                      )
                    }
                    className={`p-3 border rounded-xl cursor-pointer transition-colors ${
                      idx === 0 
                        ? (theme === 'dark' ? "bg-indigo-900/40 border-indigo-800" : "bg-indigo-50 border-indigo-100 hover:bg-indigo-100") 
                        : (theme === 'dark' ? "border-slate-800 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50")
                    }`}
                  >
                    <div
                      className={`text-xs font-bold mb-1 ${idx === 0 ? "text-indigo-400" : "text-slate-500"}`}
                    >
                      CHAPTER {idx + 1}
                    </div>
                    <div
                      className={`text-sm font-black ${idx === 0 ? (theme === 'dark' ? "text-indigo-300" : "text-indigo-700") : (theme === 'dark' ? "text-slate-300" : "text-slate-700")}`}
                    >
                      {chap.title}
                    </div>
                  </div>
                ))
              ) : (
                <>
                  <div
                    onClick={() =>
                      insertHTML(
                        "<br/><h2><strong>Chapter 1: The Discovery</strong></h2><br/>",
                      )
                    }
                    className="p-3 bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 rounded-xl cursor-pointer transition-colors"
                  >
                    <div className="text-xs font-bold text-indigo-400 mb-1">
                      CHAPTER 1
                    </div>
                    <div className="text-sm font-black text-indigo-700">
                      The Discovery
                    </div>
                  </div>
                  <div
                    onClick={() =>
                      insertHTML(
                        "<br/><h2><strong>Chapter 2: Into the Unknown</strong></h2><br/>",
                      )
                    }
                    className="p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors"
                  >
                    <div className="text-xs font-bold text-slate-400 mb-1">
                      CHAPTER 2
                    </div>
                    <div className="text-sm font-black text-slate-700">
                      Into the Unknown
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
          {/* Close button on mobile */}
          <button
            className="md:hidden absolute top-2 right-2 w-8 h-8 flex items-center justify-center bg-slate-200 hover:bg-slate-300 rounded-full text-slate-600 z-30"
            onClick={() => setShowLeftSidebar(false)}
          >
            ✕
          </button>
        </div>

        {/* CENTER EDITOR */}
        <div className="flex-1 overflow-y-auto bg-transparent p-4 md:p-8 flex justify-center custom-scrollbar relative">
          {selectedImage && (
            <div
              className="absolute z-50 bg-slate-800 text-white shadow-xl rounded-xl px-2 py-2 flex items-center gap-2 animate-in fade-in"
              style={{
                top: Math.max(0, imageToolbarPos.top),
                left: Math.max(0, imageToolbarPos.left),
              }}
            >
              <button
                onClick={(e) => {
                  e.preventDefault();
                  handleResizeImage("small");
                }}
                className="px-3 py-1.5 hover:bg-slate-700 rounded-lg text-xs font-bold transition-colors"
              >
                Small
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  handleResizeImage("medium");
                }}
                className="px-3 py-1.5 hover:bg-slate-700 rounded-lg text-xs font-bold transition-colors"
              >
                Medium
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  handleResizeImage("large");
                }}
                className="px-3 py-1.5 hover:bg-slate-700 rounded-lg text-xs font-bold transition-colors"
              >
                Large
              </button>
              <div className="w-px h-5 bg-slate-600 mx-1"></div>
              <div className="flex items-center gap-1">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    handleAlignImage("left");
                  }}
                  className="p-1.5 hover:bg-slate-700 rounded-lg transition-colors"
                  title="Align Left"
                >
                  <AlignLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    handleAlignImage("center");
                  }}
                  className="p-1.5 hover:bg-slate-700 rounded-lg transition-colors"
                  title="Align Center"
                >
                  <AlignCenter className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    handleAlignImage("right");
                  }}
                  className="p-1.5 hover:bg-slate-700 rounded-lg transition-colors"
                  title="Align Right"
                >
                  <AlignRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="w-px h-5 bg-slate-600 mx-1"></div>
              <button
                onMouseDown={handleStartDragImage}
                className={`p-2 rounded-lg transition-colors flex items-center gap-2 ${isDraggingImage ? "bg-indigo-600 text-white" : "hover:bg-slate-700 text-slate-300"}`}
                title="Drag to move"
              >
                <Move className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase">Drag</span>
              </button>
              <div className="w-px h-5 bg-slate-600 mx-1"></div>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  handleDeleteImage();
                }}
                className="p-1.5 hover:bg-red-500 hover:text-white text-red-400 rounded-lg transition-colors"
                title="Delete image"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}

          {selectedTable && (
            <div
              className="absolute z-50 bg-slate-800 text-white shadow-xl rounded-xl px-3 py-2 flex items-center gap-3 animate-in fade-in"
              style={{
                top: Math.max(0, tableToolbarPos.top),
                left: Math.max(0, tableToolbarPos.left),
              }}
            >
              <div className="flex items-center gap-1 border-r border-slate-600 pr-2">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    handleAddRow();
                  }}
                  className="p-1.5 hover:bg-slate-700 rounded-lg transition-colors flex flex-col items-center"
                  title="Add Row"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span className="text-[8px] font-bold uppercase mt-0.5">
                    Row
                  </span>
                </button>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    handleDeleteRow();
                  }}
                  className="p-1.5 hover:bg-red-500/20 hover:text-red-400 rounded-lg transition-colors flex flex-col items-center"
                  title="Delete Last Row"
                >
                  <Minus className="w-3.5 h-3.5" />
                  <span className="text-[8px] font-bold uppercase mt-0.5">
                    Row
                  </span>
                </button>
              </div>
              <div className="flex items-center gap-1 border-r border-slate-600 pr-2">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    handleAddColumn();
                  }}
                  className="p-1.5 hover:bg-slate-700 rounded-lg transition-colors flex flex-col items-center"
                  title="Add Column"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span className="text-[8px] font-bold uppercase mt-0.5">
                    Col
                  </span>
                </button>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    handleDeleteColumn();
                  }}
                  className="p-1.5 hover:bg-red-500/20 hover:text-red-400 rounded-lg transition-colors flex flex-col items-center"
                  title="Delete Last Column"
                >
                  <Minus className="w-3.5 h-3.5" />
                  <span className="text-[8px] font-bold uppercase mt-0.5">
                    Col
                  </span>
                </button>
              </div>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  handleDeleteTable();
                }}
                className="p-2 hover:bg-red-600 text-red-100 rounded-lg transition-colors"
                title="Delete Table"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}

          <div
            className="relative w-full max-w-[816px] transition-all duration-300 origin-top"
            style={{
              zoom: `${zoom}%`,
            }}
          >
            {/* Page Background Column - Now with visual gaps */}
            <div
              className="absolute inset-x-0 top-0 pointer-events-none flex flex-col z-0"
              style={{ gap: `${PAGE_GAP}px` }}
            >
              {Array.from({ length: pageCount }).map((_, i) => (
                <div
                  key={i}
                  className={`w-full min-w-0 h-[1056px] shrink-0 relative transition-all duration-500 ${
                    theme === 'dark' ? 'bg-slate-800/80 rounded-lg shadow-[0_0_40px_rgba(0,0,0,0.4)]' : activeThemeObj.paper
                  }`}
                  style={{
                    zIndex: 0,
                  }}
                >
                  <div
                    className={`absolute bottom-6 right-8 font-bold text-[10px] font-mono opacity-40 ${activeThemeObj.text} uppercase tracking-widest`}
                  >
                    — PAGE {i + 1} —
                  </div>
                </div>
              ))}
            </div>

            {/* Editable Content - Aligned perfectly to 32px line-height */}
            <div
              ref={editorRef}
              className={`relative z-10 w-full focus:outline-none transition-colors duration-500 editor-content ${
                theme === 'dark' ? 'text-slate-100' : activeThemeObj.text
              }`}
              style={{
                fontFamily: activeFont.family,
                minHeight: `${pageCount * PAGE_UNIT}px`,
                padding: "32px 96px", // 1 line of top padding, 3 lines of side padding
                lineHeight: "32px",
                fontSize: "18px",
                paddingBottom: "500px",
                backgroundColor: "transparent", // Reveal the paper background below
                wordBreak: "break-word",
                maskImage: `repeating-linear-gradient(to bottom, #000 0px, #000 ${PAGE_HEIGHT}px, transparent ${PAGE_HEIGHT}px, transparent ${PAGE_UNIT}px)`,
                WebkitMaskImage: `repeating-linear-gradient(to bottom, #000 0px, #000 ${PAGE_HEIGHT}px, transparent ${PAGE_HEIGHT}px, transparent ${PAGE_UNIT}px)`,
              }}
              contentEditable
              suppressContentEditableWarning={true}
              onInput={() => {
                checkAutoPagination();
                checkPagination();
                checkFormats();
              }}
              onKeyDown={(e) => {
                // Handle deletion of spacers if backspacing
                if (e.key === "Backspace") {
                  const selection = window.getSelection();
                  if (selection.rangeCount > 0) {
                    const range = selection.getRangeAt(0);
                    if (range.collapsed && range.startOffset === 0) {
                      const prev =
                        range.startContainer.parentElement
                          ?.previousElementSibling ||
                        range.startContainer.previousElementSibling;
                      if (
                        prev &&
                        prev.classList.contains("page-break-element")
                      ) {
                        e.preventDefault();
                        prev.remove();
                        checkPagination();
                        return;
                      }
                    }
                  }
                }

                if (e.key === "Enter") {
                  const selection = window.getSelection();
                  if (selection.rangeCount > 0) {
                    const range = selection.getRangeAt(0);
                    const rect = range.getBoundingClientRect();
                    const editorRect =
                      editorRef.current.getBoundingClientRect();
                    const y =
                      rect.top - editorRect.top + editorRef.current.scrollTop;
                    const posInPage = y % PAGE_UNIT;

                    // Fix for highlighter/style bleed:
                    // If we are at the end of a highlighted span, we want the next line to be clean.
                    const container = range.startContainer;
                    const parentElement =
                      container.nodeType === 3
                        ? container.parentElement
                        : container;
                    const hasHighlight =
                      parentElement.style.backgroundColor ||
                      (parentElement.closest("span") &&
                        parentElement.closest("span").style.backgroundColor);

                    // Trigger jump when text gets within BOTTOM_MARGIN (64px / 2 lines) of the page end
                    if (
                      posInPage > PAGE_HEIGHT - BOTTOM_MARGIN &&
                      posInPage < PAGE_HEIGHT
                    ) {
                      e.preventDefault();
                      // Jump = (remaining space on current page) + (the physical gap) + (starting margin on next page)
                      const jump =
                        PAGE_HEIGHT - posInPage + PAGE_GAP + TOP_MARGIN;

                      // Check if we are in a list
                      const isInList = parentElement.closest("ul, ol");
                      const isInLi = parentElement.closest("li");

                      if (isInLi && isInList) {
                        const listType = isInList.tagName.toLowerCase();
                        insertHTML(
                          `<div contentEditable="false" class="page-break-element" style="height: ${jump}px; width: 100%; border-bottom: 2px dashed #cbd5e1; margin: 10px 0; display: flex; align-items: flex-end; justify-content: center; overflow: hidden; pointer-events: none;"><span style="color: #cbd5e1; font-size: 10px; font-weight: bold; margin-bottom: 4px; background: white; padding: 0 10px;">JUMP TO NEXT PAGE</span></div><${listType}><li><br/></li></${listType}>`,
                        );
                      } else {
                        insertHTML(
                          `<div contentEditable="false" class="page-break-element" style="height: ${jump}px; width: 100%; border-bottom: 2px dashed #cbd5e1; margin: 10px 0; display: flex; align-items: flex-end; justify-content: center; overflow: hidden; pointer-events: none;"><span style="color: #cbd5e1; font-size: 10px; font-weight: bold; margin-bottom: 4px; background: white; padding: 0 10px;">JUMP TO NEXT PAGE</span></div><p><br/></p>`,
                        );
                      }
                      setTimeout(checkPagination, 50);
                    }

                    // For all Enter presses (jump or not), if we were highlighted, ensure the new line is clean
                    if (hasHighlight) {
                      setTimeout(
                        () => execCmd("hiliteColor", "transparent"),
                        0,
                      );
                    }
                  }
                }
              }}
              onKeyUp={() => {
                checkFormats();
                checkPagination();
              }}
              onMouseUp={() => {
                checkFormats();
                checkPagination();
              }}
            >
              <p>
                <br />
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR - CONDITIONAL: BOOK TOOLS OR ILLUSTRATIONS (hidden on mobile, shown via toggle) */}
        {showIllustrationsSidebar ? (
          <div
            className={`${showRightSidebarMobile || true ? "flex" : "hidden"} md:flex w-full md:w-[320px] border-l flex-col overflow-y-auto shrink-0 z-20 absolute md:relative top-0 bottom-0 right-0 shadow-[-4px_0_24px_rgba(0,0,0,0.02)] transition-all duration-500 ${
              theme === 'dark' ? 'bg-slate-900 border-slate-800' : `${activeThemeObj.panelBg} ${activeThemeObj.panelBorder}`
            }`}
          >
            <div
              className={`p-4 border-b flex justify-between items-center transition-colors duration-500 ${activeThemeObj.panelBg} brightness-95 ${activeThemeObj.panelBorder}`}
            >
              <h3 className={`font-bold flex items-center gap-2 ${ theme === 'dark' ? 'text-slate-100' : 'text-slate-800' }`}>
                <TypeOutline className="w-5 h-5 text-indigo-600" />
                Add Illustrations
              </h3>
              <button
                onClick={() => setShowIllustrationsSidebar(false)}
                className="w-8 h-8 rounded-full bg-white hover:bg-slate-200 text-slate-500 hover:text-slate-700 flex items-center justify-center font-bold transition-colors shadow-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className={`p-4 flex-1 overflow-y-auto ${ theme === 'dark' ? 'bg-slate-900' : 'bg-white' }`}>
              {/* Custom Category Dropdown */}
              <div className="relative mb-2">
                <button
                  onClick={() => {
                    setShowIllusCategoryMenu(!showIllusCategoryMenu);
                    setShowIllusSubcategoryMenu(false);
                  }}
                  className="w-full flex items-center justify-between p-3.5 bg-slate-700 text-white rounded-t-xl hover:bg-slate-800 transition-colors font-bold text-sm shadow-sm"
                >
                  {illusCategory}
                  <ChevronDown className="w-4 h-4" />
                </button>
                {showIllusCategoryMenu && (
                  <div className="absolute top-12 left-0 w-full bg-white border border-slate-200 shadow-xl rounded-xl z-20 overflow-hidden">
                    <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between text-slate-900 font-bold bg-slate-50/50">
                      {illusCategory}
                      <CheckCircle className="w-4 h-4 text-slate-400" />
                    </div>
                    {Object.keys(ILLUSTRATION_CATEGORIES).map((cat) => (
                      <div
                        key={cat}
                        onClick={() => {
                          setIllusCategory(cat);
                          setIllusSubcategory(ILLUSTRATION_CATEGORIES[cat][0]);
                          setShowIllusCategoryMenu(false);
                        }}
                        className={`px-4 py-3 text-sm cursor-pointer hover:bg-slate-50 flex items-center justify-between ${illusCategory === cat ? "text-indigo-600 bg-indigo-50/30" : "text-slate-600 hover:text-slate-900"}`}
                      >
                        {cat}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Custom Subcategory Dropdown */}
              <div className="relative mb-6">
                <button
                  onClick={() => {
                    setShowIllusSubcategoryMenu(!showIllusSubcategoryMenu);
                    setShowIllusCategoryMenu(false);
                  }}
                  className="w-full flex items-center justify-between p-3.5 bg-slate-600 text-white rounded-b-xl hover:bg-slate-700 transition-colors font-bold text-sm shadow-sm border-t border-slate-500"
                >
                  {illusSubcategory}
                  <ChevronDown className="w-4 h-4" />
                </button>
                {showIllusSubcategoryMenu && (
                  <div className="absolute top-12 left-0 w-full bg-white border border-slate-200 shadow-xl rounded-xl z-10 overflow-hidden">
                    {ILLUSTRATION_CATEGORIES[illusCategory].map((sub) => (
                      <div
                        key={sub}
                        onClick={() => {
                          setIllusSubcategory(sub);
                          setShowIllusSubcategoryMenu(false);
                        }}
                        className={`px-4 py-3 text-sm cursor-pointer hover:bg-slate-50 flex items-center justify-between transition-colors ${illusSubcategory === sub ? "bg-orange-500 text-white font-bold" : "text-slate-700"}`}
                      >
                        {sub}
                        {illusSubcategory === sub && (
                          <CheckCircle className="w-4 h-4 text-white" />
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* SEARCH ILLUSTRATIONS */}
              <div className="mb-4">
                <div className="relative group">
                  <input
                    type="text"
                    value={illusSearchQuery}
                    onChange={(e) => setIllusSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && illusSearchQuery.trim()) {
                        setIllusSubcategory(illusSearchQuery.trim());
                      }
                    }}
                    placeholder="Search for related images..."
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-100 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-400 font-medium text-slate-700 transition-all group-hover:bg-white group-hover:shadow-md"
                  />
                  <PenTool className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-400 group-hover:text-indigo-500" />
                </div>
                {illusSearchQuery && (
                  <p className="text-[10px] font-bold text-indigo-500 mt-2 px-1">
                    🔍 Press Enter to find images for "{illusSearchQuery}"
                  </p>
                )}
              </div>

              {/* === ASSET LIBRARY SPECIAL mode === */}
              {illusCategory === "Asset Library" &&
              illusSubcategory === "Library" ? (
                <div className="grid grid-cols-2 gap-3">
                  {predefinedAssets.map((img, i) => (
                    <div
                      key={i}
                      onClick={() => {
                        insertHTML(
                          `<br/><img src="${img}" style="display: block; margin: 20px auto; max-width: 80%; border-radius: 12px; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1); cursor: pointer; position: relative;" alt="Asset" /><p><br/></p>`,
                        );
                        setShowIllustrationsSidebar(false);
                      }}
                      className="aspect-square bg-slate-100 rounded-xl overflow-hidden cursor-pointer ring-1 ring-slate-200 hover:ring-4 hover:ring-indigo-500 transition-all group relative shadow-sm"
                    >
                      <img
                        src={img}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        alt={`Asset ${i}`}
                      />
                    </div>
                  ))}
                </div>
              ) : /* Original modes */
              illusSubcategory === "My Own Images" ? (
                <div className="space-y-4">
                  {/* Upload from Device */}
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full border-2 border-dashed border-indigo-300 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 hover:bg-indigo-50 hover:border-indigo-500 transition-all cursor-pointer group"
                  >
                    <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center group-hover:bg-indigo-200 transition-colors">
                      <ImagePlus className="w-6 h-6 text-indigo-600" />
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-slate-700 text-sm">
                        Upload from Device
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        Click to browse your files
                      </p>
                    </div>
                  </div>

                  {/* Paste URL */}
                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
                    <p className="text-xs font-bold text-slate-500 mb-2 flex items-center gap-1">
                      🔗 Paste Image URL
                    </p>
                    <input
                      type="text"
                      value={illusURLInput}
                      onChange={(e) => setIllusURLInput(e.target.value)}
                      placeholder="https://example.com/image.jpg"
                      className="w-full border border-slate-200 rounded-xl p-2.5 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 font-medium text-slate-700 bg-white mb-2"
                    />
                    {illusURLInput && (
                      <img
                        src={illusURLInput}
                        alt="Preview"
                        className="w-full h-28 object-cover rounded-xl mb-2 border border-slate-200"
                        onError={(e) => {
                          e.target.style.display = "none";
                        }}
                      />
                    )}
                    <button
                      onClick={() => {
                        if (!illusURLInput.trim()) return;
                        insertHTML(
                          `<br/><img src="${illusURLInput.trim()}" style="display: block; margin: 20px auto; max-width: 80%; border-radius: 12px; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1); cursor: pointer;" alt="Image" /><p><br/></p>`,
                        );
                        setIllusURLInput("");
                        setShowIllustrationsSidebar(false);
                      }}
                      disabled={!illusURLInput.trim()}
                      className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Insert Image
                    </button>
                  </div>
                </div>
              ) : (
                /* === REGULAR PHOTO GRID === */
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <div
                        key={i}
                        onClick={() => {
                          insertHTML(
                            `<br/><img src="https://picsum.photos/seed/${illusSubcategory.replace(/\s+/g, "")}${i}/400/300" style="display: block; margin: 20px auto; max-width: 80%; border-radius: 12px; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1); cursor: pointer;" alt="Illustration" /><p><br/></p>`,
                          );
                          setShowIllustrationsSidebar(false);
                        }}
                        className="aspect-square bg-slate-200 rounded-xl overflow-hidden cursor-pointer ring-1 ring-slate-200 hover:ring-4 hover:ring-indigo-400 transition-all group relative shadow-sm"
                      >
                        <img
                          src={`https://picsum.photos/seed/${illusSubcategory.replace(/\s+/g, "")}${i}/200/200`}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          alt={illusSubcategory}
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/80 to-transparent pt-6 pb-2 px-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <p className="text-white text-[10px] font-bold text-center uppercase tracking-wider">
                            + Insert
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div
            className={`${showRightSidebarMobile ? "flex" : "hidden"} md:flex w-full md:w-[280px] border-l flex-col overflow-y-auto shrink-0 z-20 absolute md:relative top-0 bottom-0 right-0 shadow-[-4px_0_24px_rgba(0,0,0,0.02)] transition-all duration-500 ${
              theme === 'dark' ? 'bg-slate-900 border-slate-800' : `${activeThemeObj.panelBg} ${activeThemeObj.panelBorder}`
            }`}
          >
            <div className="p-4">
              <h3 className={`text-xs font-black uppercase tracking-widest mb-4 ${ theme === 'dark' ? 'text-slate-500' : 'text-slate-400' }`}>
                Book Building
              </h3>
              <div className="space-y-1">
                <SidebarButton
                  icon={FilePlus}
                  label="Add New Page Break"
                  iconBg="bg-sky-50"
                  iconColor="text-sky-600"
                  onClick={() => {
                    if (editorRef.current) {
                      // Get the current cursor position if possible, otherwise use scroll height
                      let currentPos = editorRef.current.scrollHeight;
                      const selection = window.getSelection();
                      if (selection.rangeCount > 0) {
                        const range = selection.getRangeAt(0);
                        const rect = range.getBoundingClientRect();
                        const editorRect =
                          editorRef.current.getBoundingClientRect();
                        if (editorRect.top < window.innerHeight) {
                          currentPos =
                            rect.top -
                            editorRect.top +
                            editorRef.current.scrollTop;
                        }
                      }

                      // We want to jump to the TOP_MARGIN of the next page
                      const currentPageIndex = Math.floor(
                        currentPos / PAGE_UNIT,
                      );
                      const nextPageStart = (currentPageIndex + 1) * PAGE_UNIT;
                      const gapToFill = nextPageStart - currentPos;

                      // Ensure the jump also includes the next page's top margin (32px)
                      const jumpHeight = gapToFill + TOP_MARGIN;

                      insertHTML(
                        `<div contentEditable="false" class="page-break-element" style="height: ${jumpHeight}px; width: 100%; border-bottom: 2px dashed #cbd5e1; margin: 10px 0; display: flex; align-items: flex-end; justify-content: center; cursor: pointer; overflow: hidden;" title="Click to delete this Page Break"><span style="color: #94a3b8; font-size: 10px; font-weight: bold; margin-bottom: 5px; background: white; padding: 0 10px;">JUMP TO PAGE ${currentPageIndex + 2} (Click to Delete)</span></div><p><br/></p>`,
                      );
                      setTimeout(checkPagination, 50);
                    }
                  }}
                />
                {/* <SidebarButton
                  icon={LayoutTemplate}
                  label="Cover Page Creator"
                  iconBg="bg-amber-50"
                  iconColor="text-amber-600"
                  onClick={() =>
                    insertHTML(
                      "<div style='text-align: center; padding: 60px 20px; border: 2px dashed #cbd5e1; border-radius: 12px; margin-bottom: 40px;'><h1 style='font-size: 3em; margin-bottom: 20px;'>[Your Book Title]</h1><h2 style='color: #64748b; font-size: 1.5em; margin-bottom: 40px;'>By [Your Name]</h2><p style='color: #94a3b8;'>[Drop Cover Image Here]</p></div><br/>",
                    )
                  }
                /> */}
                <SidebarButton
                  icon={List}
                  label="Table of Contents"
                  iconBg="bg-slate-50"
                  iconColor="text-slate-600"
                  onClick={() => {
                    if (editorRef.current) {
                      const chapters = Array.from(
                        editorRef.current.querySelectorAll("h1, h2"),
                      ).filter((el) => {
                        const text = el.innerText.trim();
                        // Skip the TOC itself and empty headers
                        return (
                          text &&
                          text !== "Table of Contents" &&
                          !el.closest(".toc-element")
                        );
                      });

                      let tocItems = "";
                      if (chapters.length === 0) {
                        tocItems =
                          "<li style='margin-bottom: 10px; display: flex; justify-content: space-between; border-bottom: 1px dotted #e2e8f0;'><span>Chapter 1: The Discovery</span><span style='color: #6366f1; font-weight: bold;'>1</span></li>";
                      } else {
                        chapters.forEach((chap) => {
                          // Automatically calculate page number based on element position
                          // 1088 is the full page block height
                          const elementTop = chap.offsetTop;
                          const pageNum = Math.floor(elementTop / 1088) + 1;
                          tocItems += `<li style='margin-bottom: 10px; display: flex; justify-content: space-between; border-bottom: 1px dotted #e2e8f0;'><span style='font-weight: 500;'>${chap.innerText.trim()}</span><span style='color: #6366f1; font-weight: bold;'>${pageNum}</span></li>`;
                        });
                      }

                      insertHTML(
                        `<br/><div contenteditable="false" class="toc-element" style='background: #fcfcfd; padding: 40px; border: 1px solid #e2e8f0; border-radius: 4px; margin: 30px 0; cursor: pointer; shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);' title='Click to delete Table of Contents'><h2 style="text-align: center; border-bottom: 2px solid #6366f1; padding-bottom: 10px; margin-bottom: 25px;">Table of Contents</h2><ul style='list-style-type: none; padding-left: 0; margin-top: 20px;'>${tocItems}</ul></div><p><br/></p>`,
                      );
                    }
                  }}
                />
                <SidebarButton
                  icon={FileText}
                  label="Page Numbers"
                  iconBg="bg-indigo-50"
                  iconColor="text-indigo-600"
                  onClick={() =>
                    insertHTML(
                      "<br/><div style='text-align: center; margin: 40px 0; border-top: 1px dashed #cbd5e1; padding-top: 10px;'><p style='color: #94a3b8; font-size: 12px; font-weight: bold;'>— PAGE 1 —</p></div><br/>",
                    )
                  }
                />
                <SidebarButton
                  icon={UserCircle}
                  label="Author Bio Section"
                  iconBg="bg-violet-50"
                  iconColor="text-violet-600"
                  onClick={() =>
                    insertHTML(
                      "<br/><div style='background-color: #f4f0ff; padding: 30px; border-left: 6px solid #8b5cf6; border-radius: 0 12px 12px 0; margin: 40px 0;'><h3 style='color: #7c3aed; margin-bottom: 10px;'><strong>About the Author</strong></h3><p style='color: #4c1d95; line-height: 1.6;'>[Your Name] is a brilliant young author who loves writing stories about [favorite subjects]. When they aren't writing, they enjoy [favorite hobbies].</p></div><br/>",
                    )
                  }
                />
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 mt-2">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">
                Preview & Finish
              </h3>
              <button
                onClick={() => setShowPreviewModal(true)}
                className="w-full flex justify-center items-center gap-3 py-3.5 bg-slate-900 text-white font-bold rounded-2xl hover:bg-indigo-600 transition-all mb-4 shadow-lg hover:shadow-indigo-200 group"
              >
                <Eye className="w-5 h-5 group-hover:scale-110 transition-transform" />{" "}
                Preview Book
              </button>

              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">
                Export Options
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div
                  onClick={() => handleDownload("PDF")}
                  className="p-4 border-2 border-slate-100 rounded-2xl flex flex-col justify-center items-center gap-2 hover:border-indigo-400 hover:bg-indigo-50 text-slate-500 hover:text-indigo-600 transition-all cursor-pointer font-black text-[11px]"
                >
                  <div className="p-2 bg-red-50 text-red-500 rounded-lg group-hover:bg-red-100">
                    <FileText className="w-5 h-5" />
                  </div>
                  PDF
                </div>
                <div
                  onClick={() => handleDownload("PRINT")}
                  className="p-4 border-2 border-slate-100 rounded-2xl flex flex-col justify-center items-center gap-2 hover:border-indigo-400 hover:bg-indigo-50 text-slate-500 hover:text-indigo-600 transition-all cursor-pointer font-black text-[11px]"
                >
                  <div className="p-2 bg-purple-50 text-purple-500 rounded-lg group-hover:bg-purple-100">
                    <Download className="w-5 h-5" />
                  </div>
                  PRINT
                </div>
                <div
                  onClick={() => handleDownload("DOCX")}
                  className="p-4 border-2 border-slate-100 rounded-2xl flex flex-col justify-center items-center gap-2 hover:border-indigo-400 hover:bg-indigo-50 text-slate-500 hover:text-indigo-600 transition-all cursor-pointer font-black text-[11px]"
                >
                  <div className="p-2 bg-blue-50 text-blue-500 rounded-lg group-hover:bg-blue-100">
                    <FileText className="w-5 h-5" />
                  </div>
                  DOCX
                </div>
                <div
                  onClick={() => handleDownload("TXT")}
                  className="p-4 border-2 border-slate-100 rounded-2xl flex flex-col justify-center items-center gap-2 hover:border-indigo-400 hover:bg-indigo-50 text-slate-500 hover:text-indigo-600 transition-all cursor-pointer font-black text-[11px]"
                >
                  <div className="p-2 bg-emerald-50 text-emerald-500 rounded-lg group-hover:bg-emerald-100">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  EPUB
                </div>
                <div
                  onClick={() => setShowPublishPopup(true)}
                  className="col-span-2 p-4 bg-indigo-50 border-2 border-indigo-100 rounded-2xl flex flex-col justify-center items-center gap-2 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 text-indigo-600 transition-all cursor-pointer font-black text-[11px]"
                >
                  <div className="p-2 bg-white text-indigo-600 rounded-lg">
                    <History className="w-5 h-5" />
                  </div>
                  PUBLISH
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Related Writers Popup (triggered from View -> Print Layout) */}
      {showRelatedWriters && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-indigo-50/50">
              <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3">
                <Users className="w-7 h-7 text-indigo-600" /> Related Writers
              </h2>
              <button
                onClick={() => setShowRelatedWriters(false)}
                className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600 flex items-center justify-center font-bold transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-6 bg-slate-50/50">
              <p className="text-slate-500 font-medium mb-6">
                Connect with other young authors writing similar stories in the
                "Fantasy" genre!
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    name: "Aisha R.",
                    genre: "Fantasy & Mystery",
                    matching: "98%",
                    status: "Writing chapter 4",
                    avatar:
                      "https://i.pinimg.com/736x/08/9c/ce/089cce5e2c9767be9c27d8e6511d8936.jpg",
                  },
                  {
                    name: "Rahul T.",
                    genre: "Sci-Fi & Fantasy",
                    matching: "85%",
                    status: "Editing cover",
                    avatar:
                      "https://i.pinimg.com/736x/f2/19/94/f2199421fba96a19a66384348b4a39d1.jpg",
                  },
                  {
                    name: "Priya M.",
                    genre: "Mystery",
                    matching: "74%",
                    status: "Just started",
                    avatar:
                      "https://i.pinimg.com/736x/9b/86/ad/9b86adeaec5de7440d146c3fcf694f6e.jpg",
                  },
                  {
                    name: "Sam S.",
                    genre: "Adventure",
                    matching: "62%",
                    status: "Publishing soon!",
                    avatar:
                      "https://i.pinimg.com/736x/23/c5/35/23c5356c78b67b5cd2db8a7b43698a10.jpg",
                  },
                ].map((writer, i) => (
                  <div
                    key={i}
                    className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-center gap-4 hover:border-indigo-300 hover:shadow-md transition-all cursor-pointer"
                  >
                    <img
                      src={writer.avatar}
                      alt={writer.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-indigo-100"
                    />
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-800">
                        {writer.name}
                      </h4>
                      <p className="text-xs text-indigo-600 font-bold">
                        {writer.matching} Match
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        {writer.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-4 bg-white border-t border-slate-100 text-center">
              <button
                onClick={() => setShowRelatedWriters(false)}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-colors shadow-sm"
              >
                Continue Writing
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Special Characters Popup */}
      {showSpecialChars && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-indigo-50/50">
              <h2 className="text-xl font-black text-slate-800">
                Special Characters
              </h2>
              <button
                onClick={() => setShowSpecialChars(false)}
                className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600 flex items-center justify-center font-bold transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-6 grid grid-cols-6 gap-2 bg-slate-50/50 max-h-[300px] overflow-y-auto custom-scrollbar">
              {[
                "©",
                "®",
                "™",
                "°",
                "•",
                "·",
                "…",
                "¢",
                "£",
                "€",
                "¥",
                "—",
                "–",
                "“",
                "”",
                "‘",
                "’",
                "«",
                "»",
                "¿",
                "¡",
                "¶",
                "§",
                "†",
                "‡",
                "±",
                "×",
                "÷",
                "∞",
                "≈",
                "≠",
                "✓",
                "✔",
                "✗",
                "✘",
                "★",
                "☆",
                "♥",
                "♡",
                "♦",
                "♢",
                "♣",
                "♧",
                "♠",
                "♤",
              ].map((char) => (
                <button
                  key={char}
                  onClick={() => {
                    insertHTML(char);
                    setShowSpecialChars(false);
                  }}
                  className="w-10 h-10 bg-white border border-slate-200 rounded-lg hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-600 flex items-center justify-center text-lg shadow-sm transition-all"
                >
                  {char}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Drawing Studio Popup */}
      {showDrawing && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-indigo-50/50">
              <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
                <Brush className="w-6 h-6 text-indigo-600" /> Drawing Canvas
              </h2>
              <button
                onClick={() => setShowDrawing(false)}
                className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600 flex items-center justify-center font-bold transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-6 bg-slate-50/50 flex flex-col items-center justify-center min-h-[300px] text-center">
              <div className="w-20 h-20 bg-indigo-100 text-indigo-500 rounded-full flex items-center justify-center mb-4 border-4 border-indigo-50">
                <Brush className="w-10 h-10" />
              </div>
              <h3 className="font-bold text-slate-800 text-lg mb-2">
                Draw Your Story
              </h3>
              <p className="text-slate-500 mb-6 max-w-sm">
                Unleash your creativity! The interactive drawing board feature
                is specially crafted for young illustrators like you, and will
                be fully unlocked soon.
              </p>
              <button
                onClick={() => setShowDrawing(false)}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-colors shadow-sm"
              >
                Back to Writing
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Spelling & Grammar Popup */}
      {showGrammar && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-indigo-50/50">
              <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
                <SpellCheck className="w-6 h-6 text-indigo-600" /> Grammar Check
              </h2>
              <button
                onClick={() => setShowGrammar(false)}
                className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600 flex items-center justify-center font-bold transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-6 bg-slate-50/50 text-center">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-emerald-50">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-slate-800 text-lg mb-2">
                Looking good!
              </h3>
              <p className="text-slate-500 mb-4">
                No major spelling or grammar errors were found in your story so
                far. Keep up the great writing!
              </p>
              <button
                onClick={() => setShowGrammar(false)}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-colors shadow-sm w-full"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Word Count Popup */}
      {showWordCount && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-indigo-50/50">
              <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
                <FileText className="w-6 h-6 text-indigo-600" /> Word Count
              </h2>
              <button
                onClick={() => setShowWordCount(false)}
                className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600 flex items-center justify-center font-bold transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-6 bg-slate-50/50 grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200 text-center">
                <div className="text-3xl font-black text-indigo-600 mb-1">
                  {editorRef.current
                    ? editorRef.current.innerText
                        .trim()
                        .split(/\s+/)
                        .filter((w) => w.length > 0).length
                    : 0}
                </div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  Words
                </div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200 text-center">
                <div className="text-3xl font-black text-indigo-600 mb-1">
                  {editorRef.current ? editorRef.current.innerText.length : 0}
                </div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  Characters
                </div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200 text-center col-span-2">
                <div className="text-3xl font-black text-indigo-600 mb-1">
                  {pageCount}
                </div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  Pages
                </div>
              </div>
            </div>
            <div className="p-4 bg-white border-t border-slate-100 text-center">
              <button
                onClick={() => setShowWordCount(false)}
                className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors shadow-sm w-full"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dictionary Popup */}
      {showDictionary && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-indigo-50/50">
              <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-indigo-600" /> Dictionary
              </h2>
              <button
                onClick={() => setShowDictionary(false)}
                className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600 flex items-center justify-center font-bold transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-6 bg-slate-50/50">
              <div className="relative mb-4">
                <input
                  type="text"
                  placeholder="Search for a word..."
                  className="w-full border-2 border-slate-200 p-3 rounded-xl focus:border-indigo-500 outline-none font-medium text-slate-700 pl-10"
                />
                <BookOpen className="w-5 h-5 text-slate-400 absolute left-3 top-3.5" />
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200">
                <p className="text-slate-500 italic text-sm text-center">
                  Select a word in your story or type it above to see its
                  definition, synonyms, and how to use it!
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Accessibility Popup */}
      {showAccessibility && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-indigo-50/50">
              <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
                <Users className="w-6 h-6 text-indigo-600" /> Accessibility
              </h2>
              <button
                onClick={() => setShowAccessibility(false)}
                className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600 flex items-center justify-center font-bold transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-6 bg-slate-50/50 space-y-3">
              {[
                {
                  label: "High Contrast Mode",
                  desc: "Make text easier to read",
                },
                { label: "Large Menu Icons", desc: "Increase size of buttons" },
                {
                  label: "Screen Reader Support",
                  desc: "Enable spoken feedback",
                },
                {
                  label: "Focus Highlighting",
                  desc: "Outline active elements",
                },
              ].map((setting, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200 cursor-pointer hover:border-indigo-300 transition-colors"
                >
                  <div>
                    <h4 className="font-bold text-slate-800">
                      {setting.label}
                    </h4>
                    <p className="text-xs text-slate-500">{setting.desc}</p>
                  </div>
                  <div className="w-10 h-6 bg-slate-200 rounded-full relative">
                    <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1 shadow-sm"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Download Popup */}
      {showDownloadPopup && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-indigo-50/50">
              <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
                <Download className="w-6 h-6 text-indigo-600" /> Downloading...
              </h2>
              <button
                onClick={() => setShowDownloadPopup(false)}
                className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600 flex items-center justify-center font-bold transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-6 bg-slate-50/50 flex flex-col items-center justify-center min-h-[250px] text-center">
              <div className="w-16 h-16 bg-indigo-100 text-indigo-500 rounded-full flex items-center justify-center mb-4 border-4 border-indigo-50 animate-bounce">
                <FileText className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-slate-800 text-lg mb-2">
                Exporting your masterpiece to {downloadType}!
              </h3>
              <p className="text-slate-500 mb-6 max-w-sm">
                Compiling all the pages and illustrations of "
                {activeFormats.title || "The Discovery"}". Formatting your story
                to look just like a real book...
              </p>
              <button
                onClick={() => setShowDownloadPopup(false)}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-colors shadow-sm w-full"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Publish Popup */}
      {showPublishPopup && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-indigo-50/50">
              <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-indigo-600" /> Publish Online
              </h2>
              <button
                onClick={() => setShowPublishPopup(false)}
                className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600 flex items-center justify-center font-bold transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-6 bg-slate-50/50 text-center">
              <div className="w-16 h-16 bg-amber-100 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-amber-50">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-slate-800 text-xl mb-3">
                Congratulations!
              </h3>
              <p className="text-slate-600 mb-6">
                Your story will be submitted to the Nation's Young Authors
                public library for the world to see! Choose when you want it to
                go live:
              </p>
              <div className="grid grid-cols-2 gap-3 mb-6">
                <button className="py-3 px-4 border-2 border-slate-200 rounded-xl font-bold text-slate-600 hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
                  Publish Now
                </button>
                <button className="py-3 px-4 border-2 border-slate-200 rounded-xl font-bold text-slate-600 hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
                  Schedule Later
                </button>
              </div>
              <button
                onClick={() => setShowPublishPopup(false)}
                className="w-full py-3 bg-slate-200 text-slate-700 hover:bg-slate-300 font-bold rounded-xl transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dictation Popup */}
      {showDictation && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-indigo-50/50">
              <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
                <Mic className="w-6 h-6 text-indigo-600" /> Voice Dictation
              </h2>
              <button
                onClick={() => {
                  setShowDictation(false);
                  setIsDictating(false);
                }}
                className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600 flex items-center justify-center font-bold transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-6 bg-slate-50/50 text-center">
              <button
                onClick={() => setIsDictating(!isDictating)}
                className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 border-4 shadow-md transition-all ${
                  isDictating
                    ? "bg-red-100 border-red-200 text-red-500 animate-pulse"
                    : "bg-indigo-100 border-indigo-200 text-indigo-500 hover:bg-indigo-200"
                }`}
              >
                <Mic className="w-12 h-12" />
              </button>
              <h3 className="font-bold text-slate-800 text-xl mb-3">
                {isDictating ? "Listening..." : "Ready to listen"}
              </h3>

              {!isDictating && (
                <div className="flex justify-center gap-2 mb-4">
                  <select
                    value={dictationLang}
                    onChange={(e) => setDictationLang(e.target.value)}
                    className="p-2 border border-slate-200 rounded-lg text-sm text-slate-700 font-bold outline-none focus:border-indigo-400 bg-white"
                  >
                    <option value="en-IN">English (India)</option>
                    <option value="hi-IN">Hindi (हिंदी)</option>
                    <option value="te-IN">Telugu (తెలుగు)</option>
                  </select>
                </div>
              )}

              <p className="text-slate-600 mb-6 font-medium">
                {isDictating
                  ? "Speak into your microphone and we will type your story for you."
                  : "Choose your language and click the microphone to speak your story aloud."}
              </p>
              <button
                onClick={() => {
                  setShowDictation(false);
                  setIsDictating(false);
                }}
                className="px-6 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-xl transition-colors shadow-sm w-full"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Translator Popup */}
      {showTranslator && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-indigo-50/50">
              <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
                <Languages className="w-6 h-6 text-indigo-600" /> Story
                Translator
              </h2>
              <button
                onClick={() => setShowTranslator(false)}
                className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600 flex items-center justify-center font-bold transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-6 bg-slate-50/50 text-center">
              <div className="w-16 h-16 bg-blue-100 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-blue-50">
                <Languages className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-slate-800 text-lg mb-3">
                Translate your story!
              </h3>
              <p className="text-slate-500 mb-6 font-medium text-sm">
                Choose a language below to translate your masterpiece so writers
                and readers from all over India can enjoy it. Our system will
                auto-detect your current language.
              </p>

              <div className="flex flex-col items-center gap-4 mb-6 w-full px-4">
                <select
                  value={translateLang}
                  onChange={(e) => setTranslateLang(e.target.value)}
                  className="w-full p-3 border-2 border-slate-200 rounded-xl text-sm text-slate-700 font-bold outline-none focus:border-indigo-400 bg-white"
                >
                  <option value="en">English</option>
                  <option value="hi">Hindi (हिंदी)</option>
                  <option value="te">Telugu (తెలుగు)</option>
                </select>

                <button
                  onClick={() => handleTranslate(translateLang)}
                  disabled={isTranslating}
                  className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-colors shadow-sm disabled:opacity-50"
                >
                  {isTranslating ? "Translating..." : "Translate Now"}
                </button>
              </div>

              <button
                onClick={() => setShowTranslator(false)}
                className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-xl transition-colors text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Shapes Popup */}
      {showShapesPopup && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-indigo-50/50">
              <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
                <Brush className="w-6 h-6 text-indigo-600" /> Draw Shapes
              </h2>
              <button
                onClick={() => setShowShapesPopup(false)}
                className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600 flex items-center justify-center font-bold transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-6 bg-slate-50/50 text-center">
              <div className="grid grid-cols-4 gap-3 mb-6">
                {["◯", "△", "◻", "⭐", "☁", "⚡", "🌙", "♥"].map((shape, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      insertHTML(
                        `<span style="font-size: 2em; color: #6366f1;">${shape}</span>`,
                      );
                      setShowShapesPopup(false);
                    }}
                    className="h-14 bg-white border border-slate-200 rounded-xl hover:border-indigo-400 hover:bg-indigo-50 flex items-center justify-center text-2xl shadow-sm transition-all"
                  >
                    {shape}
                  </button>
                ))}
              </div>
              <p className="text-slate-500 mb-4 text-sm font-medium">
                Add magical floating shapes to your story pages to enhance your
                world building!
              </p>
              <button
                onClick={() => setShowShapesPopup(false)}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-colors shadow-sm w-full"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Stickers Popup */}
      {showStickersPopup && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-indigo-50/50">
              <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
                <Smile className="w-6 h-6 text-indigo-600" /> Story Stickers
              </h2>
              <button
                onClick={() => setShowStickersPopup(false)}
                className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600 flex items-center justify-center font-bold transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-6 bg-slate-50/50 text-center">
              <div className="grid grid-cols-4 gap-3 mb-6">
                {["🚀", "🐉", "🏰", "🔮", "🦄", "👽", "🏴‍☠️", "🐾"].map(
                  (sticker, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        insertHTML(
                          `<span style="font-size: 3em;">${sticker}</span>`,
                        );
                        setShowStickersPopup(false);
                      }}
                      className="h-16 bg-white border border-slate-200 rounded-xl hover:border-indigo-400 hover:bg-indigo-50 flex items-center justify-center text-3xl shadow-sm transition-all"
                    >
                      {sticker}
                    </button>
                  ),
                )}
              </div>
              <p className="text-slate-500 mb-4 text-sm font-medium">
                Drop fun emoji stickers into your manuscript to show character
                reactions or scene settings!
              </p>
              <button
                onClick={() => setShowStickersPopup(false)}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-colors shadow-sm w-full"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Icons Popup */}
      {showIconsPopup && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-indigo-50/50">
              <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
                <Sticker className="w-6 h-6 text-indigo-600" /> Book Icons
              </h2>
              <button
                onClick={() => setShowIconsPopup(false)}
                className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600 flex items-center justify-center font-bold transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-6 bg-slate-50/50 text-center">
              <div className="grid grid-cols-3 gap-3 mb-6">
                {["📜", "🖋️", "📖", "📗", "📚", "🔖"].map((icon, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      insertHTML(
                        `<span style="font-size: 2.5em;">${icon}</span>`,
                      );
                      setShowIconsPopup(false);
                    }}
                    className="h-16 bg-white border border-slate-200 rounded-xl hover:border-indigo-400 hover:bg-indigo-50 flex items-center justify-center text-3xl shadow-sm transition-all"
                  >
                    {icon}
                  </button>
                ))}
              </div>
              <p className="text-slate-500 mb-4 text-sm font-medium">
                Use publishing icons to mark chapter breaks, footnotes, or
                author notes!
              </p>
              <button
                onClick={() => setShowIconsPopup(false)}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-colors shadow-sm w-full"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
              .custom-scrollbar::-webkit-scrollbar { width: 6px; }
              .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
              .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
              
              .cover-image-placeholder:hover {
                background: #f8faff !important;
                border: 4px solid #4f46e5 !important;
                transform: rotate(0deg) scale(1.02) !important;
                box-shadow: 0 30px 60px -15px rgba(99, 102, 241, 0.2) !important;
              }
            `}</style>
      {/* Preview Modal */}
      {showPreviewModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xl z-[9999] flex items-center justify-center p-0 md:p-4 lg:p-10 transition-all duration-500 animate-in fade-in">
          <div className="bg-white w-full h-full md:rounded-[40px] md:max-w-6xl md:max-h-[92vh] shadow-2xl overflow-hidden flex flex-col border border-white/20 relative">
            {/* Modal Header */}
            <div className="p-5 md:p-8 border-b border-slate-100 flex justify-between items-center bg-indigo-50/30 backdrop-blur-md">
              <div className="flex items-center gap-3 md:gap-4 text-left">
                <div className="p-2.5 md:p-3 bg-indigo-600 text-white rounded-xl md:rounded-2xl shadow-lg shadow-indigo-100 hidden xs:flex">
                  <BookOpen className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <div>
                  <h2 className="text-lg md:text-2xl font-black text-slate-800 leading-none truncate max-w-[150px] sm:max-w-none">
                    Previewing: {predefinedData?.basics?.title || "My Story"}
                  </h2>
                  <p className="text-slate-500 font-bold text-[10px] md:text-xs uppercase tracking-widest mt-1 md:mt-2">
                    {pageCount} {pageCount === 1 ? "Page" : "Pages"} • Reader
                    Mode
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 md:gap-3">
                <button
                  onClick={() => handleDownload("PDF")}
                  className="hidden sm:flex px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-md items-center gap-2 text-sm"
                >
                  <Download className="w-4 h-4" /> Download PDF
                </button>
                <button
                  onClick={() => setShowPreviewModal(false)}
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold transition-all hover:rotate-90"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Modal content - Scrollable */}
            <div className="flex-1 overflow-y-auto p-4 md:p-12 bg-[#f1f5f9] custom-scrollbar flex flex-col items-center">
              <div
                className="w-full max-w-[850px] bg-white shadow-xl p-8 md:p-20 rounded-sm min-h-screen border border-slate-200"
                style={{
                  fontFamily: activeFont.family,
                  lineHeight: "1.8",
                }}
              >
                {/* Render Editor Content */}
                <div
                  className="prose prose-slate prose-lg max-w-none text-slate-700"
                  dangerouslySetInnerHTML={{
                    __html: editorRef.current?.innerHTML || "",
                  }}
                />
              </div>

              {/* Mobile download button - sticky at bottom of content or footer */}
              <div className="sm:hidden w-full mt-6 mb-4 px-4">
                <button
                  onClick={() => handleDownload("PDF")}
                  className="w-full py-4 bg-indigo-600 text-white font-black rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-indigo-200"
                >
                  <Download className="w-5 h-5" /> Download My Story
                </button>
              </div>
            </div>

            <div className="hidden sm:flex p-6 bg-white border-t border-slate-100 justify-center items-center gap-2 text-slate-400 font-bold text-sm italic">
              <Eye className="w-4 h-4" /> You're seeing exactly how your story
              will look to readers!
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default YoungWritersPad;