<!DOCTYPE html >
    <html lang="es" >
        <head>
        <meta charset="UTF-8" >
            <title>Car Race < /title>
                < style >
                body {
    margin: 0;
    background: black;
    overflow: hidden;
    color: white;
    font - family: Arial;
}
canvas {
    display: block;
    margin: auto;
    background: #222;
}
</style>
    < /head>
    < body >

    <canvas id="game" width = "400" height = "600" > </canvas>

        < script >
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// 🚗 Jugador
let car = {
    x: 180,
    y: 500,
    width: 40,
    height: 70,
    speed: 5
};

// 🚧 Obstáculo
let obstacle = {
    x: Math.random() * 360,
    y: -80,
    width: 40,
    height: 70,
    speed: 4
};

let score = 0;
let gameOver = false;

// 🎵 Sonido simple
const audio = new Audio("https://www.soundjay.com/button/sounds/button-3.mp3");
audio.loop = true;
audio.volume = 0.3;
audio.play();

// 🎮 Teclado
let keys = {};
document.addEventListener("keydown", e => keys[e.key] = true);
document.addEventListener("keyup", e => keys[e.key] = false);

// 🔁 Loop principal
function gameLoop() {
    if (gameOver) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Movimiento del carro
    if (keys["ArrowLeft"] && car.x > 0) car.x -= car.speed;
    if (keys["ArrowRight"] && car.x < canvas.width - car.width) car.x += car.speed;
    if (keys["ArrowUp"] && car.y > 0) car.y -= car.speed;
    if (keys["ArrowDown"] && car.y < canvas.height - car.height) car.y += car.speed;

    // Obstáculo
    obstacle.y += obstacle.speed;

    if (obstacle.y > canvas.height) {
        obstacle.y = -80;
        obstacle.x = Math.random() * 360;
        score++;
        obstacle.speed += 0.3; // más difícil
    }

    // Colisión
    if (
        car.x < obstacle.x + obstacle.width &&
        car.x + car.width > obstacle.x &&
        car.y < obstacle.y + obstacle.height &&
        car.y + car.height > obstacle.y
    ) {
        gameOver = true;
        audio.pause();
        alert("💥 GAME OVER\nPuntaje: " + score);
        location.reload();
    }

    // Dibujar carro
    ctx.fillStyle = "red";
    ctx.fillRect(car.x, car.y, car.width, car.height);

    // Dibujar obstáculo
    ctx.fillStyle = "yellow";
    ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);

    // Puntaje
    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText("Score: " + score, 10, 30);

    requestAnimationFrame(gameLoop);
}

gameLoop();
</script>

    < /body>
    < /html>
basic.forever(function () {
	
})
