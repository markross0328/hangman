import React from 'react';

export default function WordDisplay({ word, guessedLetters }) {
    return (
        <div className="word-display" aria-label="Word to guess">
            {word.split('').map((letter, index) => (
                <div key={index} className="letter-blank">
                    {guessedLetters.includes(letter) ? letter : ""}
                </div>
            ))}
        </div>
    );
}
