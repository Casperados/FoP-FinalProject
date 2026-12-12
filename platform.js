export default class Platform {
  xPos;
  yPos;
  width;
  height;

  constructor(x, y, width, height, type = "normal") {
    this.xPos = x;
    this.yPos = y;
    this.width = width;
    this.height = height;
    this.type = type; // normal, moving, breakable
    this.speed = 2;
    this.broken = false;
  }

  
  update() {
    if (this.type === "moving") {
      this.xPos += this.speed;

      if (this.xPos <= 0 || this.xPos + this.width >= 360) {
        this.speed *= -1;
      }
    }
  }

  draw() {
    if (this.broken) return; 

    noStroke();

    if (this.type === "breakable") {
      //  breakable platforms
      fill("#b08968");
      rect(this.xPos, this.yPos, this.width, this.height, 8);
    } else if (this.type === "moving") {
      // moving platforms
      fill("#7f5539");
      rect(this.xPos, this.yPos, this.width, this.height, 8);
      fill("#4ea8de");
      rect(this.xPos, this.yPos, this.width, this.height * 0.25, 8);
    } else {
      //   normal platforms
      fill("#7f5539");
      rect(this.xPos, this.yPos, this.width, this.height, 8);
      fill("#6a994e");
      rect(this.xPos, this.yPos, this.width, this.height * 0.25, 8);
    }
  }

  resetToTop(newY, canvasWidth) {
    this.yPos = newY;
    this.xPos = random(0, canvasWidth - this.width);
    this.broken = false; 
  }
}