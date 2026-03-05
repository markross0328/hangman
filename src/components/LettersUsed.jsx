import React from 'react';

export default function LettersUsed({ guessedLetters }) {
    if (guessedLetters.length === 0) return null;

    return (
        <div className="top-bar-item">
            <div className="letters-used-text">Letters Used</div>
            <div className="used-list">
                {guessedLetters.join(', ')}
            </div>
        </div>
    );
}
