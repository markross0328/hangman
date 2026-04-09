# Hangman Game with Player Tracking

A modern, premium digital version of the classic Hangman game built with **React**, **Vite**, **Express**, **DynamoDB**, and **Docker**.

## 🌟 Features

- **Classic Gameplay**: Guess the hidden word letter by letter.
- **Visual Hangman**: A crisp graphic that updates with each incorrect guess (up to 5 mistakes).
- **Interactive Keyboard**: On-screen QWERTY keyboard with color-coded feedback:
  - **🟢 Green**: Correct guess
  - **🔴 Red (crossed out)**: Incorrect guess
- **Status Tracking**: Live tally of "Letters Used" and visual indicator for "Lives Left".
- **Dynamic Screens**: Start screen, Interactive Game screen, and Win/Loss modals.
- **Premium UI**: Crafted using a modern dark theme, smooth CSS animations, glassmorphism-inspired elements, and the 'Outfit' Google Font.

## 🏆 NEW: Player Tracking System

Thanks to our new integration with **AWS DynamoDB**, you can now track your lifetime Hangman statistics!

- **Track the current player name**: Players enter their name to retrieve their stats or create a new profile.
- **Track current players wins and losses**: Every win or loss is securely stored in a scalable NoSQL database.
- **Live percentage tracking**: The frontend dynamically calculates and displays the current win percentage directly in the HUD!

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, Vitest, React Testing Library
- **Backend API**: Node.js, Express, Jest
- **Database**: local AWS DynamoDB via `DynamoDBDocumentClient`
- **Containerization**: Docker Compose

## 🚀 Getting Started

We leverage **Docker Compose** to instantly spin up the Frontend, Backend API, and Database simultaneously.

### Running the Application

1. Make sure you have **Docker** and **Docker Compose** installed on your workstation.
2. In the root directory, start all services:
   ```bash
   docker compose up --build
   ```
3. Open your browser to the URL provided by the Frontend container (usually `http://localhost:8080` or `http://localhost:5173` if running `npm run dev` locally).

### Running Locally without Docker

If you wish to run the individual components:

1. **Start DynamoDB**:
   ```bash
   docker run -p 8000:8000 amazon/dynamodb-local -jar DynamoDBLocal.jar -sharedDb -inMemory
   ```
2. **Start the API**:
   ```bash
   cd api
   npm install
   npm start
   ```
3. **Start the Frontend**:
   ```bash
   cd ..
   npm install
   npm run dev
   ```

## 📝 Testing

This application contains full unit test coverage for the new feature!

- **Frontend UI Testing**:
  ```bash
  npm run test
  ```
- **Backend API Testing**:
  ```bash
  cd api
  npm run test
  ```

## 🏗️ Architecture Design

- `docker-compose.yml`: Binds the `dynamodb-local` container alongside the Node API (`hangman-api`) and the Vite React app (`hangman-frontend`).
- `api/db.js`: Contains robust initialization logic using `@aws-sdk/client-dynamodb` mapping to easily wrap standard Node logic in `DynamoDBDocumentClient`.
- `api/index.js`: Simple, fast Express routing that powers `GET /player/:name` and `PUT /player/:name`.
- `App.jsx`: Master React controller. Manages synchronous UI changes optimizing for speed while asynchronously syncing updates (wins/losses) back onto to the Express API via REST calls.
