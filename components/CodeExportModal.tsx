import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import { generateExtractedJson, generateStandaloneHtml } from '../utils/htmlExporter';

interface CodeExportModalProps {
  open: boolean;
  onClose: () => void;
}

export function CodeExportModal({ open, onClose }: CodeExportModalProps) {
  const [activeTab, setActiveTab] = useState<'html' | 'json'>('html');
  const [copied, setCopied] = useState(false);

  const htmlCode = useMemo(() => generateStandaloneHtml(), []);
  const jsonCode = useMemo(() => generateExtractedJson(), []);

  const currentCode = activeTab === 'html' ? htmlCode : jsonCode;
  const filename = activeTab === 'html' ? 'vassily-tchernov-portfolio.html' : 'wix-extracted-content.json';

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  const handleDownload = () => {
    const blob = new Blob([currentCode], {
      type: activeTab === 'html' ? 'text/html;charset=utf-8' : 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D101D]/80 backdrop-blur-sm p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="code-export-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[88vh] bg-[#FFFDFC] rounded-2xl border border-[#DCDEE9] shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#DCDEE9] bg-[#F8F8FC] flex items-center justify-between gap-4">
          <div>
            <h2 id="code-export-title" className="font-display text-xl font-semibold text-[#1A1C2A]">
              Extracted Website Source Code
            </h2>
            <p className="text-xs text-[#4A5073] mt-0.5">
              Clean, framework-free HTML/CSS/JS rebuild and full extracted Wix content manifest.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DCDEE9] bg-white text-[#1A1C2A] hover:bg-[#EEF0F7]"
            aria-label="Close code export dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-3 border-b border-[#DCDEE9] flex flex-wrap items-center justify-between gap-3 bg-white">
          <div className="inline-flex items-center gap-1 p-1 bg-[#EEF0F7] rounded-lg">
            <button
              type="button"
              onClick={() => setActiveTab('html')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                activeTab === 'html' ? 'bg-white text-[#1A1C2A] shadow-sm' : 'text-[#4A5073] hover:text-[#1A1C2A]'
              }`}
            >
              Standalone HTML / CSS / JS
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('json')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                activeTab === 'json' ? 'bg-white text-[#1A1C2A] shadow-sm' : 'text-[#4A5073] hover:text-[#1A1C2A]'
              }`}
            >
              Extracted Content & Media JSON
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-[#DCDEE9] text-[#1A1C2A] hover:bg-[#EEF0F7] transition-colors whitespace-nowrap"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Code'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-[#1044FA] text-white hover:bg-[#0D36C9] transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download {activeTab === 'html' ? '.html' : '.json'}</span>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-[#0E111E] p-5">
          <pre className="font-mono text-xs leading-relaxed text-[#DCDEE9] whitespace-pre-wrap break-words">
            <code>{currentCode}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
