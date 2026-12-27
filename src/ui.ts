import { score } from "./model";
import type { ValorCarta } from "./model";

const elementoPuntuacion: HTMLElement | null = document.getElementById("puntuacion");
const elementoMensaje: HTMLElement | null = document.getElementById("mensajes");
const botonSacar: HTMLElement | null = document.getElementById("sacar");
const botonPlantar: HTMLElement | null = document.getElementById("plantar");
const elementoImagen: HTMLElement | null = document.getElementById("carta");

//funcion mostrar la carta
export function mostrarImagen(carta: ValorCarta): string {
    switch (carta) {
        case 1:
            return "/imagenes/1_as-copas.jpg";
        case 2:
            return "/imagenes/2_dos-copas.jpg";
        case 3:
            return "/imagenes/3_tres-copas.jpg";
        case 4:
            return "/imagenes/4_cuatro-copas.jpg";
        case 5:
            return "/imagenes/5_cinco-copas.jpg";
        case 6:
            return "/imagenes/6_seis-copas.jpg";
        case 7:
            return "/imagenes/7_siete-copas.jpg";
        case 8:
            return "/imagenes/10_sota-copas.jpg";
        case 9:
            return "/imagenes/11_caballo-copas.jpg";            
        default:
            return "/imagenes/12_rey-copas.jpg";
    }
}

export function muestraPuntuacion(): void {
if (elementoPuntuacion instanceof HTMLParagraphElement){
    elementoPuntuacion.textContent = "Puntuación: " + score;
    }
}

export function mensajeResultado (resultado : string): void {
if(elementoMensaje instanceof HTMLParagraphElement){
    elementoMensaje.textContent = resultado;
    }
}

export function mostrarGameOver (): void {
    if (elementoMensaje instanceof HTMLParagraphElement && botonPlantar instanceof HTMLButtonElement 
        && botonSacar instanceof HTMLButtonElement){
        elementoMensaje.textContent = "Game Over";
        botonPlantar.disabled = true;
        botonSacar.disabled = true;
    }
}

//funcion reiniciar interfaz para la nueva partida
export function reiniciarInterfaz(): void {
    if (elementoImagen instanceof HTMLImageElement){
    elementoImagen.src = "/imagenes/back.jpg";
    }
    if (elementoPuntuacion instanceof HTMLParagraphElement && elementoMensaje instanceof HTMLParagraphElement){
    elementoPuntuacion.textContent = "Puntuación: 0";
    elementoMensaje.textContent = "";
    }
}