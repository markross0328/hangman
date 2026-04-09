import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import React from 'react';
import StartScreen from './StartScreen';
import '@testing-library/jest-dom';

describe('StartScreen component', () => {
    
    it('renders input field initially', () => {
        render(<StartScreen onPlay={() => {}} />);
        expect(screen.getByPlaceholderText('Enter Player Name')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
    });

    it('shows error if submitting empty name', () => {
        render(<StartScreen onPlay={() => {}} />);
        fireEvent.click(screen.getByRole('button', { name: /login/i }));
        expect(screen.getByText('Please enter a valid name.')).toBeInTheDocument();
    });

    it('handles successful API login and transitions to play button', async () => {
        // Mock global fetch
        global.fetch = vi.fn(() =>
            Promise.resolve({
                ok: true,
                json: () => Promise.resolve({ playerName: 'Bob', wins: 2, losses: 1 }),
            })
        );

        render(<StartScreen onPlay={() => {}} />);

        // Type in name
        const input = screen.getByPlaceholderText('Enter Player Name');
        fireEvent.change(input, { target: { value: 'Bob' } });

        // Click login
        const loginBtn = screen.getByRole('button', { name: /login/i });
        fireEvent.click(loginBtn);

        // Wait for async state update
        await waitFor(() => {
            expect(screen.getByText('Welcome, Bob!')).toBeInTheDocument();
        });

        // Ensure stats display
        expect(screen.getByText('Wins: 2 | Losses: 1')).toBeInTheDocument();

        // Check that PLAY HANGMAN button appeared and works
        const playBtn = screen.getByRole('button', { name: /PLAY HANGMAN/i });
        expect(playBtn).toBeInTheDocument();

        // Cleanup
        global.fetch.mockClear();
        delete global.fetch;
    });

});
