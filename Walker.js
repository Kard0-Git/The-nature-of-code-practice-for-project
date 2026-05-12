
//The walker class/entity

class Walker{
    constructor(position){
        this.position = position
        this.vel = createVector(-1,-1)
        this.r = 30
    }

    show(){
        stroke(255)
        strokeWeight(2)
        ellipse(this.position.x,this.position.y,this.r)
    }

    move(){
      this.position.add(this.vel)
    }
}