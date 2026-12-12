let backgroundImage;
let x = 162;
let y = 450;
import Character from "./character.js";
import Button from "./button.js";
import Platform from "./Platform.js";

const gameState = {
  win: "gameWon",
  lose: "gameLose",
  intro: "gameIntro",
  active: "gameActive",
};

let currentGameState = gameState.intro;

function preload() {
  backgroundImage = loadImage("assets/game_background.jpg");
}

const player = new Character(x, y);
const startButton = new Button(105, 295, 150, 50, "Start Game");
const retryButton = new Button(105, 360, 150, 50, "Play Again");
const platforms = [
  new Platform(80, 520, 140, 20, "normal"),
  new Platform(30, 395, 140, 20, "normal"),
  new Platform(190, 270, 140, 20, "moving"),
  new Platform(60, 145, 140, 20, "breakable"),
  new Platform(170, 20, 140, 20, "normal"),
];

function setup() {
  createCanvas(360, 640);
}

function draw() {
  background(backgroundImage);

  if (currentGameState === gameState.intro) {
    startButton.draw();
  } else if (currentGameState === gameState.active) {
    let previousBottom = player.y + player.h;

    player.fall();
    if (keyIsDown(LEFT_ARROW)) {
      player.moveLeft();
    }
    if (keyIsDown(RIGHT_ARROW)) {
      player.moveRight();
    }

    if (player.y < 300) {
      const scrollAmount = 300 - player.y;
      player.y = 300;
      previousBottom += scrollAmount;

      for (const p of platforms) {
        p.yPos += scrollAmount;

        if (p.yPos > 640) {
          p.resetToTop(0, 360);
        }
      }
    }

    player.draw();
    for (const p of platforms) {
      p.update();
      p.draw();

      if (!p.broken && player.isLandingOn(p, previousBottom)) {
        player.y = p.yPos - player.h;
        player.jump();

        if (p.type === "breakable") {
          p.broken = true;
        }
      }
    }

    player.draw();

    if (player.y > height) {
      currentGameState = gameState.lose;
    }
  } else if (currentGameState === gameState.lose) {
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(32);
    text("Game Over", width / 2, height / 2);

    retryButton.draw();
  }
}

function resetGame() {
  player.x = 162;
  player.y = 450;

  platforms[0].xPos = 80;
  platforms[0].yPos = 520;
  platforms[1].xPos = 30;
  platforms[1].yPos = 395;
  platforms[2].xPos = 190;
  platforms[2].yPos = 270;
  platforms[3].xPos = 60;
  platforms[3].yPos = 145;
  platforms[3].broken = false;
  platforms[4].xPos = 170;
  platforms[4].yPos = 20;

  currentGameState = gameState.active;
}

function mouseClicked() {
  if (currentGameState === gameState.intro && startButton.mouseClicked()) {
    currentGameState = gameState.active;
  } else if (
    currentGameState === gameState.lose &&
    retryButton.mouseClicked()
  ) {
    resetGame();
  }
}
