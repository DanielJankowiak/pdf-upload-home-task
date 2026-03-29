import { useRef, useState } from 'react';
import { FilePlusIcon, UploadIcon } from './icons';

export function UploadZone({ onFile }: { onFile: (file: File) => void }) {
    const ref = useRef<HTMLInputElement>(null);
    const [drag, setDrag] = useState(false);

    return (
        <div
            role="button"
            tabIndex={0}
            className={`flex flex-col items-center text-center cursor-pointer transition-all duration-200 border-2 border-dashed rounded-[24px] bg-cream py-14 px-6 md:py-20 md:px-10 select-none
        ${drag ? 'border-accent bg-accent-light scale-[0.99]' : 'border-surface hover:border-surface/80'}`}
            onClick={() => ref.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => { e.preventDefault(); setDrag(false); const f = e.dataTransfer.files[0]; if (f) onFile(f); }}
        >
            <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-[16px] flex items-center justify-center mb-5 md:mb-6 shadow-sm border border-surface text-accent transition-all">
                <FilePlusIcon className="w-7 h-7 md:w-8 md:h-8" />
            </div>

            <h2 className="font-serif text-[20px] md:text-[24px] text-ink mb-2 transition-all">Choose a PDF file</h2>
            <p className="text-[13px] md:text-[15px] text-ink-muted leading-[1.6] mb-8 md:mb-10 font-light transition-all">
                Tap to browse from your device,<br className="md:hidden" /> or drop a file here
            </p>

            <button
                type="button"
                className="inline-flex items-center gap-2 bg-accent text-white px-6 py-3 md:px-8 md:py-3.5 rounded-xl text-[14px] md:text-[15px] font-semibold shadow-sm transition-transform active:scale-95 hover:bg-accent-dark"
                onClick={(e) => { e.stopPropagation(); ref.current?.click(); }}
            >
                <UploadIcon className="w-4 h-4 md:w-5 md:h-5" /> Browse Files
            </button>

            <p className="mt-5 text-[11px] md:text-[12px] text-ink-muted">PDF files only · Max 50 MB</p>

            <input
                ref={ref}
                type="file"
                aria-label="Upload PDF file input"
                accept="application/pdf"
                className="hidden"
                onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); }}
            />
        </div>
    );
}