import React, { useState, useEffect, useCallback } from 'react';
import StartScreen from './components/StartScreen';
import HangmanFigure from './components/HangmanFigure';
import WordDisplay from './components/WordDisplay';
import Keyboard from './components/Keyboard';
import LettersUsed from './components/LettersUsed';
import LivesDisplay from './components/LivesDisplay';
import GameOverScreen from './components/GameOverScreen';
import PlayerStatsDisplay from './components/PlayerStatsDisplay';
import { getRandomWord } from './data/words';
import './App.css';

function App() {
  const [gameState, setGameState] = useState('start'); // start, playing, won, lost
  const [wordToGuess, setWordToGuess] = useState('');
  const [guessedLetters, setGuessedLetters] = useState([]);
  
  // New state for player tracking
  const [playerStats, setPlayerStats] = useState(null);

  // Calculate game status derived from state
  const MAX_MISTAKES = 5;
  const incorrectLetters = guessedLetters.filter(letter => !wordToGuess.includes(letter));
  const wrongGuesses = incorrectLetters.length;
  const livesLeft = MAX_MISTAKES - wrongGuesses;

  const isWon = wordToGuess.length > 0 && wordToGuess.split('').every(letter => guessedLetters.includes(letter));
  const isLost = livesLeft <= 0;

  // Sync player stats to backend via PUT request
  const updatePlayerStatsDb = async (updatedStats) => {
    try {
      await fetch(`http://localhost:3001/player/${encodeURIComponent(updatedStats.playerName)}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          wins: updatedStats.wins,
          losses: updatedStats.losses
        })
      });
    } catch (err) {
      console.error("Failed to sync stats to database:", err);
    }
  };

  useEffect(() => {
    if (gameState !== 'playing') return;
    
    if (isWon) {
      setTimeout(() => {
        setGameState('won');
        
        // Optimistically update local state and then DB
        if (playerStats) {
          const newStats = { ...playerStats, wins: playerStats.wins + 1 };
          setPlayerStats(newStats);
          updatePlayerStatsDb(newStats);
        }
      }, 500); 
    } else if (isLost) {
      setTimeout(() => {
        setGameState('lost');

        // Optimistically update local state and then DB
        if (playerStats) {
          const newStats = { ...playerStats, losses: playerStats.losses + 1 };
          setPlayerStats(newStats);
          updatePlayerStatsDb(newStats);
        }
      }, 500); 
    }
  }, [guessedLetters, isWon, isLost, gameState, playerStats]); // added playerStats to dep array so we capture latest

  const startGame = (player = playerStats) => { // Allow passing in a newly logged in player
    if (player) {
      setPlayerStats(player);
    }
    setWordToGuess(getRandomWord());
    setGuessedLetters([]);
    setGameState('playing');
  };

  const addGuessedLetter = useCallback((letter) => {
    if (guessedLetters.includes(letter) || isWon || isLost || gameState !== 'playing') {
      return;
    }
    setGuessedLetters(prev => [...prev, letter]);
  }, [guessedLetters, isWon, isLost, gameState]);

  // Handle physical keyboard input
  useEffect(() => {
    const handler = (e) => {
      const key = e.key.toUpperCase();
      if (key.match(/^[A-Z]$/)) {
        addGuessedLetter(key);
      }
    };
    document.addEventListener("keypress", handler);
    return () => {
      document.removeEventListener("keypress", handler);
    }
  }, [addGuessedLetter]);

  if (gameState === 'start') {
    // We pass startGame as the onPlay callback handling the initial login flow
    return <StartScreen onPlay={startGame} />;
  }

  return (
    <div className="app-container">
      <div className="top-bar">
        <PlayerStatsDisplay playerStats={playerStats} />
        <div className="title-box">
          <h1 className="main-title">Hangman</h1>
        </div>
        <LettersUsed guessedLetters={guessedLetters} />
        <LivesDisplay livesLeft={livesLeft} />
      </div>

      <div className="hangman-container">
        <HangmanFigure wrongGuesses={wrongGuesses} />
        <WordDisplay word={wordToGuess} guessedLetters={guessedLetters} />
      </div>

      <Keyboard
        word={wordToGuess}
        guessedLetters={guessedLetters}
        onGuess={addGuessedLetter}
        disabled={isWon || isLost}
      />

      {(gameState === 'won' || gameState === 'lost') && (
        <GameOverScreen
          isWon={gameState === 'won'}
          word={wordToGuess}
          onPlayAgain={() => startGame()} // Resets game with same player
        />
      )}
    </div>
  );
}

export default App;
