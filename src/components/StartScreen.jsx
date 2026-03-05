import React from 'react';

export default function StartScreen({ onPlay }) {
    return (
        <div className="start-screen">
            <h1 className="start-title">HANGMAN</h1>
            <button className="play-btn" onClick={onPlay}>
                PLAY
            </button>
        </div>
    );
}
