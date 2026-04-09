import React, { useState } from 'react';

export default function StartScreen({ onPlay }) {
    const [playerName, setPlayerName] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [loggedInPlayer, setLoggedInPlayer] = useState(null);

    const handleLogin = async (e) => {
        e.preventDefault();
        
        if (!playerName.trim()) {
            setError('Please enter a valid name.');
            return;
        }

        setIsLoading(true);
        setError('');

        try {
            // Using localhost:3001 as defined in our Docker compose setup
            const response = await fetch(`http://localhost:3001/player/${encodeURIComponent(playerName.trim())}`);
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            
            const data = await response.json();
            setLoggedInPlayer(data);
        } catch (err) {
            console.error("Error logging in:", err);
            setError('Failed to connect to the server.');
        } finally {
            setIsLoading(false);
        }
    };

    const handlePlaySubmit = () => {
        onPlay(loggedInPlayer);
    };

    return (
        <div className="start-screen">
            <h1 className="start-title">HANGMAN</h1>
            
            {!loggedInPlayer ? (
                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
                    <input 
                        type="text" 
                        placeholder="Enter Player Name" 
                        value={playerName}
                        onChange={(e) => setPlayerName(e.target.value)}
                        disabled={isLoading}
                        style={{ padding: '0.75rem', fontSize: '1.25rem', borderRadius: '8px', border: 'none', textAlign: 'center' }}
                    />
                    <button className="play-btn" type="submit" disabled={isLoading} style={{ fontSize: '1.25rem', padding: '0.75rem 2rem' }}>
                        {isLoading ? 'Loading...' : 'Login / Register'}
                    </button>
                    {error && <p style={{ color: 'var(--wrong)' }}>{error}</p>}
                </form>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center' }}>
                    <h2 style={{ fontSize: '2rem', margin: 0 }}>Welcome, {loggedInPlayer.playerName}!</h2>
                    <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', margin: 0 }}>
                        Wins: {loggedInPlayer.wins} | Losses: {loggedInPlayer.losses}
                    </p>
                    <button className="play-btn" onClick={handlePlaySubmit}>
                        PLAY HANGMAN
                    </button>
                </div>
            )}
        </div>
    );
}
