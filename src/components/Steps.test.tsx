import { render, screen } from '@testing-library/react';
import { StepsIndicator } from './Steps';

describe('StepsIndicator Component', () => {
    it('renders all three steps', () => {
        render(<StepsIndicator stage="upload" />);

        expect(screen.getByText('Upload')).toBeInTheDocument();
        expect(screen.getByText('Signing')).toBeInTheDocument();
        expect(screen.getByText('View')).toBeInTheDocument();
    });

    it('highlights the Signing step when stage is "signing"', () => {
        render(<StepsIndicator stage="signing" />);

        const signingLabel = screen.getByText('Signing');
        // We check if the active class we defined in Tailwind is applied
        expect(signingLabel).toHaveClass('text-ink');
        expect(signingLabel).toHaveClass('font-bold');
    });
});