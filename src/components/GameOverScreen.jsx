import React from 'react';

export default function GameOverScreen({ isWon, word, onPlayAgain }) {
    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h2 className={`modal-title ${isWon ? 'win' : 'loss'}`}>
                    {isWon ? 'YOU WIN!!' : 'GAME OVER'}
                </h2>

                {!isWon && (
                    <div className="modal-word">
                        The word was:<br />
                        <span>{word}</span>
                    </div>
                )}

                <button className="play-btn" onClick={onPlayAgain} style={{ fontSize: '1.25rem', padding: '0.75rem 2rem' }}>
                    PLAY AGAIN
                </button>
            </div>
        </div>
    );
}
