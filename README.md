# Hangman Application

A full-stack implementation of the classic Hangman game. It features a React frontend, a Node.js/Express REST API, and a local DynamoDB database to track player statistics.

## 🌟 Features

- **Core Gameplay**: Standard hangman rules with visual feedback for up to 5 incorrect guesses.
- **Player Tracking**: Users can enter a username to track lifetime wins, losses, and win percentages. Data is persisted to a local DynamoDB instance via the backend API.

## Tech Stack

- **Frontend**: React 18, Vite, Vitest, React Testing Library
- **Backend API**: Node.js, Express, Jest
- **Database**: Local AWS DynamoDB (`@aws-sdk/client-dynamodb`, `DynamoDBDocumentClient`)
- **Containerization**: Docker Compose

## Getting Started

### Using Docker (Recommended)

1. Ensure Docker and Docker Compose are installed.
2. From the repository root, start the services:
   ```bash
   docker compose up --build
   docker compose up --build
   ```
3. Access the application at `http://localhost:8080` (or `http://localhost:5173` if running locally).

### Local Development (Without Docker)

You can run the components individually to facilitate local development.

1. **Start the local DynamoDB container**:
   ```bash
   docker run -p 8000:8000 amazon/dynamodb-local -jar DynamoDBLocal.jar -sharedDb -inMemory
   ```
2. **Start the Backend API**:
   ```bash
   cd api
   npm install
   npm start
   cd api
   npm install
   npm start
   ```
3. **Start the Frontend**:
3. **Start the Frontend**:
   ```bash
   cd ..
   npm install
   npm run dev
   ```

## Testing

- **Frontend Tests**: 
  ```bash
  npm run test
  ```
- **Backend API Tests**: 
  ```bash
  cd api
  npm run test
  ```

## Architecture Summary

- **`docker-compose.yml`**: Orchestrates the local DynamoDB container, Node API, and Vite React app.
- **`api/db.js`**: Initializes the DynamoDB document client.
- **`api/index.js`**: Express server handling API routes.
- **`src/App.jsx`**: Main React component managing local game state and asynchronous synchronization with the API.
