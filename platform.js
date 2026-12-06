export default class Platform {
  xPos;
  yPos;
  width;
  height;

  constructor(x, y, width, height) {
    this.xPos = x;
    this.yPos = y;
    this.width = width;
    this.height = height;
  }

  draw() {
    noStroke();

    // 1. Earth soil base
    fill("#7f5539");
    rect(this.xPos, this.yPos, this.width, this.height, 8);

    // 2. Grass cap along the top (25% of the platform's height)
    fill("#6a994e");
    rect(this.xPos, this.yPos, this.width, this.height * 0.25, 8);
  }

  // Moves the platform back above the screen at a new random X position
  resetToTop(newY, canvasWidth) {
    this.yPos = newY;
    this.xPos = random(0, canvasWidth - this.width);
  }
}
