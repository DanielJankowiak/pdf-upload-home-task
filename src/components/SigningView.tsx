import { CheckIcon, ShieldCheckIcon, RotateCCWIcon } from './icons';
import { PDFViewer } from './PDFViewer';

export function SignedView({ signedBytes, fileName, onReset }: any) {
    const date = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

    return (
        <div className="flex flex-col">
            <div className="flex items-center justify-between pb-4">
                <span className="text-[13px] font-semibold text-ink-muted tracking-[0.06em] uppercase">
                    Signed document
                </span>
                <div className="inline-flex items-center gap-1.5 bg-success-light text-success border border-success-border px-3 py-1 rounded-full text-[12px] font-semibold tracking-wide">
                    <CheckIcon className="w-[13px] h-[13px]" /> Verified
                </div>
            </div>

            <div className="h-px bg-surface -mx-4 sm:-mx-5 mb-4" />

            <div className="bg-success-light border border-success-border rounded-[10px] p-3.5 flex gap-3 mb-2">
                <span className="text-success shrink-0 mt-[2px]">
                    <ShieldCheckIcon className="w-[18px] h-[18px]" />
                </span>
                <div className="text-[12px] text-success leading-[1.5]">
                    <strong className="font-semibold block text-[13px] mb-0.5 text-[#1b4d31]">
                        Digital Signature Applied
                    </strong>
                    Signed by SignDoc Mock CA · {date} · SHA-256 encrypted
                </div>
            </div>

            <PDFViewer pdfData={signedBytes} isSigned fileName={`signed-${fileName}`} />

            <button
                type="button"
                className="mt-6 flex items-center justify-center w-full gap-2 py-3 rounded-[10px] border border-surface bg-transparent text-ink-soft text-[14px] font-medium transition-all hover:bg-cream hover:text-ink active:scale-[0.98]"
                onClick={onReset}
            >
                <RotateCCWIcon className="w-4 h-4" /> Sign another document
            </button>
        </div>
    );
}