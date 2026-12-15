import { fill, noStroke } from "https://cdn.jsdelivr.net/gh/justusscott03/PJSLibrary@1.1.3/colors.js";
import { Motor } from "./Motors.js";
import { Vector2 } from "./Vector2.js";
import { ellipse, rect } from "https://cdn.jsdelivr.net/gh/justusscott03/PJSLibrary@1.1.3/shapes.js";
import { Game } from "./Game.js";
import { constrain } from "https://cdn.jsdelivr.net/gh/justusscott03/PJSLibrary@1.1.3/math.js";
import { Collider, RectCollider } from "./Collision.js";

type PlayerConfig = {
    x: number,
    y: number
};

// Just a type for now, maybe make a full class later
export type Entity = {
    pos: Vector2,
    collider: RectCollider // Every entity implements it's own collider instance
};

export class Player implements Entity {
    //vel: Vector2 - rather than store velocity on player, just request it from the motor
    motor: Motor;

    collider: RectCollider;

    pos: Vector2;
    w: number;
    h: number;
    speed: number;
    // maxJump: number;
    // falling: boolean;

    // Jump settings
    isJumping: boolean = false;
    jumpForce: number = -1000;
    canJump: boolean = true;
    maxJumps: number = 2; // Default 1. Wall jump and grounded jump use that 1. Double jump will make it 2
    jumpsUsed: number = 0;
    finishJumpVelocityThreshold: number = -30;

    constructor(config: PlayerConfig) {
        this.pos = new Vector2(config.x, config.y); // Make sure this is before motor

        this.w = 63;
        this.h = 132;
        this.speed = 300;
        // this.maxJump = -12;
        // this.falling = false;
        // this.jumpForce = -1000;

        this.collider = new RectCollider(this.pos.x, this.pos.y, this.w, this.h);

        this.motor = new Motor(this);
    }
    display() {
        noStroke();
        fill(255);
        rect(this.pos.x, this.pos.y, this.w, this.h);

        // Temporary: draw collider
        this.collider.draw();
    }
    move() {
        const keys = Game.Instance.keys;
        const vel = this.motor.vel;

        if (keys.press('right')) {
            this.motor.setVelocityX(this.speed);
        }
        else if (keys.press('left')) {
            this.motor.setVelocityX(-this.speed);
        }
        else {
            this.motor.setVelocityX(0);
        }
        
        if (keys.press('up') && this.canJump && !this.isJumping) {
            this.jumpsUsed++;
            this.motor.setVelocityY(this.jumpForce);
            this.isJumping = true;
        }

        // Variable jump height
        if (keys.release('up')) {
            this.isJumping = false;
            if (vel.y < this.finishJumpVelocityThreshold)
                this.motor.setVelocityY(-vel.y / 3);
        }
    }
    attack() { }
    update() {
        // For now, player can jump if it has an available jump.
        // Eventually might add things like coyote time, jump buffer, etc
        this.canJump = this.jumpsUsed < this.maxJumps;
        if (this.motor.grounded) this.jumpsUsed = 0;

        //console.log(this.canJump);

        this.move();
        this.motor.update();
    }
    run(){
        this.update();
        this.display();
    }
}