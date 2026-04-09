import React from 'react';

export default function PlayerStatsDisplay({ playerStats }) {
    if (!playerStats) return null;

    const { playerName, wins, losses } = playerStats;
    const totalGames = wins + losses;
    
    // Calculate win percentage safely
    let winPercentage = "N/A";
    if (totalGames > 0) {
        winPercentage = Math.round((wins / totalGames) * 100) + "%";
    }

    return (
        <div className="top-bar-item" style={{ minWidth: '150px', textAlign: 'center' }}>
            <div className="letters-used-text" style={{ color: 'var(--primary)' }}>{playerName}</div>
            <div className="used-list" style={{ fontSize: '1rem', letterSpacing: 'normal' }}>
                Win %: <span style={{ color: 'white' }}>{winPercentage}</span>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                W: {wins} | L: {losses}
            </div>
        </div>
    );
}
