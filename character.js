export default class Character {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.w = 35; // Character width
    this.h = 45; // Character height
    this.velocityY = 0;
    this.gravity = 0.4;
  }

  draw() {
    // Spikes
    stroke(0);
    for (let a = 0; a < TWO_PI; a += 0.18) {
      line(
        this.x + 17,
        this.y + 15,
        this.x + 17 + cos(a) * 17,
        this.y + 15 + sin(a) * 17,
      );
    }

    //Character
    fill(0);
    noStroke();
    circle(this.x + 17, this.y + 15, 30);

    //Eyes
    fill(255);
    circle(this.x + 13, this.y + 15, 5); //left
    circle(this.x + 21, this.y + 15, 5); //right

    fill(0);
    circle(this.x + 20, this.y + 15, 2); //right-pupil
    circle(this.x + 14, this.y + 15, 2); //left-pupil

    // Legs
    stroke(0);
    strokeWeight(1.5);
    noFill();

    //Left
    beginShape();
    vertex(this.x + 11, this.y + 28); // Begin
    vertex(this.x + 7, this.y + 34); // Knee
    vertex(this.x + 11, this.y + 40); // End
    endShape();

    //Right
    beginShape();
    vertex(this.x + 23, this.y + 28); // Begin
    vertex(this.x + 27, this.y + 34); // Knee
    vertex(this.x + 23, this.y + 40); // End
    endShape();
  } // Is this supposed to be our character?

  jump() {
    this.velocityY = -12; //Makes the character jump automatically
  }

  fall() {
    this.velocityY += this.gravity;
    this.y += this.velocityY;
  }

  moveLeft() {
    this.x -= 5;
  }

  moveRight() {
    this.x += 5;
  }

  // Checks if feet hit the top of a platform while falling downward
  isLandingOn(platform, previousBottom) {
    const bottom = this.y + this.h;
    return (
      this.velocityY > 0 && // Only trigger when falling down, not jumping up
      previousBottom <= platform.yPos && // Feet were above platform last frame
      bottom >= platform.yPos && // Feet reached or passed platform top this frame
      this.x + this.w >= platform.xPos && // Horizontally overlapping
      this.x <= platform.xPos + platform.width
    );
  }
}
