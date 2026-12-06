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
const startButton = new Button(105, 295, 150, 50); // Create a new button instance - (x, y) klopt nog niet volgens mij
const platforms = [
  new Platform(80, 520, 140, 20, "normal"), // Bottom platform (safe!)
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
    let previousBottom = player.y + player.h; // Save feet position before gravity moves the player

    player.fall(); // Apply gravity and left/right steering
    if (keyIsDown(LEFT_ARROW)) {
      player.moveLeft();
    }
    if (keyIsDown(RIGHT_ARROW)) {
      player.moveRight();
    }

    // 1. Move platforms down when player climbs above the halfway mark (y < 300)
    if (player.y < 300) {
      const scrollAmount = 300 - player.y;
      player.y = 300; // Keep player in the middle
      previousBottom += scrollAmount; // Keeps collision accurate while scrolling

      for (const p of platforms) {
        p.yPos += scrollAmount; // Push platform down

        // If platform goes off the bottom of the 640px canvas, reset it to the top
        if (p.yPos > 640) {
          p.resetToTop(0, 360); // Uses your built-in method & resets p.broken!
        }
      }
    }

    player.draw();
    // 2. Draw every platform in the array
    for (const p of platforms) {
      p.update(); // Moves "moving" platforms side-to-side
      p.draw();

      if (!p.broken && player.isLandingOn(p, previousBottom)) {
        if (p.type === "breakable") {
          p.broken = true; // Breaks without bouncing
        } else {
          player.y = p.yPos - player.h;
          player.jump();
        }
      }
    }

    
    // Draw every platform in the array
    for (const p of platforms) {
      p.draw();

      if (player.isLandingOn(p, previousBottom)) {
        player.y = p.yPos - player.h; // Snap feet cleanly to the top of the platform
        player.jump(); // Trigger the upward bounce!
      }
    }
  }
}

// This ONLY runs at the exact moment you click your mouse
function mouseClicked() {
  if (currentGameState === gameState.intro && startButton.mouseClicked()) {
    currentGameState = gameState.active;
  }
}
