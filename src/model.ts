export const MAX_SCORE: number = 7.5;
export let score: number = 0;
export let gameOver: boolean = false;
export type ValorCarta = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

// Sumamos los puntos obtenidos
export function addPoints(points: number): void {
    score += points;
}

export function nuevaPartida(): void {
    score = 0;
    gameOver = false;
}

export function setGameOver(): void {
    gameOver = true;
}