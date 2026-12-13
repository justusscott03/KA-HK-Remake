import { Collider, CollisionMap, RectCollider } from "./Collision.js";
import { Game } from "./Game.js";
import { Entity } from "./Player.js";
import { Time } from "./Time.js";
import { Vector2 } from "./Vector2.js";

// I think it's unnecessary to store velocity and position in both target and motor. 
// Velocity is part of motor, while position is part of the entity.
// Also, there a mismatches between simply using an { x, y } object versus using a Vector2, so I made it more consistent
const PhysicsConfig = {
    gravity: 1800
};

export class Motor {
    target: Entity;
    collider: RectCollider;
    collisionMap: CollisionMap;
    worldColliders: Collider[];

    vel: Vector2;

    grounded: boolean = false;

    constructor(
        target: Entity
        // collider: RectCollider,
        // collisionMap: CollisionMap,
        // worldColliders: Collider[]
    ) {
        this.target = target;
        // Entity defines it's own collider and passes it to the motor for collision resolution
        this.collider = target.collider;

        // Use game singleton to access collisionMap and worldColliders. Maybe there's better architecture later
        this.collisionMap = Game.Instance.collisionMap;
        this.worldColliders = Game.Instance.worldColliders;

        // this.worldColliders = worldColliders;

        this.vel = new Vector2(0, 0);
    }

    stop(): void {
        this.vel.set(0, 0);
    }

    update(): void {
        this.grounded = false;

        this.vel.y += PhysicsConfig.gravity * Time.deltaTime;

        this.moveX();
        this.moveY();
    }

    private moveX(): void {
        const dx = this.vel.x * Time.deltaTime;
        if (dx === 0) return;

        const currentX = this.target.pos.x;
        const desiredX = currentX + dx;
        let resolvedX = desiredX;

        const proposed = this.collider.getBoundsAt(
            desiredX,
            this.target.pos.y
        );

        for (const other of this.worldColliders) {
            if (other === this.collider) continue;
            if (!(other instanceof RectCollider)) continue;
            if (!this.collisionMap.check(proposed, other)) continue;

            if (dx > 0) {
                resolvedX = Math.min(
                    resolvedX,
                    other.x - this.collider.width
                );
            } 
            else {
                resolvedX = Math.max(
                    resolvedX,
                    other.x + other.width
                );
            }
        }

        if (resolvedX !== desiredX) {
            this.vel.x = 0;
        }

        this.target.pos.x = resolvedX;
        this.collider.x = resolvedX;
    }

    private moveY(): void {
        const dy = this.vel.y * Time.deltaTime;
        if (dy === 0) return;

        const currentY = this.target.pos.y;
        const desiredY = currentY + dy;
        let resolvedY = desiredY;

        const proposed = this.collider.getBoundsAt(
            this.target.pos.x,
            desiredY
        );

        for (const other of this.worldColliders) {
            if (other === this.collider) continue;
            if (!(other instanceof RectCollider)) continue;
            if (!this.collisionMap.check(proposed, other)) continue;

            if (dy > 0) {
                // Moving downward: land on top of the obstacle
                resolvedY = Math.min(
                    resolvedY,
                    other.y - this.collider.height
                );
            } else {
                // Moving upward: hit the underside of the obstacle
                resolvedY = Math.max(
                    resolvedY,
                    other.y + other.height
                );
            }
        }

        if (resolvedY !== desiredY) {
            this.vel.y = 0;

            if (dy > 0) {
                this.grounded = true;
            }
        }

        this.target.pos.y = resolvedY;
        this.collider.y = resolvedY;
    }

    // No accelerate method for now
    // accelerate(targetVel: Vector2, time: number): void {
    //     this.vel = new Vector2(
    //         (targetVel.x - this.vel.x) / time,
    //         (targetVel.y - this.vel.y) / time
    //     );
    // }

    applyForce(force: Vector2): void {
        this.vel = Vector2.add(this.vel, force);
    }

    setVelocity(newVel: Vector2): void {
        this.vel.set(newVel.x, newVel.y);
    }

    setVelocityX(velX: number) {
        this.vel.set(velX, this.vel.y);
    }

    setVelocityY(velY: number) {
        this.vel.set(this.vel.x, velY);
    }
}