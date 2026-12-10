import React, { useState, useRef } from 'react';
import {
  FileCode2,
  Code2,
  Upload,
  Eye,
  Trash2,
  Download,
  Clock,
  Check,
  AlertCircle,
  Edit2,
  X
} from 'lucide-react';
import { TopicHtmlNoteAttachment } from '../../types/syllabus';
import {
  saveHtmlNoteToStorage,
  getHtmlNoteFromStorage,
  deleteHtmlNoteFromStorage
} from '../../utils/htmlNotesStorage';
import { extractHtmlTitle, extractSafeTextPreview } from '../../utils/htmlSanitizer';
import { soundManager } from '../../utils/soundEffects';
import { InAppHtmlReaderModal } from './InAppHtmlReaderModal';

interface TopicHtmlNotesSectionProps {
  topicId: string;
  topicName: string;
  subjectName?: string;
  chapterName?: string;
  htmlNotes?: TopicHtmlNoteAttachment[];
  onAddHtmlNote: (note: TopicHtmlNoteAttachment) => void;
  onDeleteHtmlNote: (noteId: string) => void;
  onUpdateHtmlNoteTitle?: (noteId: string, newTitle: string) => void;
}

const INLINE_CACHE_LIMIT_BYTES = 100 * 1024;

function formatHtmlSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return 'HTML Document';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function isHtmlFile(file: File): boolean {
  const lower = file.name.toLowerCase();
  return (
    file.type === 'text/html' ||
    lower.endsWith('.html') ||
    lower.endsWith('.htm')
  );
}

export const TopicHtmlNotesSection: React.FC<TopicHtmlNotesSectionProps> = ({
  topicName,
  subjectName,
  chapterName,
  htmlNotes = [],
  onAddHtmlNote,
  onDeleteHtmlNote,
  onUpdateHtmlNoteTitle
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [showPasteForm, setShowPasteForm] = useState(false);
  const [pasteTitle, setPasteTitle] = useState('');
  const [pasteHtml, setPasteHtml] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);
  const [viewingNoteId, setViewingNoteId] = useState<string | null>(null);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const showTempSuccess = (msg: string) => {
    setSuccessNotice(msg);
    setTimeout(() => setSuccessNotice(null), 3200);
  };

  const showTempError = (msg: string) => {
    setErrorMessage(msg);
    setTimeout(() => setErrorMessage(null), 3500);
  };

  const persistHtmlNote = async (
    rawContent: string,
    title: string,
    fileName: string,
    sourceType: 'file' | 'pasted'
  ) => {
    const id = `html_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const byteSize = typeof Blob !== 'undefined'
      ? new Blob([rawContent], { type: 'text/html' }).size
      : rawContent.length;

    let savedInIndexedDb = false;
    try {
      await saveHtmlNoteToStorage(id, rawContent, fileName);
      savedInIndexedDb = true;
    } catch (err) {
      console.warn('IndexedDB unavailable for HTML note, using inline fallback:', err);
    }

    const attachment: TopicHtmlNoteAttachment = {
      id,
      title,
      fileName,
      fileSize: byteSize,
      addedAt: new Date().toISOString(),
      storageKey: savedInIndexedDb ? id : undefined,
      sourceType,
      previewText: extractSafeTextPreview(rawContent),
      inlineHtml: (!savedInIndexedDb || byteSize <= INLINE_CACHE_LIMIT_BYTES) ? rawContent : undefined
    };

    onAddHtmlNote(attachment);
  };

  const processFiles = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList);
    if (files.length === 0) return;

    const validFiles = files.filter(isHtmlFile);
    if (validFiles.length === 0) {
      showTempError('Please select valid HTML files (.html or .htm).');
      return;
    }

    try {
      setIsUploading(true);
      let addedCount = 0;

      for (const file of validFiles) {
        const rawContent = await file.text();
        if (!rawContent.trim()) continue;
        const cleanFileTitle = file.name.replace(/\.(html|htm)$/i, '').trim() || extractHtmlTitle(rawContent) || `${topicName} HTML Note`;
        await persistHtmlNote(rawContent, cleanFileTitle, file.name, 'file');
        addedCount++;
      }

      if (addedCount > 0) {
        soundManager.playCompleteChime();
        showTempSuccess(
          addedCount === 1
            ? `Added "${validFiles[0].name}" to HTML notes!`
            : `Added ${addedCount} HTML notes to topic!`
        );
      } else {
        showTempError('Selected HTML file was empty.');
      }
    } catch (err) {
      console.error('Failed to process HTML files:', err);
      showTempError('Failed to save HTML note. Please try again.');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      processFiles(e.target.files);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    if (e.dataTransfer.files?.length) {
      processFiles(e.dataTransfer.files);
    }
  };

  const handleSavePastedHtml = async (e: React.FormEvent) => {
    e.preventDefault();
    const raw = pasteHtml.trim();
    if (!raw) return;

    try {
      setIsUploading(true);
      const inferredTitle = pasteTitle.trim() || extractHtmlTitle(raw) || `${topicName} HTML Note`;
      const slug = inferredTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'note';
      await persistHtmlNote(raw, inferredTitle, `${slug}.html`, 'pasted');
      soundManager.playCompleteChime();
      setPasteTitle('');
      setPasteHtml('');
      setShowPasteForm(false);
      showTempSuccess(`Saved HTML note "${inferredTitle}"!`);
    } catch {
      showTempError('Could not save pasted HTML note.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDownload = async (note: TopicHtmlNoteAttachment) => {
    soundManager.playCompleteChime();
    let html = note.storageKey ? await getHtmlNoteFromStorage(note.storageKey) : null;
    if (!html && note.inlineHtml) {
      html = note.inlineHtml;
    }

    if (!html) {
      showTempError('HTML note content not found in local storage.');
      return;
    }

    const fileName = note.fileName?.toLowerCase().endsWith('.htm') || note.fileName?.toLowerCase().endsWith('.html')
      ? note.fileName
      : `${note.title}.html`;
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };

  const handleDelete = async (note: TopicHtmlNoteAttachment) => {
    soundManager.playClick();
    if (note.storageKey || note.id) {
      await deleteHtmlNoteFromStorage(note.storageKey || note.id);
    }
    onDeleteHtmlNote(note.id);
  };

  const commitRename = (noteId: string) => {
    const trimmed = editingTitle.trim();
    if (trimmed && onUpdateHtmlNoteTitle) {
      onUpdateHtmlNoteTitle(noteId, trimmed);
      soundManager.playClick();
    }
    setEditingNoteId(null);
    setEditingTitle('');
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragOver(true);
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDrop}
      className={`rounded-2xl sm:rounded-3xl bg-white dark:bg-[#181822] border transition-colors shadow-xs overflow-hidden ${
        isDragOver
          ? 'border-orange-500 ring-2 ring-orange-500/25'
          : 'border-orange-200/80 dark:border-white/[0.08]'
      }`}
    >
      {/* Top Orange-Amber Accent Gradient */}
      <div className="h-1 w-full bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 opacity-90" />

      <div className="p-4 sm:p-5 space-y-4">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3.5 border-b border-orange-100/80 dark:border-white/[0.06]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/25 flex items-center justify-center shrink-0 shadow-xs">
              <FileCode2 className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm sm:text-base font-bold font-sans text-stone-900 dark:text-slate-100 tracking-tight">
                  HTML Notes &amp; Web Sheets
                </h4>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-bold tabular-nums bg-orange-500/10 text-orange-700 dark:text-orange-400 border border-orange-500/25">
                  {htmlNotes.length}
                </span>
              </div>
              <p className="text-[11px] font-sans text-stone-500 dark:text-slate-400">
                Upload .html files or paste HTML notes — opens right inside this website
              </p>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex items-center gap-1.5 sm:gap-2 w-full sm:w-auto shrink-0 flex-wrap">
            <input
              type="file"
              ref={fileInputRef}
              accept=".html,.htm,text/html"
              multiple
              onChange={handleFileChange}
              className="hidden"
            />

            <button
              type="button"
              disabled={isUploading}
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#CC4309] to-[#B83908] hover:from-[#DC4C0E] hover:to-[#C2410C] text-white text-xs font-bold shadow-xs shadow-orange-600/25 transition-all cursor-pointer disabled:opacity-50 active:scale-95 whitespace-nowrap"
            >
              <Upload className="w-3.5 h-3.5 shrink-0 stroke-[2.2]" />
              <span>{isUploading ? 'Saving...' : '+ Upload HTML'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowPasteForm((p) => !p)}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-50 hover:bg-orange-100 dark:bg-white/[0.06] dark:hover:bg-white/[0.1] text-orange-800 dark:text-orange-300 border border-orange-200/90 dark:border-white/[0.08] text-xs font-bold transition-all cursor-pointer active:scale-95 whitespace-nowrap"
              title="Paste raw HTML code as an in-app note"
            >
              <Code2 className="w-3.5 h-3.5 shrink-0" />
              <span>+ Paste HTML</span>
            </button>
          </div>
        </div>

        {/* Notifications */}
        {successNotice && (
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-semibold">
            <Check className="w-4 h-4 stroke-[3] shrink-0" />
            <span>{successNotice}</span>
          </div>
        )}

        {errorMessage && (
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-semibold">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Paste HTML Form */}
        {showPasteForm && (
          <form
            onSubmit={handleSavePastedHtml}
            className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-b from-orange-50/70 to-amber-50/40 dark:from-white/[0.03] dark:to-white/[0.02] border border-orange-200/90 dark:border-orange-500/30 space-y-3 animate-fade-in"
          >
            <div className="flex items-center justify-between pb-1.5 border-b border-orange-200/70 dark:border-white/10">
              <span className="text-xs font-bold text-orange-800 dark:text-orange-300 flex items-center gap-1.5 font-mono uppercase">
                <Code2 className="w-4 h-4" />
                <span>Paste HTML Note Content</span>
              </span>
              <button
                type="button"
                onClick={() => setShowPasteForm(false)}
                className="text-stone-400 hover:text-stone-700 dark:hover:text-white cursor-pointer p-1"
                aria-label="Close paste form"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div>
              <label className="block text-[10px] font-mono font-bold text-stone-500 dark:text-slate-400 uppercase mb-1">
                Note Title (Optional)
              </label>
              <input
                type="text"
                value={pasteTitle}
                onChange={(e) => setPasteTitle(e.target.value)}
                placeholder={`e.g. ${topicName} Quick Revision Sheet`}
                className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-orange-200 dark:border-white/15 text-xs font-medium text-stone-900 dark:text-white focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono font-bold text-stone-500 dark:text-slate-400 uppercase mb-1">
                HTML Markup <span className="text-rose-500">*</span>
              </label>
              <textarea
                value={pasteHtml}
                onChange={(e) => setPasteHtml(e.target.value)}
                rows={6}
                required
                placeholder="<h1>Formula Sheet</h1><p>Paste your complete HTML study page or snippet here...</p>"
                className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-orange-200 dark:border-white/15 text-xs font-mono text-stone-900 dark:text-slate-100 focus:outline-none focus:border-orange-500 resize-y"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowPasteForm(false)}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold text-stone-600 dark:text-slate-400 hover:bg-orange-100/70 dark:hover:bg-slate-800 cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isUploading}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#CC4309] to-[#B83908] hover:from-[#DC4C0E] hover:to-[#C2410C] text-white text-xs font-bold cursor-pointer active:scale-95 shadow-xs transition-all disabled:opacity-50"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Save HTML Note</span>
              </button>
            </div>
          </form>
        )}

        {/* Empty State or HTML Notes List */}
        {htmlNotes.length === 0 ? (
          <div className="py-8 px-4 text-center rounded-2xl bg-gradient-to-b from-orange-50/40 to-amber-50/20 dark:bg-none dark:bg-white/[0.02] border border-dashed border-orange-200/90 dark:border-white/[0.08] space-y-3">
            <div className="w-11 h-11 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20 flex items-center justify-center mx-auto shadow-xs">
              <FileCode2 className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div className="space-y-1 max-w-sm mx-auto">
              <h5 className="text-xs sm:text-sm font-bold font-sans text-stone-800 dark:text-slate-200">
                No HTML Notes Added Yet
              </h5>
              <p className="text-[11px] font-sans text-stone-500 dark:text-slate-400 leading-relaxed">
                Upload `.html` / `.htm` study sheets or paste HTML notes. Drag &amp; drop files here — they open directly inside this website.
              </p>
            </div>
            <div className="flex items-center justify-center gap-2 flex-wrap pt-1">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#CC4309] to-[#B83908] hover:from-[#DC4C0E] hover:to-[#C2410C] text-white text-xs font-bold cursor-pointer active:scale-95 shadow-xs"
              >
                + Select HTML File
              </button>
              <button
                type="button"
                onClick={() => setShowPasteForm(true)}
                className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-orange-50 dark:bg-white/[0.06] dark:hover:bg-white/[0.1] text-orange-800 dark:text-orange-300 border border-orange-200/90 dark:border-white/[0.1] text-xs font-bold cursor-pointer active:scale-95"
              >
                + Paste HTML Code
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-2.5">
            {htmlNotes.map((note) => {
              const isEditing = editingNoteId === note.id;

              return (
                <div
                  key={note.id}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-gradient-to-r from-white to-[#FFF9F2] hover:to-[#FFF2E4] dark:bg-none dark:bg-white/[0.03] dark:hover:bg-white/[0.06] border border-orange-200/80 hover:border-orange-400/70 dark:border-white/[0.08] dark:hover:border-white/20 transition-all duration-200 shadow-xs hover:shadow-sm gap-3"
                >
                  {/* Left: Icon, Title, Snippet, Metadata */}
                  <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-orange-500/12 dark:bg-orange-500/15 border border-orange-500/25 text-orange-700 dark:text-orange-400 flex flex-col items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
                      <Code2 className="w-5 h-5 stroke-[2.2]" />
                      <span className="text-[8px] font-black font-mono tracking-wider -mt-0.5 uppercase">HTML</span>
                    </div>

                    <div className="min-w-0 flex-1 space-y-1">
                      {isEditing ? (
                        <div className="flex items-center gap-1.5">
                          <input
                            type="text"
                            value={editingTitle}
                            onChange={(e) => setEditingTitle(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') commitRename(note.id);
                              if (e.key === 'Escape') setEditingNoteId(null);
                            }}
                            autoFocus
                            className="flex-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-orange-400 text-xs font-bold text-stone-900 dark:text-white focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => commitRename(note.id)}
                            className="p-1.5 rounded-lg bg-emerald-500 text-white cursor-pointer"
                            title="Save title"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <h5
                          onClick={() => {
                            soundManager.playClick();
                            setViewingNoteId(note.id);
                          }}
                          className="text-xs sm:text-sm font-bold font-sans text-stone-900 dark:text-slate-100 truncate group-hover:text-orange-700 dark:group-hover:text-orange-400 transition-colors cursor-pointer"
                          title={`Open "${note.title}" inside reader`}
                        >
                          {note.title}
                        </h5>
                      )}

                      {note.previewText && (
                        <p className="text-[11px] font-sans text-stone-500 dark:text-slate-400 line-clamp-1">
                          {note.previewText}
                        </p>
                      )}

                      <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] text-stone-500 dark:text-slate-400 font-mono flex-wrap">
                        <span className="px-2 py-0.5 rounded-md bg-orange-100/90 dark:bg-orange-500/15 text-[10px] sm:text-[11px] font-bold text-orange-800 dark:text-orange-300">
                          {formatHtmlSize(note.fileSize)}
                        </span>
                        <span className="px-1.5 py-0.5 rounded-md bg-white dark:bg-white/[0.06] border border-orange-200/70 dark:border-white/10 text-[10px] font-semibold">
                          {note.sourceType === 'pasted' ? 'Pasted' : 'HTML File'}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-orange-500/80 dark:text-slate-400" />
                          <span>{new Date(note.addedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center gap-1.5 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-orange-100 dark:border-white/[0.08] justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        soundManager.playClick();
                        setViewingNoteId(note.id);
                      }}
                      className="flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#CC4309] to-[#B83908] hover:from-[#DC4C0E] hover:to-[#C2410C] text-white text-xs font-bold transition-all cursor-pointer active:scale-95 shadow-xs shadow-orange-600/20"
                      title="Open HTML note inside website reader"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span className="font-sans">Open Note</span>
                    </button>

                    {onUpdateHtmlNoteTitle && !isEditing && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingNoteId(note.id);
                          setEditingTitle(note.title);
                        }}
                        className="p-2 rounded-xl text-stone-500 dark:text-slate-400 hover:text-orange-700 dark:hover:text-orange-300 hover:bg-orange-100/70 dark:hover:bg-white/[0.08] border border-transparent hover:border-orange-200 transition-all cursor-pointer active:scale-95"
                        title="Rename HTML note"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleDownload(note)}
                      className="p-2 rounded-xl text-stone-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-500/10 border border-transparent hover:border-emerald-500/20 transition-all cursor-pointer active:scale-95"
                      title="Download .html file"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(note)}
                      className="p-2 rounded-xl text-stone-400 hover:text-rose-600 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition-all cursor-pointer active:scale-95"
                      title="Remove HTML note"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* IN-APP SANDBOXED HTML NOTES READER */}
        {viewingNoteId && (
          <InAppHtmlReaderModal
            isOpen={Boolean(viewingNoteId)}
            onClose={() => setViewingNoteId(null)}
            topicName={topicName}
            subjectName={subjectName}
            chapterName={chapterName}
            notesList={htmlNotes}
            initialNoteId={viewingNoteId}
          />
        )}
      </div>
    </div>
  );
};
