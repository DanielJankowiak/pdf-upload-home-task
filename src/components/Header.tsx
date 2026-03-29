import { ShieldCheckIcon } from './icons';

export function Header() {
    return (
        <header className="px-6 md:px-8 pt-6 flex items-center justify-between">
            <div className="flex items-center gap-2.5 md:gap-3">
                <div className="w-9 h-9 md:w-10 md:h-10 bg-accent rounded-[9px] flex items-center justify-center shadow-sm shrink-0 text-white transition-all">
                    <ShieldCheckIcon />
                </div>
                <span className="font-serif text-xl md:text-2xl text-ink tracking-tight transition-all">
                    Sign<span className="text-accent">Doc</span>
                </span>
            </div>
            <span className="text-[10px] md:text-[11px] font-semibold tracking-widest uppercase text-ink-muted bg-transparent border border-surface px-3 py-1 rounded-full">
                Secure
            </span>
        </header>
    );
}