import React from 'react';

const KEYS = "QWERTYUIOPASDFGHJKLZXCVBNM".split('');

export default function Keyboard({ guessedLetters, word, onGuess, disabled }) {
    return (
        <div className="keyboard">
            {KEYS.map((key) => {
                const isGuessed = guessedLetters.includes(key);
                const isCorrect = isGuessed && word.includes(key);
                const isWrong = isGuessed && !word.includes(key);

                let className = "key";
                if (isCorrect) className += " correct";
                if (isWrong) className += " wrong";

                return (
                    <button
                        key={key}
                        onClick={() => onGuess(key)}
                        className={className}
                        disabled={isGuessed || disabled}
                        aria-label={`Guess letter ${key}`}
                    >
                        {key}
                    </button>
                );
            })}
        </div>
    );
}
