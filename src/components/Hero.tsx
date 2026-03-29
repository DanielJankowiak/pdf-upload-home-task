export function Hero() {
    return (
        <div className="px-6 md:px-8 pt-8 md:pt-10">
            <p className="text-[11px] md:text-[12px] font-semibold tracking-[0.12em] uppercase text-accent mb-2 md:mb-3">
                Digital Signature
            </p>
            <h1 className="font-serif text-[36px] sm:text-[40px] md:text-[52px] leading-[1.15] md:leading-[1.1] text-ink tracking-[-0.02em] mb-3 md:mb-4 transition-all">
                Sign your<br />documents fast.
            </h1>
            <p className="text-[14px] md:text-[16px] text-ink-soft leading-[1.6] font-light pe-4 md:pe-12 transition-all">
                Upload a PDF, we sign it instantly and return a certified copy to your device.
            </p>
        </div>
    );
}