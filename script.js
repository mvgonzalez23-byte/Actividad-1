// ==========================
// Actividad 1. Solitario 2048 
// Maria Victoria Gonzalez
// ==========================

const NUM_COLUMNAS = 4;
const MAX_CARTAS_POR_COLUMNA = 8;
const VALORES_POSIBLES = [2, 4, 8, 16, 32];
const VALOR_OBJETIVO = 2048;

// Estado del juego: cada columna es un array de valores.
// El último elemento del array es la carta "de arriba" (la última colocada).
let columnas = [[], [], [], []];
let cartaActual = null;
let puntuacion = 0;
let juegoTerminado = false;

// Referencias al DOM
const scoreEl = document.getElementById('score');
const deckCardEl = document.getElementById('deck-card');
const finalScoreEl = document.getElementById('final-score');
const overlayEl = document.getElementById('game-over-overlay');
const resetBtn = document.getElementById('reset-btn');
const resetBtn2 = document.getElementById('reset-btn-2');
const columnasEl = document.querySelectorAll('.column');

// ==========================
// Generación de cartas
// ==========================
function generarCartaAleatoria() {
  const indice = Math.floor(Math.random() * VALORES_POSIBLES.length);
  return VALORES_POSIBLES[indice];
}

function nuevaCartaEnMazo() {
  cartaActual = generarCartaAleatoria();
  renderizarMazo();
}

// ==========================
// Fusión (Función que suma las cartas)
// ==========================
// Coloca "valor" sobre el tope de la columna. Si es igual a la carta
// de encima, se fusionan y el valor resultante se vuelve a comparar
// con la carta de abajo.
function colocarYFusionar(colIndex, valor) {
  const columna = columnas[colIndex];
  const tope = columna[columna.length - 1];

  if (columna.length === 0 || tope !== valor) {
    // No se puede fusionar: la carta simplemente se apila
    columna.push(valor);
    return;
  }

  // Fusión: se retira la carta de arriba y se suma el valor
  columna.pop();
  const nuevoValor = valor * 2;
  puntuacion += nuevoValor;

  if (nuevoValor === VALOR_OBJETIVO) {
    // Si el resultado es 2048 toda columna se limpia
    columna.length = 0;
    return;
  }

  // El nuevo valor puede seguir fusionándose con lo que haya debajo
  colocarYFusionar(colIndex, nuevoValor);
}

// ==========================
// Interacción (Función que suelta la carta en la columna)
// ==========================
function soltarCartaEnColumna(colIndex) {
  if (juegoTerminado || cartaActual === null) return;

  colocarYFusionar(colIndex, cartaActual);

  // Si la columna excede el máximo de cartas, el usuario pierde y el juego termina
  if (columnas[colIndex].length > MAX_CARTAS_POR_COLUMNA) {
    terminarJuego();
    return;
  }

  renderizarTablero();
  actualizarPuntuacion();
  nuevaCartaEnMazo();
}

// ==========================
// Render
// ==========================
function crearElementoCarta(valor) {
  const div = document.createElement('div');
  div.className = 'card';
  div.dataset.value = valor;
  div.textContent = valor;
  return div;
}

function renderizarMazo() {
  deckCardEl.innerHTML = '';
  deckCardEl.dataset.value = cartaActual;
  deckCardEl.textContent = cartaActual;
}

function renderizarTablero() {
  for (let i = 0; i < NUM_COLUMNAS; i++) {
    const stackEl = document.getElementById(`stack-${i}`);
    stackEl.innerHTML = '';
    columnas[i].forEach((valor) => {
      stackEl.appendChild(crearElementoCarta(valor));
    });
  }
}

function actualizarPuntuacion() {
  scoreEl.textContent = puntuacion;
}

// ==========================
// Fin del juego
// ==========================
function terminarJuego() {
  juegoTerminado = true;
  renderizarTablero();
  actualizarPuntuacion();
  finalScoreEl.textContent = puntuacion;
  overlayEl.classList.remove('hidden');
}

// ==========================
// Reiniciar
// ==========================
function reiniciarJuego() {
  columnas = [[], [], [], []];
  puntuacion = 0;
  juegoTerminado = false;
  overlayEl.classList.add('hidden');
  actualizarPuntuacion();
  renderizarTablero();
  nuevaCartaEnMazo();
}

// ==========================
// Eventos
// ==========================
columnasEl.forEach((col) => {
  col.addEventListener('click', () => {
    const colIndex = parseInt(col.dataset.col, 10);
    soltarCartaEnColumna(colIndex);
  });
});

resetBtn.addEventListener('click', reiniciarJuego);
resetBtn2.addEventListener('click', reiniciarJuego);

// ==========================
// Inicio
// ==========================
reiniciarJuego();