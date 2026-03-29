import { useState, useRef, useCallback } from 'react';
import { mockSignPDF } from '../utils/serverMock';

const INIT = { stage: 'upload', file: null, pdfBytes: null, signedBytes: null, signingStep: 0, signingLabel: '', signingProgress: 0 };

export function usePDFSigner() {
    const [s, set] = useState<any>(INIT);
    const bytesRef = useRef<any>(null);

    const handleFile = useCallback((file: any) => {
        if (file.type !== 'application/pdf') return;
        const reader = new FileReader();
        reader.onload = e => {
            const bytes = new Uint8Array(e.target?.result as ArrayBuffer);
            bytesRef.current = bytes;
            set((p: any) => ({ ...p, file, pdfBytes: bytes }));
        };
        reader.readAsArrayBuffer(file);
    }, []);

    const handleSign = useCallback(async () => {
        set((p: any) => ({ ...p, stage: 'signing' }));
        const signed = await mockSignPDF(
            bytesRef.current,
            (step: number, label: string, progress: number) => set((p: any) => ({ ...p, signingStep: step, signingLabel: label, signingProgress: progress }))
        );
        set((p: any) => ({ ...p, signedBytes: signed }));
        await new Promise(r => setTimeout(r, 400));
        set((p: any) => ({ ...p, stage: 'signed' }));
    }, []);

    const reset = useCallback(() => { bytesRef.current = null; set(INIT); }, []);

    return { ...s, handleFile, handleSign, reset };
}