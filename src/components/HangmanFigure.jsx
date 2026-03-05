import React from 'react';

const SPRITE_STATES = [
    "hangman_sprites/noose.png",
    "hangman_sprites/upperbody - Copy.png",
    "hangman_sprites/1arm.png",
    "hangman_sprites/botharms.png",
    "hangman_sprites/1leg.png",
    "hangman_sprites/Dead.png"
];

export default function HangmanFigure({ wrongGuesses }) {
    const stage = Math.min(wrongGuesses, 5); // prevent out of bounds

    return (
        <div style={{ position: 'relative', width: '250px', height: '250px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <img
                src={SPRITE_STATES[stage]}
                alt={`Hangman stage ${stage}`}
                style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
            />
        </div>
    );
}
