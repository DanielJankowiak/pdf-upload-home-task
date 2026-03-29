import { Fragment } from 'react';
import { CheckIcon } from './icons';

const STEP_LABELS = ['Upload', 'Signing', 'View'];
const stageToIdx = (s: string) => (s === 'upload' ? 0 : s === 'signing' ? 1 : 2);

export function StepsIndicator({ stage }: { stage: string }) {
    const active = stageToIdx(stage);

    return (
        <nav className="flex items-center px-6 pt-8 pb-2" aria-label="Progress">
            {STEP_LABELS.map((label, i) => {
                const done = active > i;
                const isAct = active === i;

                return (
                    <Fragment key={label}>
                        {i > 0 && (
                            <div className={`flex-1 h-px max-w-[40px] md:max-w-[60px] mx-2 transition-colors duration-300 ${done ? 'bg-success' : 'bg-surface'}`} />
                        )}
                        <div className="flex items-center gap-2 flex-1">
                            <div
                                className={`w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center text-[11px] md:text-[12px] font-semibold shrink-0 transition-all duration-300 border-2 
                            ${isAct ? 'border-accent bg-accent text-white' : done ? 'border-success bg-success text-white' : 'border-surface text-ink-muted bg-cream'}`}
                            >
                                {done ? <CheckIcon className="w-4 h-4" /> : i + 1}
                            </div>
                            <span className={`text-[11px] md:text-[13px] tracking-wide transition-all ${isAct ? 'text-ink font-bold' : done ? 'text-success' : 'text-ink-muted'}`}>
                                {label}
                            </span>
                        </div>
                    </Fragment>
                );
            })}
        </nav>
    );
}