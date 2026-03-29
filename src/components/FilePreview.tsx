import { FileIcon, XIcon, PenIcon } from './icons';

function formatBytes(b: number) {
    if (b < 1024) return `${b} B`;
    if (b < 1048576) return `${(b / 1024).toFixed(1)} KB`;
    return `${(b / 1048576).toFixed(1)} MB`;
}

export function FilePreview({ file, canSign, onRemove, onSign }: any) {
    return (
        <>
            <div className="flex items-center justify-between pb-3">
                <span className="text-[13px] font-semibold text-ink-muted tracking-[0.06em] uppercase">
                    Selected file
                </span>
            </div>

            <div className="flex items-center gap-3.5 p-3.5 bg-cream rounded-[12px] border border-surface mb-4">
                <div className="w-11 h-11 bg-accent-light rounded-[10px] flex items-center justify-center shrink-0 text-accent">
                    <FileIcon className="w-[22px] h-[22px]" />
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-[14px] font-semibold text-ink whitespace-nowrap overflow-hidden text-ellipsis" title={file.name}>
                        {file.name}
                    </p>
                    <p className="text-[12px] text-ink-muted mt-0.5">
                        {formatBytes(file.size)}
                    </p>
                </div>
                <button
                    type="button"
                    className="w-8 h-8 rounded-full border border-surface bg-white flex items-center justify-center shrink-0 transition-colors hover:border-accent active:bg-accent-light active:border-accent text-ink-muted hover:text-ink"
                    aria-label="Remove file"
                    onClick={onRemove}
                >
                    <XIcon className="w-3.5 h-3.5" />
                </button>
            </div>

            {/* Full-width Divider */}
            <div className="h-px bg-surface -mx-4 sm:-mx-5 mb-4" />

            <button
                type="button"
                className="w-full py-3.5 bg-ink text-white rounded-[12px] text-[15px] font-semibold flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={onSign}
                disabled={!canSign}
            >
                <PenIcon className="w-[18px] h-[18px]" /> Sign Document
            </button>
        </>
    );
}