import { SpinnerIcon, CheckIcon } from './icons';
import { SIGNING_STEPS } from '../utils/serverMock';

export function SigningProgress({ currentStep, progress }: { currentStep: number, progress: number }) {
    const getState = (i: number) => (i < currentStep ? 'done' : i === currentStep ? 'active' : 'pending');

    return (
        <div className="flex flex-col items-center text-center py-6 sm:py-8">
            <div className="text-accent mb-6 animate-spin-slow">
                <SpinnerIcon className="w-16 h-16" />
            </div>

            <h2 className="font-serif text-[24px] text-ink mb-2">Signing in progress</h2>
            <p className="text-[13px] text-ink-muted leading-[1.6]">
                Please wait while we securely<br />sign your document.
            </p>

            {/* Progress Bar */}
            <div className="w-full h-[4px] bg-cream-dark rounded-full mt-8 overflow-hidden" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
                <div
                    className="h-full bg-accent rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${progress}%` }}
                />
            </div>

            {/* Steps List */}
            <ol className="mt-6 w-full flex flex-col gap-2 text-left" aria-label="Signing steps">
                {SIGNING_STEPS.map((s, i) => {
                    const st = getState(i);
                    return (
                        <li
                            key={s.label}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] transition-colors duration-300 
                ${st === 'active' ? 'text-ink bg-cream font-medium' : st === 'done' ? 'text-success' : 'text-ink-muted'}`}
                        >
                            <span className="w-4 h-4 shrink-0 flex items-center justify-center">
                                {st === 'done' && <CheckIcon className="w-full h-full" />}
                                {st === 'active' && <SpinnerIcon className="w-full h-full animate-spin-slow text-ink" />}
                                {st === 'pending' && <span className="w-2.5 h-2.5 bg-cream-dark rounded-full" />}
                            </span>
                            {s.label}
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}