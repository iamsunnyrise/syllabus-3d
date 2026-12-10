import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Code2,
  Download,
  Maximize2,
  Minimize2,
  Palette,
  ZoomIn,
  ZoomOut,
  X,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { TopicHtmlNoteAttachment } from '../../types/syllabus';
import { getHtmlNoteFromStorage } from '../../utils/htmlNotesStorage';
import { buildSandboxedHtmlDocument, HtmlReaderTheme } from '../../utils/htmlSanitizer';
import { soundManager } from '../../utils/soundEffects';
import { useTheme } from '../../context/ThemeContext';

interface InAppHtmlReaderModalProps {
  isOpen: boolean;
  onClose: () => void;
  topicName: string;
  subjectName?: string;
  chapterName?: string;
  notesList: TopicHtmlNoteAttachment[];
  initialNoteId: string;
}

const THEME_OPTIONS: { id: HtmlReaderTheme; label: string }[] = [
  { id: 'original', label: 'Original' },
  { id: 'light', label: 'White & Orange' },
  { id: 'cream', label: 'Cream' },
  { id: 'dark', label: 'Dark' }
];

export const InAppHtmlReaderModal: React.FC<InAppHtmlReaderModalProps> = ({
  isOpen,
  onClose,
  topicName,
  subjectName,
  chapterName,
  notesList,
  initialNoteId
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { isDark, theme: appTheme } = useTheme();
  const isWarmCream = appTheme === 'warm-cream';

  const [activeNoteId, setActiveNoteId] = useState<string>(initialNoteId);
  const [rawHtml, setRawHtml] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [readerTheme, setReaderTheme] = useState<HtmlReaderTheme>('original');
  const [zoomPercent, setZoomPercent] = useState<number>(100);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const activeNote = useMemo(
    () => notesList.find((n) => n.id === activeNoteId) || notesList[0],
    [notesList, activeNoteId]
  );

  useEffect(() => {
    setActiveNoteId(initialNoteId);
  }, [initialNoteId]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open && typeof dialog.showModal === 'function') {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(document.fullscreenElement === dialogRef.current);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  useEffect(() => {
    let cancelled = false;

    const loadContent = async () => {
      if (!activeNote) {
        setRawHtml('');
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setLoadError(null);

      try {
        const key = activeNote.storageKey || activeNote.id;
        let html = await getHtmlNoteFromStorage(key);
        if (!html && activeNote.inlineHtml) {
          html = activeNote.inlineHtml;
        }
        if (cancelled) return;

        if (html !== null) {
          setRawHtml(html);
        } else {
          setLoadError('HTML note content could not be found in local storage.');
          setRawHtml('');
        }
      } catch {
        if (!cancelled) {
          if (activeNote.inlineHtml) {
            setRawHtml(activeNote.inlineHtml);
          } else {
            setLoadError('Unable to load HTML note from storage.');
          }
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    loadContent();
    return () => {
      cancelled = true;
    };
  }, [activeNote]);

  const sandboxedSrcDoc = useMemo(() => {
    if (!rawHtml) return '';
    return buildSandboxedHtmlDocument(rawHtml, {
      theme: readerTheme,
      zoomPercent,
      title: activeNote?.title || topicName
    });
  }, [rawHtml, readerTheme, zoomPercent, activeNote?.title, topicName]);

  const handleClose = () => {
    soundManager.playClick();
    if (document.fullscreenElement === dialogRef.current) {
      document.exitFullscreen?.().catch(() => {});
    }
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.returnValue = '';
      dialog.close();
    }
    onClose();
  };

  const handleDialogClose = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = '';
    }
    onClose();
  };

  const handleToggleFullscreen = async () => {
    soundManager.playClick();
    const dialog = dialogRef.current;
    if (!dialog) return;
    try {
      if (document.fullscreenElement === dialog) {
        await document.exitFullscreen?.();
      } else {
        await dialog.requestFullscreen?.();
      }
    } catch {
      // Ignore fullscreen rejection when unsupported
    }
  };

  const handleDownload = () => {
    if (!rawHtml || !activeNote) return;
    soundManager.playCompleteChime();
    const fileName = activeNote.fileName?.toLowerCase().endsWith('.htm') || activeNote.fileName?.toLowerCase().endsWith('.html')
      ? activeNote.fileName
      : `${activeNote.title.replace(/[^\w\s-]/g, '').trim() || 'note'}.html`;
    const blob = new Blob([rawHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };

  const formatSize = (bytes?: number) => {
    if (!bytes) return 'HTML';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="html-reader-dialog-title"
      onClose={handleDialogClose}
      className={`html-reader-dialog m-auto w-[96vw] h-[94vh] max-w-[1440px] rounded-2xl sm:rounded-3xl p-0 border overflow-hidden shadow-2xl ${
        isDark
          ? 'bg-[#0B0E17] border-white/15 text-slate-100'
          : isWarmCream
            ? 'bg-[#FFFDF8] border-[#E2D1B3] text-[#38370D]'
            : 'bg-white border-orange-200/90 text-stone-900'
      }`}
    >
      {/* Top Reader Control Bar */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2.5 px-3 sm:px-5 py-2.5 sm:py-3 border-b shrink-0 ${
          isDark
            ? 'bg-[#121626] border-white/10'
            : isWarmCream
              ? 'bg-[#FAF0DC]/80 border-[#E2D1B3]'
              : 'bg-gradient-to-r from-white via-[#FFFBF7] to-[#FFF4E8] border-orange-200/80'
        }`}
      >
        {/* Left: Back + Title + Context */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
          <button
            type="button"
            autoFocus
            onClick={handleClose}
            className={`h-9 px-3 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all active:scale-95 shrink-0 ${
              isDark
                ? 'bg-white/[0.06] hover:bg-white/[0.12] border-white/10 text-slate-200'
                : isWarmCream
                  ? 'bg-[#FFFDF8] hover:bg-[#F3E5CF] border-[#E2D1B3] text-[#38370D]'
                  : 'bg-white hover:bg-orange-50 border-orange-200 text-stone-800 hover:text-orange-800'
            }`}
            aria-label="Close HTML Note Viewer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back</span>
          </button>

          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 text-white flex items-center justify-center shrink-0 shadow-xs">
            <Code2 className="w-4 h-4 stroke-[2.3]" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h1
                id="html-reader-dialog-title"
                className="text-sm sm:text-base font-black font-sans truncate tracking-tight"
              >
                {activeNote?.title || 'HTML Study Note'}
              </h1>
              {activeNote && (
                <span className="hidden md:inline-flex px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-orange-500/15 text-orange-700 dark:text-orange-300 border border-orange-500/25 shrink-0">
                  {formatSize(activeNote.fileSize)}
                </span>
              )}
            </div>
            <p className="text-[11px] font-sans text-stone-500 dark:text-slate-400 truncate">
              {[subjectName, chapterName, topicName].filter(Boolean).join(' • ')}
            </p>
          </div>
        </div>

        {/* Right: Switcher, Theme, Zoom, Download, Fullscreen, Close */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap justify-end">
          {notesList.length > 1 && (
            <select
              aria-label="Switch HTML note"
              value={activeNote?.id || ''}
              onChange={(e) => {
                soundManager.playClick();
                setActiveNoteId(e.target.value);
              }}
              className={`h-8 px-2.5 rounded-xl text-xs font-semibold border focus:outline-none cursor-pointer max-w-[160px] ${
                isDark
                  ? 'bg-[#191F33] border-white/15 text-slate-100'
                  : 'bg-white border-orange-200 text-stone-800'
              }`}
            >
              {notesList.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.title}
                </option>
              ))}
            </select>
          )}

          {/* Reader Theme Selector */}
          <div
            className={`flex items-center gap-0.5 p-0.5 rounded-xl border ${
              isDark ? 'bg-white/[0.04] border-white/10' : 'bg-orange-50/70 border-orange-200/80'
            }`}
            title="Reader display theme"
          >
            <Palette className="w-3.5 h-3.5 mx-1.5 text-orange-600 dark:text-orange-400 hidden sm:block" />
            {THEME_OPTIONS.map((opt) => {
              const active = readerTheme === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    setReaderTheme(opt.id);
                  }}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#CC4309] to-[#B83908] text-white shadow-2xs'
                      : isDark
                        ? 'text-slate-300 hover:bg-white/10'
                        : 'text-stone-600 hover:text-orange-800 hover:bg-white'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Font Zoom Controls */}
          <div
            className={`hidden sm:flex items-center gap-1 px-1.5 h-8 rounded-xl border ${
              isDark ? 'bg-white/[0.04] border-white/10' : 'bg-white border-orange-200/80'
            }`}
          >
            <button
              type="button"
              onClick={() => setZoomPercent((z) => Math.max(70, z - 10))}
              className="p-1 rounded-lg hover:bg-orange-100/70 dark:hover:bg-white/10 cursor-pointer"
              title="Decrease text scale"
              aria-label="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoomPercent(100)}
              className="text-[11px] font-mono font-bold px-1 cursor-pointer tabular-nums"
              title="Reset zoom to 100%"
            >
              {zoomPercent}%
            </button>
            <button
              type="button"
              onClick={() => setZoomPercent((z) => Math.min(180, z + 10))}
              className="p-1 rounded-lg hover:bg-orange-100/70 dark:hover:bg-white/10 cursor-pointer"
              title="Increase text scale"
              aria-label="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleDownload}
            disabled={!rawHtml}
            className={`h-8 px-2.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-40 transition-all ${
              isDark
                ? 'bg-white/[0.06] hover:bg-white/[0.12] border-white/10 text-slate-200'
                : 'bg-white hover:bg-orange-50 border-orange-200 text-stone-700 hover:text-orange-800'
            }`}
            title="Download HTML file"
            aria-label="Download HTML file"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Download</span>
          </button>

          <button
            type="button"
            onClick={handleToggleFullscreen}
            className={`h-8 w-8 rounded-xl border flex items-center justify-center cursor-pointer transition-all ${
              isDark
                ? 'bg-white/[0.06] hover:bg-white/[0.12] border-white/10 text-slate-200'
                : 'bg-white hover:bg-orange-50 border-orange-200 text-stone-700 hover:text-orange-800'
            }`}
            title={isFullscreen ? 'Exit Full Screen' : 'Full Screen Reader'}
            aria-label={isFullscreen ? 'Exit full screen' : 'Enter full screen'}
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={handleClose}
            className={`h-8 w-8 rounded-xl border flex items-center justify-center cursor-pointer transition-all ${
              isDark
                ? 'bg-white/[0.06] hover:bg-rose-500/20 border-white/10 text-slate-300 hover:text-rose-300'
                : 'bg-white hover:bg-rose-50 border-orange-200 text-stone-500 hover:text-rose-600'
            }`}
            title="Close (Esc)"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Sandboxed In-App HTML Render Viewport */}
      <div className="flex-1 min-h-0 relative bg-white dark:bg-[#0B0E17]">
        {isLoading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-stone-500 dark:text-slate-400">
            <Loader2 className="w-7 h-7 animate-spin text-orange-600" />
            <p className="text-xs font-semibold font-sans">Rendering HTML note safely inside viewer…</p>
          </div>
        ) : loadError ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-600 flex items-center justify-center">
              <AlertCircle className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-stone-800 dark:text-slate-200">{loadError}</p>
          </div>
        ) : (
          <iframe
            key={`${activeNote?.id}-${readerTheme}-${zoomPercent}`}
            srcDoc={sandboxedSrcDoc}
            sandbox=""
            title={activeNote?.title || `${topicName} HTML Note`}
            className="w-full h-full border-0 block bg-white"
          />
        )}
      </div>
    </dialog>
  );
};
