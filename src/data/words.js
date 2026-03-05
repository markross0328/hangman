export const WORDS = [
    "REACT",
    "JAVASCRIPT",
    "PROGRAMMING",
    "DEVELOPER",
    "APPLICATION",
    "INTERFACE",
    "COMPONENT",
    "FRONTEND",
    "BACKEND",
    "FULLSTACK",
    "DATABASE",
    "ALGORITHM",
    "VARIABLE",
    "FUNCTION",
    "FRAMEWORK",
    "LIBRARY",
    "DEBUGGER",
    "BROWSER",
    "NETWORK",
    "SERVER",
    "CLIENT",
    "DOCKER",
    "CONTAINER",
    "DEPLOYMENT"
];

export function getRandomWord() {
    return WORDS[Math.floor(Math.random() * WORDS.length)];
}
