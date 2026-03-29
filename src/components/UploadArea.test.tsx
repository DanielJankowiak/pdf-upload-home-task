import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { UploadZone } from './UploadArea';

describe('UploadZone Component', () => {
    it('renders the upload prompts correctly', () => {
        render(<UploadZone onFile={vi.fn()} />); // vi.fn() is the Vitest equivalent of jest.fn()

        expect(screen.getByText('Choose a PDF file')).toBeInTheDocument();
        expect(screen.getByText(/Browse Files/i)).toBeInTheDocument();
    });

    it('triggers the onFile callback when a valid PDF is selected', async () => {
        const mockOnFile = vi.fn();
        render(<UploadZone onFile={mockOnFile} />);

        const input = screen.getByLabelText('Upload PDF file input') as HTMLInputElement;
        const file = new File(['hello'], 'hello.pdf', { type: 'application/pdf' });

        await userEvent.upload(input, file);

        expect(mockOnFile).toHaveBeenCalledTimes(1);
        expect(mockOnFile).toHaveBeenCalledWith(file);
    });
});