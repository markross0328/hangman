import React from 'react';

export default function LivesDisplay({ livesLeft }) {
    const maxLives = 5;

    return (
        <div className="top-bar-item" style={{ minWidth: '120px' }}>
            <div className="lives-text">Lives Left</div>
            <div className="lives-count">
                {livesLeft} / {maxLives}
            </div>
            <div style={{ display: 'flex', gap: '4px', marginTop: '8px', justifyContent: 'center' }}>
                {Array.from({ length: maxLives }).map((_, i) => (
                    <div
                        key={i}
                        style={{
                            width: '12px',
                            height: '12px',
                            borderRadius: '50%',
                            backgroundColor: i < livesLeft ? 'var(--correct)' : 'var(--surface-hover)',
                            transition: 'background-color 0.3s ease'
                        }}
                    />
                ))}
            </div>
        </div>
    );
}
