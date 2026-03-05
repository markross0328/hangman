# React Hangman Game

A modern, premium digital version of the classic Hangman game built with React, Vite, and tailored custom CSS.

## Features

- **Classic Gameplay**: Guess the hidden word letter by letter.
- **Visual Hangman**: A crisp, SVG-based hangman drawing that updates with each incorrect guess (6 stages).
- **Interactive Keyboard**: On-screen QWERTY keyboard with color-coded feedback:
  - Green: Correct guess
  - Red (crossed out): Incorrect guess
- **Status Tracking**: Live tally of "Letters Used" and visual indicator for "Lives Left".
- **Dynamic Screens**: Start screen, Interactive Game screen, and Win/Loss modals.
- **Premium UI**: Crafted using a modern dark theme, smooth CSS animations, glassmorphism-inspired elements, and the 'Outfit' Google Font.

## Tech Stack

- **Framework**: React 18
- **Tooling**: Vite
- **Styling**: Vanilla CSS (Custom dark theme)
- **Deployment**: Docker (Multi-stage build with Node + Nginx)

## Getting Started

### Prerequisites

- Node.js (v20+ recommended)
- Docker (optional, for containerized run)

### Running Locally

1. Clone or navigate to the repository directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser to the URL provided by Vite (usually `http://localhost:5173`).

### Running with Docker

This project includes a multi-stage Dockerfile that builds the React application and serves the static production files using Nginx.

1. Build the Docker image:
   ```bash
   docker build -t react-hangman .
   ```
2. Run the Docker container:
   ```bash
   docker run -d -p 8080:80 react-hangman
   ```
3. Open your browser to `http://localhost:8080`.

## Component Architecture

The application is structured logically to separate concerns:

- `App.jsx`: The main controller. Manages game state (`playing`, `won`, `lost`), tracks `guessedLetters`, derives game logic (lives left, win/loss conditions), and handles keyboard events.
- `components/`
  - `StartScreen.jsx`: The initial landing view.
  - `HangmanFigure.jsx`: Pure SVG component rendering the hangman base, pole, rope, and body parts based on `wrongGuesses`.
  - `WordDisplay.jsx`: Renders the underscores and revealed letters of the secret word.
  - `Keyboard.jsx`: Renders the interactive letter buttons.
  - `LettersUsed.jsx`: Displays a list of all letters guessed so far.
  - `LivesDisplay.jsx`: Shows remaining lives both textually and visually.
  - `GameOverScreen.jsx`: The win/loss popup modal with a "Play Again" button.
- `data/`
  - `words.js`: Contains the pool of possible words and a utility function to fetch a random one.

## Design Decisions

- **CSS Variables**: `index.css` defines a robust design system using CSS variables (`--primary`, `--correct`, `--wrong`, `--surface`, etc.), making the color scheme cohesive and easy to maintain or modify.
