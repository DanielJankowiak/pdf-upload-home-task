import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, DownloadIcon, SpinnerIcon } from './icons';

function drawStamp(ctx: any, w: number, h: number, scale: number) {
    const sw = 160, sh = 72, x = w - sw - 12, y = h - sh - 12;
    ctx.save();
    ctx.globalAlpha = .08; ctx.fillStyle = '#2d7a4f'; ctx.fillRect(x - 4, y - 4, sw + 8, sh + 8);
    ctx.globalAlpha = .55; ctx.strokeStyle = '#2d7a4f'; ctx.lineWidth = 1.5; ctx.strokeRect(x - 4, y - 4, sw + 8, sh + 8);
    ctx.globalAlpha = 1;
    const fs = (n: number) => Math.max(n, Math.round(scale * n));
    ctx.fillStyle = '#2d7a4f';
    ctx.font = `bold ${fs(7)}px sans-serif`; ctx.fillText('✓ DIGITALLY SIGNED', x, y + 14);
    ctx.font = `${fs(6)}px sans-serif`; ctx.fillStyle = '#3a6b4f'; ctx.fillText('SignDoc Mock CA', x, y + 28);
    ctx.fillStyle = '#4a4a4a'; ctx.font = `${fs(5.5)}px sans-serif`;
    ctx.fillText(new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }), x, y + 42);
    ctx.fillText('Signature valid · SHA-256', x, y + 55);
    ctx.restore();
}

export function PDFViewer({ pdfData, isSigned = false, fileName = 'signed-document.pdf' }: any) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const wrapRef = useRef<HTMLDivElement>(null);
    const [doc, setDoc] = useState<any>(null);
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!pdfData) return;
        setLoading(true);
        const pdfjsLib = (window as any).pdfjsLib;
        const task = pdfjsLib.getDocument({ data: pdfData.slice(0) });
        task.promise.then((d: any) => { setDoc(d); setTotal(d.numPages); setPage(1); })
            .catch(() => setLoading(false));
        return () => task.destroy?.();
    }, [pdfData]);

    useEffect(() => {
        if (!doc || !canvasRef.current) return;
        setLoading(true);
        doc.getPage(page).then((pg: any) => {
            const cw = wrapRef.current?.offsetWidth ?? 340;
            const base = pg.getViewport({ scale: 1 });
            const scale = cw / base.width;
            const vp = pg.getViewport({ scale });
            const canvas = canvasRef.current!;
            const ctx = canvas.getContext('2d');
            canvas.width = vp.width; canvas.height = vp.height;
            return pg.render({ canvasContext: ctx, viewport: vp }).promise.then(() => {
                if (isSigned) drawStamp(ctx, vp.width, vp.height, scale);
                setLoading(false);
            });
        }).catch(() => setLoading(false));
    }, [doc, page, isSigned]);

    const download = () => {
        const url = URL.createObjectURL(new Blob([pdfData], { type: 'application/pdf' }));
        Object.assign(document.createElement('a'), { href: url, download: fileName }).click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="w-full pt-2" ref={wrapRef}>
            <div className="bg-[#525659] rounded-lg overflow-hidden relative min-h-[300px] flex items-start justify-center shadow-inner">
                {loading && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-[#aaa] gap-3 bg-[#525659]">
                        <SpinnerIcon className="w-8 h-8 animate-spin-slow" />
                        <span className="text-[13px] text-[#bbb]">Rendering page…</span>
                    </div>
                )}
                <canvas
                    ref={canvasRef}
                    className={`max-w-full block ${loading ? 'opacity-0' : 'opacity-100 transition-opacity duration-300'}`}
                    style={{ width: '100%' }}
                />
            </div>

            {total > 0 && (
                <div className="flex items-center justify-between pt-4 pb-1">
                    <div className="flex items-center gap-2.5">
                        <button
                            type="button"
                            className="w-8 h-8 rounded-md border border-surface bg-white flex items-center justify-center shadow-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-cream active:scale-95 text-ink transition-all"
                            aria-label="Previous page"
                            onClick={() => setPage(p => p - 1)}
                            disabled={page <= 1}
                        >
                            <ChevronLeftIcon className="w-4 h-4" />
                        </button>
                        <span className="text-[13px] text-ink-soft font-medium min-w-[36px] text-center">
                            {page} / {total}
                        </span>
                        <button
                            type="button"
                            className="w-8 h-8 rounded-md border border-surface bg-white flex items-center justify-center shadow-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-cream active:scale-95 text-ink transition-all"
                            aria-label="Next page"
                            onClick={() => setPage(p => p + 1)}
                            disabled={page >= total}
                        >
                            <ChevronRightIcon className="w-4 h-4" />
                        </button>
                    </div>
                    <button
                        type="button"
                        className="inline-flex items-center gap-1.5 bg-success text-white px-3.5 py-2 rounded-md text-[13px] font-semibold transition-transform active:scale-95"
                        onClick={download}
                    >
                        <DownloadIcon className="w-4 h-4" /> Save PDF
                    </button>
                </div>
            )}
        </div>
    );
}