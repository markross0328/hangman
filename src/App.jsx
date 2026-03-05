import React, { useState, useEffect, useCallback } from 'react';
import StartScreen from './components/StartScreen';
import HangmanFigure from './components/HangmanFigure';
import WordDisplay from './components/WordDisplay';
import Keyboard from './components/Keyboard';
import LettersUsed from './components/LettersUsed';
import LivesDisplay from './components/LivesDisplay';
import GameOverScreen from './components/GameOverScreen';
import { getRandomWord } from './data/words';
import './App.css';

function App() {
  const [gameState, setGameState] = useState('start'); // start, playing, won, lost
  const [wordToGuess, setWordToGuess] = useState('');
  const [guessedLetters, setGuessedLetters] = useState([]);

  // Calculate game status derived from state
  const MAX_MISTAKES = 5;
  const incorrectLetters = guessedLetters.filter(letter => !wordToGuess.includes(letter));
  const wrongGuesses = incorrectLetters.length;
  const livesLeft = MAX_MISTAKES - wrongGuesses;

  const isWon = wordToGuess.length > 0 && wordToGuess.split('').every(letter => guessedLetters.includes(letter));
  const isLost = livesLeft <= 0;

  useEffect(() => {
    if (gameState !== 'playing') return;
    if (isWon) {
      setTimeout(() => setGameState('won'), 500); 
    } else if (isLost) {
      setTimeout(() => setGameState('lost'), 500); // delay
    }
  }, [guessedLetters, isWon, isLost, gameState]);

  const startGame = () => {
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
    return <StartScreen onPlay={startGame} />;
  }

  return (
    <div className="app-container">
      <div className="top-bar">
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
          onPlayAgain={startGame}
        />
      )}
    </div>
  );
}

export default App;
