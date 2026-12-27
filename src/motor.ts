import { score, setGameOver, MAX_SCORE } from "./model";
import type {ValorCarta } from "./model";

// Sacamos carta, generando un número aleatorio entre 1 y 10
export function dameCarta(): ValorCarta {
     return (Math.floor(Math.random() * 10) + 1) as ValorCarta;
}

//Devolvemos el valor de la carta generada en dameCarta
export function valorCarta(carta: ValorCarta): number {
    if (carta === 8 || carta === 9 || carta === 10){
    return 0.5;
    } else {
        return carta;
    }
}

export function comprobarGameOver(): boolean {
    if(score > MAX_SCORE){
        setGameOver();
        return true;
    }
    return false;
}

export function comprobarResultado(): string {
    if(score < 4){
        return "Has sido muy conservador";
        }
    else if(score >= 4 && score <= 5){
        return "Te ha entrado el canguelo, eh?";
        }
     else if(score >= 5.5 && score <= 7){
        return"Casi, casi...";
        }
    else if(score === 7.5){
        return "Lo has clavado! ¡Enhorabuena!";
        }
    else {
        return "Resultado no contemplado";
    }
}