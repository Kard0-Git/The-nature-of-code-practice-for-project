
//Random walk program to review the basics
let walker

function setup() {
  createCanvas(400, 400);
  walker = new Walker(createVector(width/2,height/2))
  
}

function draw() {
  background(0)
  walker.show()
  walker.move()
}
