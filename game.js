const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = 360;
canvas.height = 640;

// ------------------------
// WORLD
// ------------------------

const WORLD_WIDTH = 2400;
const GROUND_Y = 560;

let cameraX = 0;

// ------------------------
// PLAYER
// ------------------------

const player = {
  x: 60,
  y: GROUND_Y - 40,
  w: 28,
  h: 40,
  speed: 2.5
};

// ------------------------
// DRAW
// ------------------------

function drawSky() {
  ctx.fillStyle = "#7ec8ff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawGround() {
  ctx.fillStyle = "#5ab552";
  ctx.fillRect(-cameraX, GROUND_Y, WORLD_WIDTH, 80);
}

function drawPlayer() {

  const screenX = player.x - cameraX;

  // body
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(screenX, player.y, player.w, player.h);

  // backpack
  ctx.fillStyle = "#d62d2d";
  ctx.fillRect(screenX - 6, player.y + 4, 6, 20);

  // head
  ctx.fillStyle = "#f2c38b";
  ctx.fillRect(screenX + 6, player.y - 10, 16, 10);

}

function updatePlayer() {

  player.x += player.speed;

  if (player.x > WORLD_WIDTH - 100) {
      player.x = 60;
      cameraX = 0;
  }

}

function updateCamera() {

    const DEAD_ZONE = 140;

    if(player.x - cameraX > DEAD_ZONE){

        cameraX = player.x - DEAD_ZONE;

    }

    if(cameraX < 0)
        cameraX = 0;

}

function draw(){

    updatePlayer();
    updateCamera();

    drawSky();
    drawGround();
    drawPlayer();

    requestAnimationFrame(draw);

}

draw();