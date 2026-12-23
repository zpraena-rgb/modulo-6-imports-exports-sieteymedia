const MAX_SCORE: number = 7.5;
let score: number = 0;
let gameOver: boolean = false;

const botonSacar: HTMLElement | null = document.getElementById("sacar");
const botonPlantar: HTMLElement | null = document.getElementById("plantar");
const botonNuevaPartida: HTMLElement | null = document.getElementById ("nueva-partida");
const botonPasado: HTMLElement | null = document.getElementById ("pasado");
const elementoPuntuacion: HTMLElement | null = document.getElementById("puntuacion");
const elementoMensaje: HTMLElement | null = document.getElementById("mensajes");
const elementoImagen: HTMLElement | null = document.getElementById("carta");



// Sacamos carta, generando un número aleatorio entre 1 y 10
function dameCarta(): number {
     return Math.floor(Math.random() * 10) + 1;
}

//Devolvemos el valor de la carta generada en dameCarta
function valorCarta(carta: number): number {
    if (carta === 8 || carta === 9 || carta === 10){
    return 0.5;
    } else {
        return carta;
    }
}

//funcion mostrar la carta
type ValorCarta = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

function mostrarImagen(carta: number): string {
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

// Sumamos los puntos obtenidos
function addPoints(points: number): void {
    score += points;
}

function muestraPuntuacion(): void {
if (elementoPuntuacion instanceof HTMLParagraphElement){
    elementoPuntuacion.textContent = "Puntuación: " + score;
    }
}
function comprobarGameOver(): void {
    if(score > MAX_SCORE){
        if(elementoMensaje instanceof HTMLParagraphElement){
            elementoMensaje.textContent = "Game Over";
        }
        gameOver = true;
        if (botonPlantar instanceof HTMLButtonElement && botonSacar instanceof HTMLButtonElement){
        botonPlantar.disabled = true;
        botonSacar.disabled = true;
        }}
    }

function comprobarResultado(): void {
    if(score < 4){
        if(elementoMensaje instanceof HTMLParagraphElement){
            elementoMensaje.textContent = "Has sido muy conservador";
        }}
    if(score >= 4 && score <= 5){
        if(elementoMensaje instanceof HTMLParagraphElement){
            elementoMensaje.textContent = "Te ha entrado el canguelo, eh?";
        }}
    if(score >= 5.5 && score <= 7){
        if(elementoMensaje instanceof HTMLParagraphElement){
            elementoMensaje.textContent = "Casi, casi...";
        }}
    if(score === 7.5){
        if(elementoMensaje instanceof HTMLParagraphElement){
            elementoMensaje.textContent = "Lo has clavado! ¡Enhorabuena!";
        }}
}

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
        comprobarGameOver();
        }    
    })
}

if (botonPlantar instanceof HTMLButtonElement && botonSacar instanceof HTMLButtonElement && botonPasado instanceof HTMLButtonElement){
    botonPlantar.addEventListener ("click", () =>{
        comprobarResultado();
        botonPasado.disabled = false;
        gameOver = true;
        botonPlantar.disabled = true;
        botonSacar.disabled = true;
    })
}

//funcion nueva partida
function nuevaPartida(): void {
    score = 0;
    gameOver = false;
    if (elementoImagen instanceof HTMLImageElement && botonNuevaPartida instanceof HTMLButtonElement && botonSacar instanceof HTMLButtonElement && botonPlantar instanceof HTMLButtonElement && botonPasado instanceof HTMLButtonElement){
    botonSacar.disabled = false;
    botonPlantar.disabled = false;
    botonPasado.disabled = true;
    botonNuevaPartida.disabled = false;
    elementoImagen.src = "/imagenes/back.jpg";
    }
    if (elementoPuntuacion instanceof HTMLParagraphElement && elementoMensaje instanceof HTMLParagraphElement){
    elementoPuntuacion.textContent = "Puntuación: 0";
    elementoMensaje.textContent = "";
    }
}

if (botonNuevaPartida instanceof HTMLButtonElement){
    botonNuevaPartida.addEventListener ("click", () =>{
        nuevaPartida ();
    })
}

// Evento que hubiera pasado
if (botonPasado instanceof HTMLButtonElement && botonSacar instanceof HTMLButtonElement 
    && botonNuevaPartida instanceof HTMLButtonElement && botonPlantar instanceof HTMLButtonElement
    && elementoImagen instanceof HTMLImageElement){
    botonPasado.addEventListener ("click", () =>{
        if (gameOver === true){
        botonSacar.disabled = true;
        botonPlantar.disabled = true;
        botonNuevaPartida.disabled = false;
        const carta = dameCarta();
        const rutaImagen = mostrarImagen(carta);//llamando a la funcion
        elementoImagen.src = rutaImagen;
        }    
    })
    }
