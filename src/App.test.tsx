import { render, screen } from '@testing-library/react';
import App from './App';

describe('App Component Integration', () => {
  it('renders the SignDoc application layout correctly', () => {
    render(<App />);

    const heroTitle = screen.getByText(/Sign your/i);
    expect(heroTitle).toBeInTheDocument();

    const uploadStep = screen.getByText('Upload');
    expect(uploadStep).toBeInTheDocument();
  });
});