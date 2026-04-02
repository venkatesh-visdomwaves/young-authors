import React, { useEffect, useRef, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import * as fabric from "fabric";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { jsPDF } from "jspdf";
import {
  Pencil,
  Brush,
  Highlighter,
  Eraser,
  Move,
  MousePointer2,
  Image as ImageIcon,
  Trash2,
  Layers,
  Share2,
  Undo,
  Redo,
  ZoomIn,
  ZoomOut,
  Maximize,
  Save,
  Download,
  Upload,
  PaintBucket,
  Settings,
  X,
  ChevronLeft,
  ChevronRight,
  Printer,
  Wand2,
  Palette,
  Sparkles,
  Type as FontIcon,
  Circle,
  Square,
  Triangle,
  FolderOpen
} from "lucide-react";

const Edit = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m11 4 7 7" /><path d="m15 4 5 5" /><path d="m3 21 3-3 5.5-5.5a2.12 2.12 0 1 1 3 3L9 21l-6 0z" />
  </svg>
);

const Spray = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 14h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2z" />
    <path d="M12 14v4" />
    <path d="M10 18h4" />
    <path d="M9 10a3 3 0 1 1 6 0" />
  </svg>
);

const TOOL_DEFINITIONS = [
  { id: "select", name: "Select Tool", desc: "Select and transform objects", icon: MousePointer2, shortcut: "V", example: "Click a shape to resize it" },
  { id: "move", name: "Pan Canvas", desc: "Explore the infinite area", icon: Move, shortcut: "H", example: "Drag to view other parts" },
  { id: "pencil", name: "Pencil", desc: "Draw freehand thin lines", icon: Pencil, shortcut: "P", example: "Perfect for sketching" },
  { id: "brush", name: "Brush", desc: "Paint thick artistic strokes", icon: Brush, shortcut: "B", example: "Great for filling colors" },
  { id: "calligraphy", name: "Calligraphy", desc: "Elegant angled strokes", icon: Edit, shortcut: "C", example: "Use for fancy writing" },
  { id: "marker", name: "Marker", desc: "Wide semi-translucent strokes", icon: Highlighter, shortcut: "M", example: "Highlight your drawings" },
  { id: "airbrush", name: "Airbrush", desc: "Soft spray paint effect", icon: Spray, shortcut: "A", example: "Add soft shading" },
  { id: "highlighter", name: "Highlighter", desc: "Bright transparent strokes", icon: Highlighter, shortcut: "L", example: "Mark important parts" },
  { id: "eraser", name: "Eraser", desc: "Remove parts of your drawing", icon: Eraser, shortcut: "E", example: "Fix small mistakes" },
  { id: "glow", name: "Glow Brush", desc: "Magical glowing strokes", icon: Wand2, shortcut: "G", example: "Make things sparkle" },
  { id: "rainbow", name: "Rainbow Brush", desc: "Draw with rainbow colors", icon: Palette, shortcut: "R", example: "Create colorful arches" },
  { id: "confetti", name: "Confetti Brush", desc: "Sprinkle colorful dots", icon: Sparkles, shortcut: "F", example: "Celebrate with art!" },
];

const Star = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const PREDEFINED_ASSETS = [
  { url: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=200&auto=format&fit=crop", name: "Playful Paint" },
  { url: "https://images.unsplash.com/photo-1502086223501-7ea24ec83abc?q=80&w=200&auto=format&fit=crop", name: "Green Tree" },
  { url: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?q=80&w=200&auto=format&fit=crop", name: "Colorful Sunset" },
  { url: "https://images.unsplash.com/photo-1516627145497-ae69688223b1?q=80&w=200&auto=format&fit=crop", name: "Cute Toy" },
  { url: "https://images.unsplash.com/photo-1544070282-391517c504e7?q=80&w=200&auto=format&fit=crop", name: "Bright Flowers" },
  { url: "https://images.unsplash.com/photo-1550439062-609e1531270e?q=80&w=200&auto=format&fit=crop", name: "Space Magic" }
];


const EMOJI_SHAPES = [
  { group: "Nature", icons: ["☀️", "🌙", "☁️", "🌧️", "⛰️", "🌳", "🌸", "🍁"] },
  { group: "Animals", icons: ["🐱", "🐶", "🐦", "🐟", "🦋", "🐘", "🦕", "🐢"] },
  { group: "Fruits", icons: ["🍎", "🍌", "🍊", "🍇", "🥭", "🍉", "🍓", "🍍"] },
  { group: "Vegetables", icons: ["🥕", "🍅", "🥔", "🧅", "🌶️", "🥦", "🌽", "🥑"] },
  { group: "School", icons: ["📚", "✏️", "🌍", "🚌", "🎨", "🎒", "📏", "✂️"] }
];

export default function IllustrationBoard() {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const fabricCanvasRef = useRef(null);
  const [, setRender] = useState(0);
  
  // App State
  const [activeTool, setActiveTool] = useState("pencil");
  const [brushColor, setBrushColor] = useState("#3B82F6");
  const [brushSize, setBrushSize] = useState(8);
  const [bgColor, setBgColor] = useState("#ffffff");
  const [zoomLevel, setZoomLevel] = useState(1);
  const [selectedObj, setSelectedObj] = useState(null);
  const [layers, setLayers] = useState([]);
  const [isLargeIcons, setIsLargeIcons] = useState(false);
  
  // UI Panels
  const [leftOpen, setLeftOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);
  const [exportOpen, setExportOpen] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [mirrorMode, setMirrorMode] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHoveringCanvas, setIsHoveringCanvas] = useState(false);
  const [mobileSheet, setMobileSheet] = useState(null);
  const [mobileSettingsOpen, setMobileSettingsOpen] = useState(false);
  const canvasContainerRef = useRef(null);
  
  // History
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const isHistoryAction = useRef(false);
  const activeToolRef = useRef(activeTool);
  
  const loadJsonRef = useRef(null);
  const uploadImageRef = useRef(null);

  const syncLayers = useCallback(() => {
    const canvas = fabricCanvasRef.current;
    if(!canvas) return;
    const objs = canvas.getObjects().slice().reverse();
    setLayers(objs.map((o, i) => ({ 
      type: o.type, 
      id: o.id || `obj_${i}`, 
      ref: o 
    })));
  }, []);

  const saveHistory = useCallback(() => {
    if (!fabricCanvasRef.current || isHistoryAction.current) return;
    const json = fabricCanvasRef.current.toJSON(['id', 'selectable', 'evented']);
    const jsonStr = JSON.stringify(json);
    
    setHistory(prev => {
      if (prev.length > 0 && prev[historyIndex] === jsonStr) return prev;
      const newHist = prev.slice(0, historyIndex + 1);
      newHist.push(jsonStr);
      if(newHist.length > 50) newHist.shift();
      setHistoryIndex(newHist.length - 1);
      return newHist;
    });
  }, [historyIndex]);

  const handleUndo = useCallback(() => {
    if (historyIndex > 0 && fabricCanvasRef.current) {
      isHistoryAction.current = true;
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      fabricCanvasRef.current.loadFromJSON(JSON.parse(history[newIndex]), () => {
        fabricCanvasRef.current.renderAll();
        isHistoryAction.current = false;
        syncLayers();
      });
    }
  }, [history, historyIndex, syncLayers]);

  const handleRedo = useCallback(() => {
    if (historyIndex < history.length - 1 && fabricCanvasRef.current) {
      isHistoryAction.current = true;
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      fabricCanvasRef.current.loadFromJSON(JSON.parse(history[newIndex]), () => {
        fabricCanvasRef.current.renderAll();
        isHistoryAction.current = false;
        syncLayers();
      });
    }
  }, [history, historyIndex, syncLayers]);



  const toggleFullScreen = () => {
     if (!document.fullscreenElement) {
       document.documentElement.requestFullscreen();
     } else {
       if (document.exitFullscreen) document.exitFullscreen();
     }
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "My Masterpiece!",
          text: "Check out what I drew on Nation's Young Authors Drawing Studio!",
          url: window.location.href,
        });
      } else {
        navigator.clipboard.writeText(window.location.href);
        alert("Link copied to clipboard!");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Initialize Canvas
  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;
    
    const initCanvas = new fabric.Canvas(canvasRef.current, {
      width: containerRef.current.clientWidth,
      height: containerRef.current.clientHeight,
      backgroundColor: bgColor,
      preserveObjectStacking: true,
      selection: true,
    });
    
    fabricCanvasRef.current = initCanvas;
    setRender(prev => prev + 1);

    const resizeObserver = new ResizeObserver((entries) => {
        for (let entry of entries) {
           initCanvas.setDimensions({
             width: entry.contentRect.width,
             height: entry.contentRect.height
           });
           initCanvas.renderAll();
        }
    });
    resizeObserver.observe(containerRef.current);

    return () => {
      resizeObserver.disconnect();
      initCanvas.dispose();
      fabricCanvasRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Intentionally omitting bgColor

  // Sync refs and UI updates
  useEffect(() => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;
    activeToolRef.current = activeTool;
    
    canvas.isDrawingMode = false;
    canvas.selection = activeTool === 'select';
    
    const isDrawingTool = !['select', 'move'].includes(activeTool);
    canvas.forEachObject(obj => {
       // Only lock objects for move tool (panning). Drawing tools need evented for proper rendering.
       obj.set('selectable', activeTool === 'select');
       obj.set('evented', activeTool !== 'move');
    });
    
    // Reset composite op before setting any brush
    if (canvas.freeDrawingBrush) {
       canvas.freeDrawingBrush.globalCompositeOperation = 'source-over';
    }

    let brush;
    switch (activeTool) {
      case 'pencil':
        canvas.isDrawingMode = true;
        brush = new fabric.PencilBrush(canvas);
        brush.color = brushColor;
        brush.width = brushSize;
        canvas.freeDrawingBrush = brush;
        break;
      case 'brush':
        canvas.isDrawingMode = true;
        brush = new fabric.CircleBrush(canvas);
        brush.color = brushColor;
        brush.width = brushSize * 2;
        canvas.freeDrawingBrush = brush;
        break;
      case 'calligraphy':
        canvas.isDrawingMode = true;
        brush = new fabric.PencilBrush(canvas);
        brush.color = brushColor;
        brush.width = brushSize * 1.5;
        // Calligraphy effect via shadow shift
        brush.shadow = new fabric.Shadow({
          blur: 0,
          offsetX: brushSize / 2,
          offsetY: brushSize / 2,
          color: brushColor
        });
        canvas.freeDrawingBrush = brush;
        break;
      case 'marker':
        canvas.isDrawingMode = true;
        brush = new fabric.PencilBrush(canvas);
        {
          let r=0,g=0,b=0;
          if(brushColor.startsWith('#') && brushColor.length===7){
            r = parseInt(brushColor.substring(1,3), 16);
            g = parseInt(brushColor.substring(3,5), 16);
            b = parseInt(brushColor.substring(5,7), 16);
          }
          brush.color = `rgba(${r},${g},${b},0.6)`;
        }
        brush.width = brushSize * 2.5;
        brush.strokeLineCap = 'square';
        canvas.freeDrawingBrush = brush;
        break;
      case 'airbrush':
        canvas.isDrawingMode = true;
        brush = new fabric.SprayBrush(canvas);
        brush.color = brushColor;
        brush.width = brushSize * 4;
        brush.density = brushSize * 2;
        canvas.freeDrawingBrush = brush;
        break;
      case 'highlighter': {
        canvas.isDrawingMode = true;
        brush = new fabric.PencilBrush(canvas);
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = brushColor;
        let r=0,g=0,b=0;
        if(brushColor.startsWith('#') && brushColor.length===7){
          r = parseInt(brushColor.substring(1,3), 16);
          g = parseInt(brushColor.substring(3,5), 16);
          b = parseInt(brushColor.substring(5,7), 16);
        }
        brush.color = `rgba(${r},${g},${b},0.4)`;
        brush.width = brushSize;
        canvas.freeDrawingBrush = brush;
        break;
      }
      case 'eraser':
        canvas.isDrawingMode = true;
        brush = new fabric.PencilBrush(canvas);
        brush.color = bgColor === 'transparent' ? '#ffffff' : bgColor;
        brush.width = brushSize * 4;
        // Proper erasing effect
        brush.globalCompositeOperation = 'destination-out';
        canvas.freeDrawingBrush = brush;
        break;
      case 'glow': {
        canvas.isDrawingMode = true;
        brush = new fabric.PencilBrush(canvas);
        brush.color = brushColor;
        brush.width = brushSize;
        brush.shadow = new fabric.Shadow({
           blur: brushSize * 2,
           offsetX: 0,
           offsetY: 0,
           affectStroke: true,
           color: brushColor,
        });
        canvas.freeDrawingBrush = brush;
        break;
      }
      case 'rainbow':
        canvas.isDrawingMode = true;
        brush = new fabric.PencilBrush(canvas);
        brush.color = '#ff0000'; 
        brush.width = brushSize;
        canvas.freeDrawingBrush = brush;
        break;
      case 'confetti':
        canvas.isDrawingMode = true;
        // Customized SprayBrush for confetti effect
        brush = new fabric.SprayBrush(canvas);
        brush.color = brushColor;
        brush.width = brushSize * 5;
        brush.density = 15;
        brush.dotWidth = brushSize / 2;
        brush.dotWidthVariance = brushSize;
        brush.randomOpacity = true;
        canvas.freeDrawingBrush = brush;
        break;
      case 'move':
        canvas.selection = false;
        canvas.forEachObject(obj => {
           obj.selectable = false;
           obj.evented = false;
        });
        break;
      default:
        break;
    }

  }, [activeTool, brushColor, brushSize, bgColor]);

  // History & Path specific overrides
  useEffect(() => {
    const canvas = fabricCanvasRef.current;
    if(!canvas) return;
    
    setTimeout(() => saveHistory(), 200);

    const onObjAdded = (opt) => {
       const canvas = fabricCanvasRef.current;
       if(!canvas) return;
       
       if(activeToolRef.current === 'rainbow' && opt.target && opt.target.type === 'path') {
           const path = opt.target;
           const grad = new fabric.Gradient({
             type: 'linear',
             gradientUnits: 'pixels',
             coords: { x1: 0, y1: 0, x2: path.width, y2: path.height },
             colorStops: [
               { offset: 0, color: 'red' },
               { offset: 0.2, color: 'orange' },
               { offset: 0.4, color: 'yellow' },
               { offset: 0.6, color: 'green' },
               { offset: 0.8, color: 'blue' },
               { offset: 1, color: 'purple' }
             ]
           });
           path.set('stroke', grad);
           canvas.requestRenderAll();
       }

       // Mirror Mode: duplicate path flipped
       if(mirrorMode && opt.target && opt.target.type === 'path' && !opt.target._isMirror) {
          opt.target.clone((cloned) => {
             const center = canvas.getCenter();
             cloned.set({
                left: center.left * 2 - opt.target.left - opt.target.width,
                flipX: !opt.target.flipX,
                _isMirror: true
             });
             canvas.add(cloned);
          });
       }

       saveHistory();
    };

    const modifySave = () => {
      saveHistory();
      syncLayers();
    };

    const onSelect = (e) => setSelectedObj(e.selected ? e.selected[0] : null);
    const onSelectClear = () => setSelectedObj(null);

    let isDragging = false, lastPosX, lastPosY;
    const onMouseDown = (opt) => {
      if (activeToolRef.current === 'move') {
        const evt = opt.e;
        isDragging = true;
        canvas.selection = false;
        lastPosX = evt.clientX || (evt.touches ? evt.touches[0].clientX : 0);
        lastPosY = evt.clientY || (evt.touches ? evt.touches[0].clientY : 0);
      }
    };
    const onMouseMove = (e) => {
      const canvas = fabricCanvasRef.current;
      if (!canvas) return;
      
      // const pointer = canvas.getPointer(e.e); // reserved for future snap-to-grid
      setMousePos({ x: e.e.clientX, y: e.e.clientY });
      
      if (!isDragging) return;
      const vpt = canvas.viewportTransform;
      vpt[4] += e.e.clientX - lastPosX;
      vpt[5] += e.e.clientY - lastPosY;
      canvas.requestRenderAll();
      lastPosX = e.e.clientX;
      lastPosY = e.e.clientY;
    };
    const onMouseUp = () => {
      if (activeToolRef.current === 'move') {
        canvas.setViewportTransform(canvas.viewportTransform);
        isDragging = false;
      }
    };

    const mouseOver = () => setIsHoveringCanvas(true);
    const mouseOut = () => setIsHoveringCanvas(false);

    canvas.on('mouse:move', onMouseMove);
    canvas.on('mouse:over', mouseOver);
    canvas.on('mouse:out', mouseOut);
    
    canvas.on('object:added', (opt) => {
       onObjAdded(opt);
       syncLayers();
    });
    canvas.on('object:modified', modifySave);
    canvas.on('object:removed', modifySave);
    canvas.on('selection:created', onSelect);
    canvas.on('selection:updated', onSelect);
    canvas.on('selection:cleared', onSelectClear);
    canvas.on('mouse:down', onMouseDown);
    canvas.on('mouse:up', onMouseUp);

    return () => {
      canvas.off('object:added');
      canvas.off('object:modified', modifySave);
      canvas.off('object:removed', modifySave);
      canvas.off('selection:created', onSelect);
      canvas.off('selection:updated', onSelect);
      canvas.off('selection:cleared', onSelectClear);
      canvas.off('mouse:down', onMouseDown);
      canvas.off('mouse:move', onMouseMove);
      canvas.off('mouse:up', onMouseUp);
      canvas.off('mouse:over', mouseOver);
      canvas.off('mouse:out', mouseOut);
    }
  }, [saveHistory]);



  // Keyboard Shortcuts
  useEffect(() => {
    const canvas = fabricCanvasRef.current;
    const handleKeys = (e) => {
      const tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;
      const key = e.key.toLowerCase();
      
      if (e.ctrlKey && key === 'z') { e.preventDefault(); handleUndo(); }
      if (e.ctrlKey && key === 'y') { e.preventDefault(); handleRedo(); }
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (canvas) {
          const activeObs = canvas.getActiveObjects();
          if (activeObs.length) {
            activeObs.forEach(o => canvas.remove(o));
            canvas.discardActiveObject();
            canvas.requestRenderAll();
          }
        }
      }
      TOOL_DEFINITIONS.forEach(t => {
         if(t.shortcut.toLowerCase() === key) setActiveTool(t.id);
      });
    };
    window.addEventListener('keydown', handleKeys);
    return () => window.removeEventListener('keydown', handleKeys);
  }, [handleUndo, handleRedo]);

  // Canvas Actions
  const handleZoom = (amount) => {
    const canvas = fabricCanvasRef.current;
    if(!canvas) return;
    const center = canvas.getCenter();
    const newZoom = Math.min(Math.max(zoomLevel * amount, 0.2), 5); // Clamped zoom
    canvas.zoomToPoint({ x: center.left, y: center.top }, newZoom);
    setZoomLevel(newZoom);
  };

  const centerCanvas = () => {
    const canvas = fabricCanvasRef.current;
    if(!canvas) return;
    canvas.setViewportTransform([1,0,0,1,0,0]);
    setZoomLevel(1);
    canvas.requestRenderAll();
  };

  const clearCanvas = () => {
    const canvas = fabricCanvasRef.current;
    if(!canvas || !confirm("Are you sure you want to clear the entire canvas?")) return;
    canvas.clear();
    canvas.backgroundColor = bgColor;
    canvas.requestRenderAll();
    saveHistory();
  };

  // Tools insertion
  const addRect = () => {
    const canvas = fabricCanvasRef.current;
    if(!canvas) return;
    const r = new fabric.Rect({ width: 100, height: 100, fill: brushColor, top: 150, left: 150, cornerStyle: 'circle' });
    canvas.add(r);
    canvas.setActiveObject(r);
    setActiveTool('select');
  };
  const addCircle = () => {
    const canvas = fabricCanvasRef.current;
    if(!canvas) return;
    const c = new fabric.Circle({ radius: 50, fill: brushColor, top: 150, left: 150, cornerStyle: 'circle' });
    canvas.add(c);
    canvas.setActiveObject(c);
    setActiveTool('select');
  };
  const addTriangle = () => {
    const canvas = fabricCanvasRef.current;
    if(!canvas) return;
    const t = new fabric.Triangle({ width: 100, height: 100, fill: brushColor, top: 150, left: 150, cornerStyle: 'circle' });
    canvas.add(t);
    canvas.setActiveObject(t);
    setActiveTool('select');
  };

  const addText = () => {
    const canvas = fabricCanvasRef.current;
    if(!canvas) return;
    const t = new fabric.IText("Double tap to edit", {
      left: 150, top: 150, fontSize: 40, fontFamily: 'Arial', fill: brushColor, cornerStyle: 'circle'
    });
    canvas.add(t);
    canvas.setActiveObject(t);
    setActiveTool('select');
  };

  const addEmoji = (emoji) => {
    const canvas = fabricCanvasRef.current;
    if(!canvas) return;
    const t = new fabric.IText(emoji, {
      left: 150, top: 150, fontSize: 80, cornerStyle: 'circle', editable: false
    });
    canvas.add(t);
    canvas.setActiveObject(t);
    setActiveTool('select');
  };

  const handleImageImport = (e) => {
    const canvas = fabricCanvasRef.current;
    const file = e.target.files[0];
    if(!file || !canvas) return;
    const url = URL.createObjectURL(file);
    fabric.Image.fromURL(url, (img) => {
      img.scaleToWidth(300);
      img.set({ left: 150, top: 150, cornerStyle: 'circle' });
      canvas.add(img);
      canvas.setActiveObject(img);
      setActiveTool('select');
    });
  };

  const changeBg = (e) => {
    const canvas = fabricCanvasRef.current;
    const col = e.target.value;
    setBgColor(col);
    if(canvas) {
       canvas.backgroundColor = col;
       canvas.renderAll();
       saveHistory();
    }
  };

  // Export handlers
  const downloadImg = (fmt) => {
    const canvas = fabricCanvasRef.current;
    if(!canvas) return;
    const dataURL = canvas.toDataURL({ format: fmt, quality: 1, multiplier: 2 });
    const link = document.createElement("a");
    link.href = dataURL;
    link.download = `artwork.${fmt}`;
    link.click();
    setExportOpen(false);
  };
  
  const downloadPdf = () => {
    const canvas = fabricCanvasRef.current;
    if(!canvas) return;
    const dataURL = canvas.toDataURL({ format: 'jpeg', quality: 0.9, multiplier: 2 });
    const pdf = new jsPDF({ orientation: "landscape" });
    const width = pdf.internal.pageSize.getWidth();
    const height = pdf.internal.pageSize.getHeight();
    pdf.addImage(dataURL, 'JPEG', 0, 0, width, height);
    pdf.save("artwork.pdf");
    setExportOpen(false);
  };
  
  const printCanvasImg = () => {
    const canvas = fabricCanvasRef.current;
    if(!canvas) return;
    const dataUrl = canvas.toDataURL({ multiplier: 2 });
    const windowContent = `<!DOCTYPE html><html><head><title>Print Your Drawing</title></head><body style="margin:0;display:flex;justify-content:center;align-items:center;height:100vh;"><img src="${dataUrl}" style="max-width:100%;max-height:100vh;height:auto;"/></body></html>`;
    const printWin = window.open('','','width=800,height=600');
    if(printWin) {
      printWin.document.open();
      printWin.document.write(windowContent);
      printWin.document.close();
      printWin.focus();
      setTimeout(() => { printWin.print(); printWin.close(); setExportOpen(false); }, 500);
    }
  };

  const saveProject = () => {
    const canvas = fabricCanvasRef.current;
    if(!canvas) return;
    const jsonStr = JSON.stringify(canvas.toJSON());
    const blob = new Blob([jsonStr], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "my_project.json";
    link.click();
  };

  const loadProject = (e) => {
    const canvas = fabricCanvasRef.current;
    const file = e.target.files[0];
    if(!file || !canvas) return;
    const reader = new FileReader();
    reader.onload = (f) => {
       const json = f.target.result;
       canvas.loadFromJSON(json, () => {
          canvas.renderAll();
          saveHistory();
       });
    };
    reader.readAsText(file);
    e.target.value = ''; // reset
  };

  const updateObjColor = (e) => {
    const canvas = fabricCanvasRef.current;
    const col = e.target.value;
    if(selectedObj && canvas) {
      if(selectedObj.type === 'i-text' || selectedObj.type === 'text') {
        selectedObj.set('fill', col);
      } else if(selectedObj.type === 'path') {
        selectedObj.set('stroke', col);
      } else {
        selectedObj.set('fill', col);
      }
      canvas.requestRenderAll();
      saveHistory();
    }
  };

  const updateTextEffect = (effect, value) => {
    const canvas = fabricCanvasRef.current;
    if(!selectedObj || !canvas) return;
    if(selectedObj.type !== 'i-text' && selectedObj.type !== 'text') return;
    
    if(effect === 'shadow') {
      selectedObj.set('shadow', value ? new fabric.Shadow({
        color: '#00000044',
        blur: 10,
        offsetX: 5,
        offsetY: 5
      }) : null);
    } else if(effect === 'outline') {
      selectedObj.set('stroke', value ? brushColor : null);
      selectedObj.set('strokeWidth', value ? 2 : 0);
    }
    
    canvas.requestRenderAll();
    saveHistory();
  };

  const bringForward = (obj) => {
    if(!fabricCanvasRef.current || !obj) return;
    fabricCanvasRef.current.bringForward(obj);
    fabricCanvasRef.current.requestRenderAll();
    saveHistory();
    // Force re-render of layers
    const objs = fabricCanvasRef.current.getObjects().slice().reverse();
    setLayers(objs.map((o, i) => ({ type: o.type, id: o.id || `obj_${i}`, ref: o })));
  };

  const sendBackward = (obj) => {
    if(!fabricCanvasRef.current || !obj) return;
    fabricCanvasRef.current.sendBackwards(obj);
    fabricCanvasRef.current.requestRenderAll();
    saveHistory();
    const objs = fabricCanvasRef.current.getObjects().slice().reverse();
    setLayers(objs.map((o, i) => ({ type: o.type, id: o.id || `obj_${i}`, ref: o })));
  };

  const deleteObj = (obj) => {
    if(!fabricCanvasRef.current || !obj) return;
    fabricCanvasRef.current.remove(obj);
    fabricCanvasRef.current.requestRenderAll();
    saveHistory();
  };

  const selectLayer = (obj) => {
    if(!fabricCanvasRef.current || !obj) return;
    fabricCanvasRef.current.setActiveObject(obj);
    fabricCanvasRef.current.requestRenderAll();
  };

  const bgStyle = showGrid ? {
    backgroundImage: `linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)`,
    backgroundSize: '40px 40px',
  } : {};


  return (
    <div className="h-screen w-full flex flex-col bg-slate-50 font-sans overflow-hidden text-slate-800">
      
      {/* ── TOP HEADER ── */}
      <header className="h-12 lg:h-20 bg-white border-b border-slate-200 flex items-center justify-between px-3 lg:px-8 z-40 shrink-0 shadow-sm">
         <div className="flex items-center gap-2 lg:gap-4">
             <button
                onClick={() => navigate("/book-studio")}
                className="flex items-center gap-2 px-3 lg:px-4 py-2 lg:py-2.5 rounded-xl bg-slate-50 text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-all border border-slate-100"
                title="Back to Creative Book"
             >
                <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6" />
                <span className="text-sm lg:text-base font-bold">Back</span>
             </button>
             <div className="flex items-center gap-2">
             <div className="w-8 h-8 lg:w-12 lg:h-12 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-xl lg:rounded-2xl flex items-center justify-center shadow-lg">
                <Palette className="text-white w-4 h-4 lg:w-6 lg:h-6" />
             </div>
             <div>
                <h1 className="text-sm lg:text-2xl font-black bg-gradient-to-r from-blue-700 via-purple-600 to-pink-500 bg-clip-text text-transparent leading-tight">
                  Drawing Studio
                </h1>
                <p className="text-[9px] font-semibold text-slate-400 capitalize hidden sm:block tracking-widest">
                  Nation's Young Authors
                </p>
             </div>
          </div>
       </div>

         <div className="flex items-center gap-1.5 lg:gap-4">
            <div className="hidden lg:flex items-center gap-2 mr-4">
                <button onClick={saveProject} className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 transition-all" title="Save Project"><Save className="w-5 h-5" /></button>
                <button onClick={() => loadJsonRef.current.click()} className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 transition-all" title="Open Project"><FolderOpen className="w-5 h-5" /></button>
                <input type="file" ref={loadJsonRef} accept="application/json" className="hidden" onChange={loadProject} />
            </div>

            <div className="flex items-center gap-0.5 bg-slate-50 p-1 rounded-xl border border-slate-200">
               <button onClick={handleUndo} disabled={historyIndex <= 0} className="p-1.5 lg:p-2 rounded-lg text-slate-500 hover:bg-white hover:text-blue-600 transition-all disabled:opacity-20 active:scale-95">
                 <Undo className="w-4 h-4 lg:w-5 lg:h-5" />
               </button>
               <button onClick={handleRedo} disabled={historyIndex >= history.length - 1} className="p-1.5 lg:p-2 rounded-lg text-slate-500 hover:bg-white hover:text-blue-600 transition-all disabled:opacity-20 active:scale-95">
                 <Redo className="w-4 h-4 lg:w-5 lg:h-5" />
               </button>
            </div>

            <button onClick={() => setExportOpen(true)} className="flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-3 py-1.5 lg:px-6 lg:py-2.5 rounded-full font-bold shadow-lg shadow-blue-500/20 transition-all active:scale-95">
               <Download className="w-4 h-4 lg:w-5 lg:h-5" /> <span className="text-xs lg:text-sm">Export</span>
            </button>
          </div>
       </header>

      {/* ── MOBILE: HORIZONTAL TOOL STRIP ── */}
      <div className="lg:hidden bg-white border-b border-slate-100 shrink-0 shadow-sm">
        <div className="flex items-center gap-1 px-2 py-1.5 overflow-x-auto" style={{scrollbarWidth:'none'}}>
          {TOOL_DEFINITIONS.map(tool => {
            const TIcon = tool.icon;
            return (
              <button
                key={tool.id}
                onClick={() => setActiveTool(tool.id)}
                className={`flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl shrink-0 transition-all active:scale-95 border-2 ${
                  activeTool === tool.id
                    ? 'bg-blue-600 text-white border-blue-700 shadow-md shadow-blue-200'
                    : 'bg-slate-50 text-slate-500 border-transparent hover:bg-blue-50'
                }`}
              >
                <TIcon className="w-5 h-5" />
                <span className="text-[8px] font-bold whitespace-nowrap leading-tight">{tool.name.split(' ')[0]}</span>
              </button>
            );
          })}
          <div className="w-px h-8 bg-slate-200 mx-1 shrink-0" />
          {/* Quick shapes in tool strip */}
          <button onClick={addRect} className="flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl shrink-0 bg-indigo-50 text-indigo-600 border-2 border-transparent active:scale-95">
            <Square className="w-5 h-5" />
            <span className="text-[8px] font-bold">Rect</span>
          </button>
          <button onClick={addCircle} className="flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl shrink-0 bg-indigo-50 text-indigo-600 border-2 border-transparent active:scale-95">
            <Circle className="w-5 h-5" />
            <span className="text-[8px] font-bold">Circle</span>
          </button>
          <button onClick={addTriangle} className="flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl shrink-0 bg-indigo-50 text-indigo-600 border-2 border-transparent active:scale-95">
            <Triangle className="w-5 h-5" />
            <span className="text-[8px] font-bold">Tri</span>
          </button>
          <button onClick={addText} className="flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl shrink-0 bg-amber-50 text-amber-600 border-2 border-transparent active:scale-95">
            <FontIcon className="w-5 h-5" />
            <span className="text-[8px] font-bold">Text</span>
          </button>
          <div className="w-px h-8 bg-slate-200 mx-1 shrink-0" />
          {/* Mobile settings drawer trigger */}
          <button
            onClick={() => setMobileSettingsOpen(true)}
            className="flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl shrink-0 bg-purple-50 text-purple-600 border-2 border-transparent active:scale-95"
          >
            <Settings className="w-5 h-5" />
            <span className="text-[8px] font-bold">More</span>
          </button>
        </div>

      {/* ── MOBILE SETTINGS / STICKERS / LAYERS DRAWER ── */}
      <AnimatePresence>
        {mobileSettingsOpen && (
          <>
            {/* Backdrop */}
            <Motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
              onClick={() => setMobileSettingsOpen(false)}
            />
            {/* Drawer */}
            <Motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              className="lg:hidden fixed bottom-0 left-0 right-0 z-[70] bg-white rounded-t-3xl shadow-[0_-8px_40px_rgba(0,0,0,0.2)] max-h-[82vh] flex flex-col"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-slate-100 shrink-0">
                <div className="flex items-center gap-2">
                  <Settings className="w-5 h-5 text-purple-500" />
                  <span className="font-extrabold text-slate-800 text-base">Settings & Elements</span>
                </div>
                <button onClick={() => setMobileSettingsOpen(false)} className="p-2 rounded-full bg-slate-100 text-slate-500 active:scale-95">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-4 space-y-5">

                {/* ── Colors ── */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <h3 className="font-extrabold text-slate-700 text-sm mb-3 flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-blue-500 inline-block" />
                    Primary Color
                  </h3>
                  <div className="flex gap-2 flex-wrap mb-3">
                    {['#000000','#ef4444','#f97316','#eab308','#22c55e','#3b82f6','#a855f7','#ec4899','#ffffff','#64748b'].map(c => (
                      <button key={c} onClick={() => { setBrushColor(c); if(selectedObj) updateObjColor({target:{value:c}}); }}
                        className={`w-9 h-9 rounded-full ring-2 ring-offset-1 transition active:scale-95 ${brushColor===c?'ring-blue-500 scale-110':'ring-transparent'}`}
                        style={{backgroundColor:c, border: c==='#ffffff'?'1px solid #e2e8f0':'none'}} />
                    ))}
                  </div>
                  <input type="color" value={brushColor} onChange={e => { setBrushColor(e.target.value); if(selectedObj) updateObjColor(e); }} className="w-full h-10 rounded-xl cursor-pointer" />
                  <div className="mt-3">
                    <div className="flex justify-between mb-1">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Brush Size</label>
                      <span className="text-xs font-bold text-blue-600 bg-blue-100 px-2 rounded-full">{brushSize}px</span>
                    </div>
                    <input type="range" min="1" max="100" value={brushSize} onChange={e => setBrushSize(parseInt(e.target.value))} className="w-full accent-blue-500" />
                  </div>
                </div>

                {/* ── Canvas Background ── */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <h3 className="font-extrabold text-slate-700 text-sm mb-3">🎨 Canvas Background</h3>
                  <div className="flex gap-2 flex-wrap">
                    {['#ffffff','#000000','#fef9c3','#eff6ff','#f0fdf4','#fff7ed','#fdf2f8'].map(c => (
                      <button key={c} onClick={() => changeBg({target:{value:c}})} className={`w-9 h-9 rounded-xl ring-2 ring-offset-1 transition active:scale-95 ${bgColor===c?'ring-blue-500':'ring-transparent'}`} style={{backgroundColor:c, border:'1px solid #e2e8f0'}} />
                    ))}
                    <label className="w-9 h-9 rounded-xl border-dashed border-2 border-slate-300 flex items-center justify-center cursor-pointer">
                      <PaintBucket className="w-4 h-4 text-slate-400" />
                      <input type="color" value={bgColor} onChange={changeBg} className="opacity-0 absolute w-0 h-0" />
                    </label>
                  </div>
                </div>

                {/* ── Add Elements ── */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <h3 className="font-extrabold text-slate-700 text-sm mb-3 flex items-center gap-2">
                    <Wand2 className="w-4 h-4 text-purple-500" /> Add Elements
                  </h3>
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    <button onClick={() => { addText(); setMobileSettingsOpen(false); }} className="bg-amber-100 text-amber-700 font-bold py-3 rounded-xl flex flex-col items-center gap-1 transition active:scale-95">
                      <FontIcon className="w-5 h-5" />
                      <span className="text-[10px]">Text</span>
                    </button>
                    <button onClick={() => { uploadImageRef.current?.click(); setMobileSettingsOpen(false); }} className="bg-emerald-100 text-emerald-700 font-bold py-3 rounded-xl flex flex-col items-center gap-1 transition active:scale-95">
                      <ImageIcon className="w-5 h-5" />
                      <span className="text-[10px]">Image</span>
                    </button>
                    <button onClick={() => { setMirrorMode(!mirrorMode); }} className={`font-bold py-3 rounded-xl flex flex-col items-center gap-1 transition active:scale-95 ${mirrorMode ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-700'}`}>
                      <Share2 className="w-5 h-5" />
                      <span className="text-[10px]">Mirror</span>
                    </button>
                  </div>
                  {/* Text effects */}
                  {(selectedObj?.type === 'i-text' || selectedObj?.type === 'text') && (
                    <div className="flex gap-2 mb-4">
                      <button onClick={() => updateTextEffect('shadow', !selectedObj.shadow)} className={`flex-1 py-2 text-xs font-bold rounded-xl border transition active:scale-95 ${selectedObj.shadow ? 'bg-orange-200 border-orange-300' : 'bg-white border-orange-100'}`}>Text Shadow</button>
                      <button onClick={() => updateTextEffect('outline', !selectedObj.stroke)} className={`flex-1 py-2 text-xs font-bold rounded-xl border transition active:scale-95 ${selectedObj.stroke ? 'bg-orange-200 border-orange-300' : 'bg-white border-orange-100'}`}>Outline</button>
                    </div>
                  )}
                </div>

                {/* ── Asset Library ── */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <h3 className="font-extrabold text-slate-700 text-sm mb-3 flex items-center gap-2"><ImageIcon className="w-4 h-4 text-emerald-500" /> Asset Library</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {PREDEFINED_ASSETS.map((asset, i) => (
                      <button key={i}
                        onClick={() => {
                          fabric.Image.fromURL(asset.url, (img) => {
                            img.scaleToWidth(150);
                            img.set({ left: 100, top: 100, cornerStyle: 'circle' });
                            fabricCanvasRef.current.add(img);
                            fabricCanvasRef.current.setActiveObject(img);
                            setMobileSettingsOpen(false);
                          }, { crossOrigin: 'anonymous' });
                        }}
                        className="aspect-square rounded-xl overflow-hidden border border-slate-200 hover:ring-2 ring-blue-500 active:scale-95 transition-all relative"
                      >
                        <img src={asset.url} alt={asset.name} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* ── Stickers & Emojis ── */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <h3 className="font-extrabold text-slate-700 text-sm mb-3">🎭 Stickers & Stamps</h3>
                  {EMOJI_SHAPES.map(group => (
                    <div key={group.group} className="mb-3">
                      <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5">{group.group}</div>
                      <div className="flex flex-wrap gap-1.5">
                        {group.icons.map(emoji => (
                          <button key={emoji} onClick={() => { addEmoji(emoji); setMobileSettingsOpen(false); }}
                            className="text-2xl w-10 h-10 bg-white border border-slate-100 rounded-xl flex items-center justify-center shadow-sm hover:scale-125 active:scale-95 transition-transform"
                          >{emoji}</button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* ── Layers ── */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <h3 className="font-extrabold text-slate-700 text-sm mb-3 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-orange-500" /> Layers ({layers.length})
                  </h3>
                  <div className="space-y-2 max-h-[200px] overflow-y-auto">
                    {layers.length === 0 && <p className="text-xs text-slate-400 italic">No objects yet. Start drawing!</p>}
                    {layers.map((layer, idx) => (
                      <div key={idx}
                        onClick={() => selectLayer(layer.ref)}
                        className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer transition-all ${
                          selectedObj === layer.ref ? 'bg-orange-50 border-orange-200' : 'bg-white border-slate-100'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 text-[9px] font-bold uppercase">{layer.type.substring(0,2)}</div>
                          <span className="text-xs font-bold text-slate-700 capitalize">{layer.type}</span>
                        </div>
                        <div className="flex gap-1">
                          <button onClick={e => { e.stopPropagation(); bringForward(layer.ref); }} className="p-1 hover:bg-white rounded"><ChevronRight className="w-3 h-3 -rotate-90" /></button>
                          <button onClick={e => { e.stopPropagation(); sendBackward(layer.ref); }} className="p-1 hover:bg-white rounded"><ChevronRight className="w-3 h-3 rotate-90" /></button>
                          <button onClick={e => { e.stopPropagation(); deleteObj(layer.ref); }} className="p-1 hover:bg-red-50 text-red-500 rounded"><Trash2 className="w-3 h-3" /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </Motion.div>
          </>
        )}
      </AnimatePresence>
      </div>

      {/* 🚀 MAIN DESK 🚀 */}
      <div className="flex flex-1 overflow-hidden relative">
        
        {/* LEFT TOOLBAR (Main Tools) */}
        <Motion.aside 
           initial={false}
           animate={{ 
             width: leftOpen ? (isLargeIcons ? 110 : 88) : 0, 
             opacity: leftOpen ? 1 : 0,
             x: leftOpen ? 0 : -110
           }} 
           transition={{ type: "spring", damping: 20, stiffness: 100 }}
           className="hidden lg:flex bg-white border-r border-slate-200 z-30 flex-col items-center py-4 lg:py-6 gap-6 overflow-y-auto no-scrollbar overflow-x-hidden shadow-[4px_0_24px_rgba(0,0,0,0.02)] shrink-0 relative h-full"
        >
          {leftOpen && (
            <div className={`flex flex-col gap-4 ${isLargeIcons ? 'w-24' : 'w-16'}`}>
               <button 
                onClick={() => setIsLargeIcons(!isLargeIcons)}
                className="mb-2 text-[9px] font-black uppercase text-slate-400 hover:text-blue-500 transition-colors text-center"
               >
                {isLargeIcons ? 'S' : 'L'}
              </button>
              {TOOL_DEFINITIONS.map(tool => {
                const ToolIcon = tool.icon;
                return (
                  <div key={tool.id} className="relative group w-full flex flex-col items-center gap-1">
                    <button
                      onClick={() => setActiveTool(tool.id)}
                      className={`${isLargeIcons ? 'w-20 h-20' : 'w-12 h-12'} rounded-2xl flex items-center justify-center transition-all duration-300 relative overflow-hidden active:scale-95 ${
                         activeTool === tool.id 
                         ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                         : 'text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      <ToolIcon className={`${isLargeIcons ? 'w-10 h-10' : 'w-6 h-6'} z-10 ${activeTool === tool.id ? 'animate-pulse' : ''}`} />
                    </button>
                    <span className={`text-[10px] font-bold truncate max-w-full hidden lg:block ${activeTool === tool.id ? 'text-blue-600' : 'text-slate-400'}`}>
                      {tool.name.split(' ')[0]}
                    </span>
                    
                    <div className="pointer-events-none absolute left-full ml-4 top-1/2 -translate-y-1/2 bg-slate-800 text-white w-52 p-4 rounded-2xl shadow-2xl opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all z-50">
                       <div className="flex justify-between items-center mb-1">
                         <span className="font-extrabold text-sm">{tool.name}</span>
                         <span className="bg-slate-700 px-2 py-0.5 rounded text-[10px] font-mono border border-slate-600">{tool.shortcut}</span>
                       </div>
                       <p className="text-xs text-slate-300 leading-tight mb-3 font-medium">{tool.desc}</p>
                       <div className="pt-3 border-t border-slate-700/50">
                          <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest block mb-1">Pro Tip:</span>
                          <p className="text-[10px] text-slate-400 italic leading-relaxed">{tool.example}</p>
                       </div>
                       <div className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-4 h-4 bg-slate-800 rotate-45 rounded-sm"></div>
                    </div>
                  </div>
                );
              })}
              
              <div className="w-10 h-px bg-slate-200 rounded-full mx-auto my-2" />
              
              <button 
                onClick={clearCanvas}
                className="w-12 h-12 rounded-2xl mx-auto flex items-center justify-center bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all group"
                title="Clear Canvas"
              >
                 <Trash2 className="w-6 h-6 group-hover:scale-110 transition-transform" />
              </button>
            </div>
          )}
        </Motion.aside>

        {/* SIDEBAR TOGGLE LEFT - desktop only */}
        <button 
          onClick={() => setLeftOpen(!leftOpen)}
          className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 z-40 bg-white border border-slate-200 shadow-md rounded-r-xl w-6 h-16 items-center justify-center text-slate-400 hover:text-blue-500 transform hover:scale-105 active:scale-95 transition-all"
        >
          {leftOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>

        {/* CENTER CANVAS */}
        <div className="flex-1 relative bg-slate-100/30 flex flex-col overflow-hidden items-center justify-center pb-[60px] lg:pb-0 cursor-none" style={bgStyle}>
           {/* Custom Tool Cursor Guide */}
           <AnimatePresence>
             {isHoveringCanvas && activeTool !== 'select' && activeTool !== 'move' && (
               <Motion.div 
                 initial={{ opacity: 0, scale: 0.5 }}
                 animate={{ opacity: 1, scale: 1 }}
                 exit={{ opacity: 0, scale: 0.5 }}
                 className="fixed pointer-events-none z-[100] flex flex-col items-center gap-2"
                 style={{ left: mousePos.x, top: mousePos.y, transform: 'translate(-50%, -50%)' }}
               >
                 <div 
                   className={`rounded-full border-2 border-white shadow-xl flex items-center justify-center ${activeTool === 'eraser' ? 'bg-red-500/10 border-red-500' : 'bg-white/90 border-blue-500'}`}
                   style={{ 
                     width: Math.max(24, (activeTool==='eraser'?brushSize*4:brushSize) * zoomLevel), 
                     height: Math.max(24, (activeTool==='eraser'?brushSize*4:brushSize) * zoomLevel) 
                   }}
                 >
                    {(() => {
                      const Icon = TOOL_DEFINITIONS.find(t => t.id === activeTool)?.icon;
                      return Icon ? <Icon className={`w-1/2 h-1/2 ${activeTool === 'eraser' ? 'text-red-500' : 'text-blue-600'}`} /> : null;
                    })()}
                 </div>
                 <div className="bg-slate-900/80 backdrop-blur-sm text-white text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest shadow-lg">
                    {activeTool} tool
                 </div>
               </Motion.div>
             )}
           </AnimatePresence>

           <div className="w-full h-full relative p-2 sm:p-4 lg:p-8" ref={containerRef}>
              <div className="absolute inset-2 sm:inset-4 lg:inset-8 rounded-2xl lg:rounded-3xl overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.06)] bg-white border border-slate-200/60 ring-2 lg:ring-4 ring-white">
                 <canvas ref={canvasRef} id="canvas" />
              </div>
           </div>

            {/* BOTTOM FLOATING ZOOM BAR — desktop only */}
           <div className="hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md shadow-2xl rounded-full px-6 py-3 items-center gap-6 z-30 border border-slate-200">
               <button onClick={() => setShowGrid(!showGrid)} className={`p-2 rounded-full transition flex-shrink-0 ${showGrid ? 'text-blue-500 bg-blue-50' : 'text-slate-400 hover:text-slate-600'}`} title="Toggle Grid">
                  <Square className="w-5 h-5"/>
               </button>
               <button onClick={handleShare} className="p-2 rounded-full text-purple-500 bg-purple-50 hover:bg-purple-100 transition flex-shrink-0" title="Share My Art">
                  <Share2 className="w-5 h-5" />
               </button>
               <div className="w-px h-6 bg-slate-200 flex-shrink-0" />
               <button onClick={() => handleZoom(0.8)} className="text-slate-500 hover:text-blue-500 p-1 hover:bg-blue-50 rounded-full transition flex-shrink-0"><ZoomOut className="w-6 h-6" /></button>
               <span className="font-bold text-slate-700 min-w-[50px] text-center text-base flex-shrink-0">{Math.round(zoomLevel * 100)}%</span>
               <button onClick={() => handleZoom(1.2)} className="text-slate-500 hover:text-blue-500 p-1 hover:bg-blue-50 rounded-full transition flex-shrink-0"><ZoomIn className="w-6 h-6" /></button>
               <div className="w-px h-6 bg-slate-200 flex-shrink-0" />
               <button onClick={centerCanvas} className="text-slate-500 hover:text-blue-500 p-1 hover:bg-blue-50 rounded-full transition flex-shrink-0" title="Reset View"><Maximize className="w-5 h-5" /></button>
           </div>
        </div>

        {/* SIDEBAR TOGGLE RIGHT - desktop only */}
        <button 
          onClick={() => setRightOpen(!rightOpen)}
          className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 z-40 bg-white border border-slate-200 shadow-md rounded-l-xl w-6 h-16 items-center justify-center text-slate-400 hover:text-blue-500 transform hover:scale-105 active:scale-95 transition-all"
        >
          {rightOpen ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>

        {/* RIGHT TOOLBAR (Settings & Assets) — desktop side panel + mobile sheet */}
        {/* Desktop right sidebar */}
        <Motion.aside 
           initial={false}
           animate={{ 
             width: rightOpen ? 300 : 0, 
             opacity: rightOpen ? 1 : 0,
             x: rightOpen ? 0 : 300
           }} 
           transition={{ type: "spring", damping: 20, stiffness: 100 }}
           className="hidden lg:flex bg-white border-l border-slate-200 z-30 flex-col overflow-hidden shadow-[-4px_0_24px_rgba(0,0,0,0.02)] shrink-0 relative h-full"
        >
           <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-6 min-w-[300px]">
              
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 shadow-sm">
                <h3 className="font-extrabold text-slate-800 mb-4 flex items-center gap-2">
                  <Settings className="text-blue-500 w-5 h-5" /> Active Settings
                </h3>
                
                <div className="mb-4">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block">🖌️ Primary Color</label>
                  <div className="flex gap-2 mb-3 mt-1 flex-wrap">
                     {['#000000', '#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#ffffff'].map(c => (
                        <button key={c} onClick={() => { setBrushColor(c); if(selectedObj) updateObjColor({target:{value:c}}); }} className={`w-8 h-8 rounded-full shadow-sm ring-2 ring-offset-2 transition-transform hover:scale-110 ${brushColor===c ? 'ring-blue-500 scale-110' : 'ring-transparent'}`} style={{backgroundColor: c, border: c === '#ffffff' ? '1px solid #e2e8f0' : 'none'}} />
                     ))}
                  </div>
                  <input type="color" value={brushColor} onChange={e => {setBrushColor(e.target.value); updateObjColor(e);}} className="w-full h-10 rounded-xl cursor-pointer" />
                </div>

                <div className="mb-4">
                   <div className="flex justify-between mb-2">
                     <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Size</label>
                     <span className="text-xs font-bold text-blue-600 bg-blue-100 px-2 rounded-full">{brushSize}px</span>
                   </div>
                   <input type="range" min="1" max="100" value={brushSize} onChange={e => setBrushSize(parseInt(e.target.value))} className="w-full accent-blue-500" />
                </div>
              </div>

                <div>
                <h3 className="font-extrabold text-slate-800 mb-4 flex items-center gap-2">
                  <Wand2 className="text-purple-500 w-5 h-5" /> Add Magic Elements
                </h3>

                {/* Text Effects (Only visible when text is selected) */}
                {(selectedObj?.type === 'i-text' || selectedObj?.type === 'text') && (
                  <div className="mb-6 p-4 bg-orange-50 rounded-2xl border border-orange-100 flex gap-4">
                     <button onClick={() => updateTextEffect('shadow', !selectedObj.shadow)} className={`flex-1 py-2 text-xs font-bold rounded-lg border transition ${selectedObj.shadow ? 'bg-orange-200 border-orange-300' : 'bg-white border-orange-100'}`}>Shadow</button>
                     <button onClick={() => updateTextEffect('outline', !selectedObj.stroke)} className={`flex-1 py-2 text-xs font-bold rounded-lg border transition ${selectedObj.stroke ? 'bg-orange-200 border-orange-300' : 'bg-white border-orange-100'}`}>Outline</button>
                  </div>
                )}
                
                <div className="grid grid-cols-2 gap-3 mb-6">
                   <button onClick={addText} className="bg-amber-100 hover:bg-amber-200 text-amber-700 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition"><FontIcon className="w-5 h-5"/> Text</button>
                   <button onClick={() => uploadImageRef.current?.click()} className="bg-emerald-100 hover:bg-emerald-200 text-emerald-700 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition"><ImageIcon className="w-5 h-5"/> Image</button>
                   <input type="file" ref={uploadImageRef} accept="image/*" className="hidden" onChange={handleImageImport} />
                   
                   <label className="bg-indigo-100 hover:bg-indigo-200 text-indigo-700 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition cursor-pointer">
                      <PaintBucket className="w-5 h-5" /> Canvas Bg
                      <input type="color" value={bgColor} onChange={changeBg} className="opacity-0 absolute w-0 h-0" />
                   </label>
                </div>

                <div className="mb-6">
                   <h4 className="text-sm font-bold text-slate-600 mb-3 block">Basic Shapes</h4>
                   <div className="flex gap-3">
                      <button onClick={addRect} className="w-14 h-14 bg-slate-50 hover:bg-blue-50 hover:text-blue-600 rounded-2xl flex items-center justify-center text-slate-500 shadow-sm border border-slate-100 transition"><Square className="w-8 h-8 fill-current" /></button>
                      <button onClick={addCircle} className="w-14 h-14 bg-slate-50 hover:bg-blue-50 hover:text-blue-600 rounded-2xl flex items-center justify-center text-slate-500 shadow-sm border border-slate-100 transition"><Circle className="w-8 h-8 fill-current" /></button>
                      <button onClick={addTriangle} className="w-14 h-14 bg-slate-50 hover:bg-blue-50 hover:text-blue-600 rounded-2xl flex items-center justify-center text-slate-500 shadow-sm border border-slate-100 transition"><Triangle className="w-8 h-8 fill-current" /></button>
                   </div>
                </div>

                <div>
                   <h4 className="text-sm font-bold text-slate-600 mb-3 block">Asset Library</h4>
                   <div className="grid grid-cols-2 gap-2 mb-6">
                      {PREDEFINED_ASSETS.map((asset, i) => (
                         <button 
                           key={i} 
                           onClick={() => {
                              fabric.Image.fromURL(asset.url, (img) => {
                                 img.scaleToWidth(150);
                                 img.set({ left: 100, top: 100, cornerStyle: 'circle' });
                                 fabricCanvasRef.current.add(img);
                                 fabricCanvasRef.current.setActiveObject(img);
                              }, { crossOrigin: 'anonymous' });
                           }}
                           className="aspect-square rounded-xl overflow-hidden border border-slate-100 hover:ring-2 ring-blue-500 transition-all group relative"
                         >
                            <img src={asset.url} alt={asset.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                         </button>
                      ))}
                   </div>

                   <h4 className="text-sm font-bold text-slate-600 mb-3 block">Stickers & Stamps</h4>
                   <div className="space-y-4">
                     {EMOJI_SHAPES.map(group => (
                       <div key={group.group}>
                         <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">{group.group}</div>
                         <div className="flex flex-wrap gap-2">
                           {group.icons.map(emoji => (
                             <button 
                               key={emoji} 
                               onClick={() => addEmoji(emoji)} 
                               className="text-3xl hover:scale-125 transition-transform bg-white border border-slate-100 w-12 h-12 rounded-xl flex items-center justify-center shadow-sm hover:shadow-md"
                             >
                               {emoji}
                             </button>
                           ))}
                         </div>
                       </div>
                     ))}
                   </div>
                </div>

                {/* Layers Panel */}
                <div className="border-t border-slate-200 pt-6">
                   <h3 className="font-extrabold text-slate-800 mb-4 flex items-center gap-2">
                     <Layers className="text-orange-500 w-5 h-5" /> Layers ({layers.length})
                   </h3>
                   <div className="space-y-2 max-h-[300px] overflow-y-auto no-scrollbar pb-4">
                      {layers.length === 0 && <p className="text-xs text-slate-400 italic">No objects yet</p>}
                      {layers.map((layer, idx) => (
                         <div 
                           key={idx} 
                           onClick={() => selectLayer(layer.ref)}
                           className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                             selectedObj === layer.ref ? 'bg-orange-50 border-orange-200 shadow-sm' : 'bg-white border-slate-100 hover:border-slate-200'
                           }`}
                         >
                            <div className="flex items-center gap-3">
                               <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 text-[10px] font-bold uppercase">
                                  {layer.type.substring(0,2)}
                               </div>
                               <span className="text-xs font-bold text-slate-700 capitalize">{layer.type}</span>
                            </div>
                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity" style={{opacity: selectedObj === layer.ref ? 1 : 0}}>
                               <button onClick={(e) => { e.stopPropagation(); bringForward(layer.ref); }} className="p-1 hover:bg-white rounded" title="Bring Forward"><ChevronRight className="w-3.5 h-3.5 -rotate-90" /></button>
                               <button onClick={(e) => { e.stopPropagation(); sendBackward(layer.ref); }} className="p-1 hover:bg-white rounded" title="Send Backward"><ChevronRight className="w-3.5 h-3.5 rotate-90" /></button>
                               <button onClick={(e) => { e.stopPropagation(); deleteObj(layer.ref); }} className="p-1 hover:bg-red-50 text-red-500 rounded" title="Delete"><Trash2 className="w-3.5 h-3.5" /></button>
                            </div>
                         </div>
                      ))}
                   </div>
                </div>
              </div>
           </div>
        </Motion.aside>

      </div>

      {/* ── MOBILE BOTTOM: COLOR + SIZE + ACTIONS BAR ── */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/98 backdrop-blur-lg border-t border-slate-200 shadow-[0_-2px_20px_rgba(0,0,0,0.08)]">
        <div className="flex items-center gap-1.5 px-2 py-2 overflow-x-auto" style={{scrollbarWidth:'none'}}>
          
          {/* Color swatches – always visible */}
          {['#000000','#ef4444','#f97316','#eab308','#22c55e','#3b82f6','#a855f7','#ec4899','#ffffff','#64748b'].map(c => (
            <button
              key={c}
              onClick={() => { setBrushColor(c); if(selectedObj) updateObjColor({target:{value:c}}); }}
              className={`w-7 h-7 rounded-full shrink-0 transition-all active:scale-95 ${
                brushColor === c ? 'ring-2 ring-blue-500 ring-offset-1 scale-110' : 'ring-1 ring-slate-200'
              }`}
              style={{backgroundColor:c}}
            />
          ))}
          
          {/* Custom color picker */}
          <label className="w-7 h-7 rounded-full shrink-0 border-2 border-dashed border-slate-300 flex items-center justify-center cursor-pointer hover:border-blue-400 relative overflow-hidden" title="Custom color">
            <span className="text-slate-400 text-lg leading-none">+</span>
            <input type="color" value={brushColor} onChange={e => { setBrushColor(e.target.value); if(selectedObj) updateObjColor(e); }} className="opacity-0 absolute inset-0 w-full h-full cursor-pointer" />
          </label>

          <div className="w-px h-6 bg-slate-200 shrink-0 mx-0.5" />

          {/* Brush size slider */}
          <input
            type="range" min="1" max="80" value={brushSize}
            onChange={e => setBrushSize(parseInt(e.target.value))}
            className="w-24 accent-blue-500 shrink-0"
          />
          <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded-full shrink-0 min-w-[34px] text-center">{brushSize}px</span>

          <div className="w-px h-6 bg-slate-200 shrink-0 mx-0.5" />

          {/* Zoom */}
          <button onClick={() => handleZoom(0.85)} className="p-1 rounded-lg bg-slate-50 text-slate-500 shrink-0 active:scale-95"><ZoomOut className="w-4 h-4" /></button>
          <span className="text-[10px] font-bold text-slate-600 shrink-0 min-w-[32px] text-center">{Math.round(zoomLevel*100)}%</span>
          <button onClick={() => handleZoom(1.15)} className="p-1 rounded-lg bg-slate-50 text-slate-500 shrink-0 active:scale-95"><ZoomIn className="w-4 h-4" /></button>

          <div className="w-px h-6 bg-slate-200 shrink-0 mx-0.5" />

          {/* Share */}
          <button onClick={handleShare} className="p-1.5 rounded-lg bg-purple-50 text-purple-600 shrink-0 active:scale-95" title="Share"><Share2 className="w-4 h-4" /></button>

          {/* Grid toggle */}
          <button onClick={() => setShowGrid(!showGrid)} className={`p-1.5 rounded-lg shrink-0 active:scale-95 ${showGrid ? 'bg-blue-600 text-white' : 'bg-slate-50 text-slate-500'}`} title="Grid"><Square className="w-4 h-4" /></button>

          {/* Fullscreen */}
          <button onClick={toggleFullScreen} className="p-1.5 rounded-lg bg-slate-50 text-slate-500 shrink-0 active:scale-95" title="Fullscreen"><Maximize className="w-4 h-4" /></button>

        </div>
      </div>

      <AnimatePresence>
         {exportOpen && (
           <Motion.div 
             initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} 
             className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4"
           >
              <Motion.div 
                initial={{scale:0.9, y:20}} animate={{scale:1, y:0}} exit={{scale:0.9, y:20}}
                className="bg-white rounded-3xl p-8 shadow-2xl w-full max-w-sm relative origin-bottom"
              >
                 <button onClick={() => setExportOpen(false)} className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-full transition"><X className="w-5 h-5" /></button>
                 
                 <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-6 mx-auto">
                    <Download className="w-8 h-8" />
                 </div>
                 
                 <h2 className="text-2xl font-black text-center mb-2 text-slate-800">Export Artwork</h2>
                 <p className="text-sm text-slate-500 text-center mb-8">Save your masterpiece or print it directly.</p>
                 
                 <div className="flex flex-col gap-3">
                    <ExportBtn icon={ImageIcon} label="Download as PNG" subtitle="High quality image (transparent)" onClick={() => downloadImg('png')} color="bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white border-blue-200" />
                    <ExportBtn icon={ImageIcon} label="Download as JPG" subtitle="Standard image with background" onClick={() => downloadImg('jpeg')} color="bg-purple-50 text-purple-700 hover:bg-purple-600 hover:text-white border-purple-200" />
                    <ExportBtn icon={Download} label="Download as PDF" subtitle="High resolution document" onClick={downloadPdf} color="bg-rose-50 text-rose-700 hover:bg-rose-600 hover:text-white border-rose-200" />
                    <ExportBtn icon={Printer} label="Print Drawing" subtitle="Send to your printer" onClick={printCanvasImg} color="bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white border-emerald-200" />
                 </div>
                 
                 <button onClick={() => setExportOpen(false)} className="mt-6 w-full py-3 text-slate-500 font-bold hover:bg-slate-50 rounded-xl transition">Cancel</button>
              </Motion.div>
           </Motion.div>
         )}
      </AnimatePresence>

    </div>
  );
}

const TopBtn = ({ icon, tooltip, onClick, disabled }) => {
  const Comp = icon;
  return (
    <button 
      onClick={onClick}
      disabled={disabled}
      title={tooltip}
      className={`p-2.5 rounded-full transition-all ${disabled ? 'opacity-40 cursor-not-allowed text-slate-400' : 'text-slate-600 hover:bg-blue-50 hover:text-blue-600 hover:shadow-sm active:scale-95'}`}
    >
      <Comp className="w-5 h-5 lg:w-6 lg:h-6" />
    </button>
  );
};

const ExportBtn = ({ icon, label, subtitle, onClick, color }) => {
  const Comp = icon;
  return (
    <button onClick={onClick} className={`w-full flex items-center p-4 rounded-2xl border transition-all duration-300 group ${color}`}>
       <div className="p-3 bg-white/50 rounded-xl mr-4 group-hover:bg-white/20 transition-colors">
          <Comp className="w-6 h-6" />
       </div>
       <div className="text-left flex-1">
          <div className="font-bold text-sm">{label}</div>
          <div className="text-xs opacity-70 mt-0.5">{subtitle}</div>
       </div>
    </button>
  );
};
