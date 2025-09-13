const elementForScore1 = document.getElementById('score1')
const elementForScore2 = document.getElementById('score2')



const createPlayer = (position, color) => {
    const player = document.createElement('div')

    player.classList.add('player')
    player.style.left = position + '%';
    player.style.background = color;
    document.body.appendChild(player);
    return player
}



const defaltMovement = {
    up: false,
    down: false,
    left: false,
    right: false
}
const player1Movement = { ...defaltMovement }
const player2Movement = { ...defaltMovement }
const generateRandomPosition = (block) => {
    const position = {
        top: Math.random() * (window.innerHeight - block.offsetHeight),
        left: Math.random() * (window.innerWidth - block.offsetWidth)
    }
   

    block.style.top = position.top + 'px'
    block.style.left = position.left + 'px';
    const startGame = (player1, player2) => {

        document.addEventListener('keydown',handleKeydown);
        document.addEventListener('keyup',handleKeyup)

        const gameLoop = () =>{
            movePlayers(player1,player1Movement,player2, player2Movement)
            requestAnimationFrame(gameLoop)
        }
    gameLoop()
    }
}

const createObject = () => {
    const object = document.createElement('div')
    object.classList.add('object');
    document.body.appendChild(object);
    return object
}
function movePlayers(player1, player1Movement, player2, player2Movement) {
    if (player1Movement.up) player1.style.top = parseInt(player1.style.top) - STEP + "px";
    if (player1Movement.down) player1.style.top = parseInt(player1.style.top) + STEP + "px";
    if (player1Movement.left) player1.style.left = parseInt(player1.style.left) - STEP + "px";
    if (player1Movement.right) player1.style.left = parseInt(player1.style.left) + STEP + "px";
    if (player2Movement.up) player2.style.top = parseInt(player2.style.top) - STEP + "px";
    if (player2Movement.down) player2.style.top = parseInt(player2.style.top) + STEP + "px";
    if (player2Movement.left) player2.style.left = parseInt(player2.style.left) - STEP + "px";
    if (player2Movement.right) player2.style.left = parseInt(player2.style.left) + STEP + "px";
}

function handleKeydown(event) {
    if (event.key === "a" || event.key === "A") { // A
        player1Movement.left = true;
    } else if (event.key === "d" || event.key === "D") { // D
        player1Movement.right = true;
    } else if (event.key === "w" || event.key === "W") { // W
        player1Movement.up = true;
    } else if (event.key === "s" || event.key === "S") { // S
        player1Movement.down = true;
    } else if (event.keyCode === 37) { // Вліво
        player2Movement.left = true;
    } else if (event.keyCode === 39) { // Вправо
        player2Movement.right = true;
    } else if (event.keyCode === 38) { // Вгору
        player2Movement.up = true;
    } else if (event.keyCode === 40) { // Вниз
        player2Movement.down = true;
    }
}

function handleKeyup(event) {
    if (event.key === "a" || event.key === "A") { // A
        player1Movement.left = false;
    } else if (event.key === "d" || event.key === "D") { // D
        player1Movement.right = false;
    } else if (event.key === "w" || event.key === "W") { // W
        player1Movement.up = false;
    } else if (event.key === "s" || event.key === "S") { // S
        player1Movement.down = false;
    } else if (event.keyCode === 37) { // Вліво
        player2Movement.left = false;
    } else if (event.keyCode === 39) { // Вправо
        player2Movement.right = false;
    } else if (event.keyCode === 38) { // Вгору
        player2Movement.up = false;
    } else if (event.keyCode === 40) { // Вниз
        player2Movement.down = false;
    }
}
document.addEventListener('DOMContentLoaded', () => {
    const player1 = createPlayer(48, 'yellow');
    const player2 = createPlayer(52, 'orange');
    const object = createObject();
    generateRandomPosition(object);
    generateRandomPosition(player1);
    generateRandomPosition(player2);

    let scoreForPlayer1 = 0;
    let scoreForPlayer2 = 0;

    startGame(player1, player2);
})