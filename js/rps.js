/* ---------------------------------------------------- */
/* --- LÓGICA DEL JUEGO PIEDRA PAPEL TIJERA (RPS) --- */
/* ---------------------------------------------------- */

let userScore = 0;
let cpuScore = 0;

/**
 * Resetea el estado visual de la interfaz del juego RPS.
 */
function resetRPSUI() {
    userScore = 0;
    cpuScore = 0;
    document.getElementById('rps-user-score').innerText = userScore;
    document.getElementById('rps-cpu-score').innerText = cpuScore;
    document.getElementById('user-choice').innerText = '❔';
    document.getElementById('cpu-choice').innerText = '❔';
    document.getElementById('rps-message').innerText = '¡Elige tu movimiento!';
    document.getElementById('rps-message').style.color = 'var(--text)';
}

/**
 * Ejecuta una ronda del juego Piedra, Papel o Tijera.
 * @param {string} userChoice - La elección del usuario ('piedra', 'papel' o 'tijera').
 */
function playRPS(userChoice) {
    const choices = ['piedra', 'papel', 'tijera'];
    // Mapeo de elecciones a emojis
    const icons = { 'piedra': '🪨', 'papel': '📄', 'tijera': '✂️' };
    
    // Elección aleatoria de la CPU
    const cpuChoice = choices[Math.floor(Math.random() * 3)];

    // Actualizar visuales con las elecciones
    document.getElementById('user-choice').innerText = icons[userChoice];
    document.getElementById('cpu-choice').innerText = icons[cpuChoice];

    // Determinar ganador
    let result = '';
    let color = '';

    if (userChoice === cpuChoice) {
        // Empate
        result = "¡Es un EMPATE!";
        color = '#ffeaa7'; // Amarillo
    } else if (
        // Condiciones de victoria para el usuario
        (userChoice === 'piedra' && cpuChoice === 'tijera') ||
        (userChoice === 'papel' && cpuChoice === 'piedra') ||
        (userChoice === 'tijera' && cpuChoice === 'papel')
    ) {
        result = "¡GANASTE esta ronda!";
        color = '#55efc4'; // Verde
        userScore++;
    } else {
        // Derrota
        result = "¡PERDISTE esta ronda!";
        color = '#ff7675'; // Rojo
        cpuScore++;
    }

    // Actualizar DOM con el resultado y el marcador
    const msgEl = document.getElementById('rps-message');
    msgEl.innerText = result;
    msgEl.style.color = color;
    
    document.getElementById('rps-user-score').innerText = userScore;
    document.getElementById('rps-cpu-score').innerText = cpuScore;
}