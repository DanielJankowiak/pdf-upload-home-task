export const SIGNING_STEPS = [
    { label: 'Uploading document…', duration: 700 },
    { label: 'Verifying integrity…', duration: 600 },
    { label: 'Applying digital signature…', duration: 900 },
    { label: 'Embedding certificate…', duration: 500 },
    { label: 'Finalising…', duration: 400 },
];

export async function mockSignPDF(pdfBytes: any, onProgress: any) {
    const total = SIGNING_STEPS.reduce((s, x) => s + x.duration, 0);
    let elapsed = 0;
    for (let i = 0; i < SIGNING_STEPS.length; i++) {
        onProgress(i, SIGNING_STEPS[i].label, Math.round((elapsed / total) * 100));
        await new Promise(r => setTimeout(r, SIGNING_STEPS[i].duration));
        elapsed += SIGNING_STEPS[i].duration;
    }
    onProgress(SIGNING_STEPS.length, 'Done', 100);
    return pdfBytes;
}