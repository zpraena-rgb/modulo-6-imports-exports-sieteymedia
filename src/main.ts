import { nuevaPartida, setGameOver, gameOver, addPoints } from "./model";
import { dameCarta, valorCarta, comprobarGameOver, comprobarResultado } from "./motor";
import { mostrarImagen, muestraPuntuacion, mensajeResultado, mostrarGameOver, reiniciarInterfaz } from "./ui";

const botonSacar: HTMLElement | null = document.getElementById("sacar");
const botonPlantar: HTMLElement | null = document.getElementById("plantar");
const botonNuevaPartida: HTMLElement | null = document.getElementById("nueva-partida");
const botonPasado: HTMLElement | null = document.getElementById("pasado");
const elementoImagen: HTMLElement | null = document.getElementById("carta");

//reconstrucción del evento sacarCarta
if (botonSacar instanceof HTMLButtonElement && elementoImagen instanceof HTMLImageElement && botonPasado instanceof HTMLButtonElement){
    botonSacar.addEventListener ("click", () =>{
        if (gameOver === false){
        botonPasado.disabled = true;
        const carta = dameCarta();
        const puntos = valorCarta(carta);
        addPoints(puntos);
        muestraPuntuacion();
        const rutaImagen = mostrarImagen(carta);//llamando a la funcion
        elementoImagen.src = rutaImagen;
        if (comprobarGameOver()){
            mostrarGameOver();
           }
        }    
    })
}

//reconstrucción evento plantar
if (botonPlantar instanceof HTMLButtonElement && botonSacar instanceof HTMLButtonElement && botonPasado instanceof HTMLButtonElement){
    botonPlantar.addEventListener ("click", () =>{
        mensajeResultado(comprobarResultado());
        setGameOver ();
        botonPasado.disabled = false;
        botonPlantar.disabled = true;
        botonSacar.disabled = true;
    })
}

if (botonNuevaPartida instanceof HTMLButtonElement) {
    botonNuevaPartida.addEventListener("click", () => {
        nuevaPartida ();
        reiniciarInterfaz();
        if(botonSacar instanceof HTMLButtonElement && botonPlantar instanceof HTMLButtonElement && botonPasado instanceof HTMLButtonElement){
            botonSacar.disabled = false;
            botonPlantar.disabled = false;
            botonPasado.disabled = true;
        }
    });
}

// Reconstrucción evento que hubiera pasado
if (botonPasado instanceof HTMLButtonElement && botonSacar instanceof HTMLButtonElement 
    && botonNuevaPartida instanceof HTMLButtonElement && botonPlantar instanceof HTMLButtonElement
    && elementoImagen instanceof HTMLImageElement){
    botonPasado.addEventListener ("click", () =>{
        if (gameOver === true){
        botonSacar.disabled = true;
        botonPlantar.disabled = true;
        botonNuevaPartida.disabled = false;
        const carta = dameCarta();
        const rutaImagen = mostrarImagen(carta);
        elementoImagen.src = rutaImagen;
        }    
    })
    }
