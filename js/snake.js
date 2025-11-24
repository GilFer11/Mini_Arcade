/* -------------------------------------- */
/* --- LÓGICA DEL JUEGO SNAKE (Viborita) --- */
/* -------------------------------------- */

const canvas = document.getElementById("snake-canvas");
const ctx = canvas.getContext("2d");
const box = 20; // Tamaño de cada cuadro
let snake = [];
let food = {};
let score = 0;
let d; // Dirección (UP, DOWN, LEFT, RIGHT)
let gameInterval;
let isGameRunning = false;

/**
 * Inicializa o reinicia el juego Snake.
 */
function initSnake() {
    // Reiniciar variables
    snake = [];
    // Posición inicial de la serpiente
    snake[0] = { x: 9 * box, y: 10 * box }; 
    score = 0;
    d = null; // Sin dirección inicial, espera input
    document.getElementById("snake-score").innerText = score;
    createFood();
    isGameRunning = true;
    
    // Configurar y limpiar el intervalo de juego
    if(gameInterval) clearInterval(gameInterval);
    gameInterval = setInterval(drawSnakeGame, 150); // Velocidad: 150ms por tick
}

/**
 * Detiene el bucle principal del juego.
 */
function stopSnake() {
    clearInterval(gameInterval);
    isGameRunning = false;
}

/**
 * Genera una nueva posición aleatoria para la comida.
 */
function createFood() {
    food = {
        // El canvas es de 300x300, 15 posiciones (300/20)
        x: Math.floor(Math.random() * 15) * box, 
        y: Math.floor(Math.random() * 15) * box
    };
    // Evitar que la comida aparezca sobre la serpiente
    for(let i=0; i < snake.length; i++){
        if(snake[i].x === food.x && snake[i].y === food.y){
            createFood(); // Vuelve a intentar si hay colisión
        }
    }
}

// Escuchar eventos de teclado para el control
document.addEventListener("keydown", changeDirection);

/**
 * Cambia la dirección de la serpiente basada en el evento del teclado o click.
 * @param {object} event - El evento (keydown o un objeto simulado de click).
 */
function changeDirection(event) {
    if(!isGameRunning) return;

    const key = event.keyCode;
    // Evitar giros de 180 grados
    if (key === 37 && d !== "RIGHT") d = "LEFT"; // Izquierda
    else if (key === 38 && d !== "DOWN") d = "UP"; // Arriba
    else if (key === 39 && d !== "LEFT") d = "RIGHT"; // Derecha
    else if (key === 40 && d !== "UP") d = "DOWN"; // Abajo
}

/**
 * Verifica si la cabeza de la serpiente colisiona con cualquier parte de su cuerpo.
 * @param {object} head - Coordenadas de la cabeza.
 * @param {Array<object>} array - El cuerpo de la serpiente.
 * @returns {boolean} True si hay colisión.
 */
function collision(head, array) {
    for (let i = 0; i < array.length; i++) {
        if (head.x === array[i].x && head.y === array[i].y) {
            return true;
        }
    }
    return false;
}

/**
 * Bucle principal de dibujo y lógica del juego.
 */
function drawSnakeGame() {
    // 1. Limpiar canvas
    ctx.fillStyle = "#2d3436";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 2. Dibujar comida
    ctx.fillStyle = "#ff7675"; // Color de la manzana
    ctx.fillRect(food.x, food.y, box, box);

    // 3. Dibujar Snake
    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = (i === 0) ? "#00cec9" : "#81ecec"; // Cabeza vs Cuerpo
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
        ctx.strokeStyle = "#2d3436";
        ctx.strokeRect(snake[i].x, snake[i].y, box, box);
    }

    // Si la dirección es nula, el juego aún no ha comenzado a moverse
    if (!d) return;

    // 4. Calcular nueva posición de la cabeza
    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    if (d === "LEFT") snakeX -= box;
    if (d === "UP") snakeY -= box;
    if (d === "RIGHT") snakeX += box;
    if (d === "DOWN") snakeY += box;

    // 5. Lógica de comer
    if (snakeX === food.x && snakeY === food.y) {
        score++;
        document.getElementById("snake-score").innerText = score;
        createFood();
        // La serpiente crece (no quitamos la cola)
    } else {
        // Quitar la cola para simular movimiento
        snake.pop();
    }

    // 6. Crear la nueva cabeza
    let newHead = { x: snakeX, y: snakeY };

    // 7. Detección de Game Over (Colisión con paredes o con el cuerpo)
    if (snakeX < 0 || snakeX >= canvas.width || 
        snakeY < 0 || snakeY >= canvas.height || 
        collision(newHead, snake)) 
    {
        stopSnake();
        // Usamos alert, pero idealmente sería un modal personalizado
        // Nota: Por restricciones del entorno, se mantiene el alert para la funcionalidad, pero es recomendable usar un modal UI.
        alert("💀 Game Over! Tu puntuación fue: " + score); 
        initSnake(); // Reiniciar automáticamente
        return;
    }

    // 8. Añadir la nueva cabeza al frente
    snake.unshift(newHead);
}