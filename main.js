// Background - variable "backgroundImage"
let backgroundImage;
let x = 162;
let y = 450;
import Character from "./character.js";
import Button from "./button.js";
import Platform from "./Platform.js";

// Overview of States available for Game
const gameState = {
  win: "gameWon",
  lose: "gameLose",
  intro: "gameIntro",
  active: "gameActive",
};

//  Sets the current gameState, "intro" means "gameIntro"
let currentGameState = gameState.intro;

function preload() {
  backgroundImage = loadImage("assets/game_background.jpg");
}

const player = new Character(x, y); // Create a new character instance
const startButton = new Button(105, 295, 150, 50, "Start Game"); // Create a new button instance - (x, y) klopt nog niet volgens mij
const retryButton = new Button(105, 360, 150, 50, "Play Again"); // Positioned below "Game Over" text
const platforms = [
  new Platform(80, 520, 140, 20), // Bottom platform (centered)
  new Platform(30, 395, 140, 20),
  new Platform(190, 270, 140, 20),
  new Platform(60, 145, 140, 20),
  new Platform(170, 20, 140, 20),
];

function setup() {
  createCanvas(360, 640);
}

function draw() {
  background(backgroundImage);

  if (currentGameState === gameState.intro) {
    startButton.draw();
  } else if (currentGameState === gameState.active) {
    const previousBottom = player.y + player.h; // Save feet position before gravity moves the player

    player.fall(); // Apply gravity and left/right steering
    if (keyIsDown(LEFT_ARROW)) {
      player.moveLeft();
    }
    if (keyIsDown(RIGHT_ARROW)) {
      player.moveRight();
    }

    if (player.y < 300) {
      // Move platforms down when player climbs above the halfway mark (y < 300)
      const scrollAmount = 300 - player.y;
      player.y = 300; // Keep player in the middle

      for (const p of platforms) {
        p.yPos += scrollAmount; // Push platform down

        // If platform goes off the bottom of the 640px canvas, reset it to the top
        if (p.yPos > 640) {
          p.yPos = 0;
          p.xPos = random(0, 360 - 140); // Random X (assuming xPos is the property name)
        }
      }
    }

    for (const p of platforms) {
      //Draw every platform in the array
      p.draw();

      if (player.isLandingOn(p, previousBottom)) {
        player.y = p.yPos - player.h;
        player.jump();
      }
    }

    player.draw();

    if (player.y > height) {
      // Check if player fell off the bottom of the screen

      currentGameState = gameState.lose;
    }
  } else if (currentGameState === gameState.lose) {
    // Draw your end screen here
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(32);
    text("Game Over", width / 2, height / 2);

    retryButton.draw();
  }
}

function resetGame() {
  //Reset player position and velocity
  player.x = 162;
  player.y = 450;

  //Reset platforms to their starting positions
  platforms[0].xPos = 80;
  platforms[0].yPos = 520;
  platforms[1].xPos = 30;
  platforms[1].yPos = 395;
  platforms[2].xPos = 190;
  platforms[2].yPos = 270;
  platforms[3].xPos = 60;
  platforms[3].yPos = 145;
  platforms[4].xPos = 170;
  platforms[4].yPos = 20;

  //Switch back to active gameplay
  currentGameState = gameState.active;
}

// This ONLY runs at the exact moment you click your mouse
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
