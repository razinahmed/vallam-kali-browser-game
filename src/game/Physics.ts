import { Boat } from '../entities/Boat';
import { Obstacle } from '../entities/Obstacle';
import { PowerUp } from '../entities/PowerUp';
import { InputHandler } from './InputHandler';
import { Water } from '../environment/Water';
import { Vector2D } from '../utils/Vector2D';
import { PHYSICS } from '../utils/Constants';

export class Physics {
  updateBoat(boat: Boat, input: InputHandler, water: Water, deltaTime: number): void {
    // Steering
    if (input.steeringLeft) {
      boat.angle -= boat.agility * deltaTime;
    }
    if (input.steeringRight) {
      boat.angle += boat.agility * deltaTime;
    }

    // Acceleration
    if (input.accelerating) {
      const staminaFactor = boat.stamina / 100;
      const accelMagnitude = boat.acceleration * staminaFactor;
      boat.velocity.x += Math.sin(boat.angle) * accelMagnitude * deltaTime;
      boat.velocity.y -= Math.cos(boat.angle) * accelMagnitude * deltaTime;
      boat.stamina = Math.max(0, boat.stamina - PHYSICS.STAMINA_DRAIN * deltaTime);
    }

    // Braking
    if (input.braking) {
      boat.velocity.x *= 1 - PHYSICS.BRAKE_FACTOR * deltaTime;
      boat.velocity.y *= 1 - PHYSICS.BRAKE_FACTOR * deltaTime;
    }

    // Stamina recovery when not accelerating
    if (!input.accelerating) {
      boat.stamina = Math.min(100, boat.stamina + PHYSICS.STAMINA_RECOVERY * deltaTime);
    }

    // Water drag
    this.applyWaterDrag(boat, deltaTime);

    // Water current from wave simulation
    const current = water.getCurrentAt(boat.position.x, boat.position.y);
    boat.velocity.x += current.x * deltaTime;
    boat.velocity.y += current.y * deltaTime;

    // Speed cap
    const speed = boat.velocity.magnitude();
    if (speed > boat.maxSpeed) {
      boat.velocity.x = (boat.velocity.x / speed) * boat.maxSpeed;
      boat.velocity.y = (boat.velocity.y / speed) * boat.maxSpeed;
    }

    // Update position
    boat.position.x += boat.velocity.x * deltaTime;
    boat.position.y += boat.velocity.y * deltaTime;

    // Update power-up timers
    boat.updatePowerUps(deltaTime);
  }

  updateAIBoat(boat: Boat, water: Water, deltaTime: number): void {
    // Simple AI: move forward with slight random steering
    const staminaFactor = boat.stamina / 100;
    const accelMagnitude = boat.acceleration * staminaFactor * 0.7;

    boat.velocity.y -= accelMagnitude * deltaTime;
    boat.angle += (Math.random() - 0.5) * 0.5 * deltaTime;

    boat.stamina = Math.max(10, boat.stamina - PHYSICS.STAMINA_DRAIN * 0.5 * deltaTime);

    this.applyWaterDrag(boat, deltaTime);

    const current = water.getCurrentAt(boat.position.x, boat.position.y);
    boat.velocity.x += current.x * deltaTime;
    boat.velocity.y += current.y * deltaTime;

    const speed = boat.velocity.magnitude();
    if (speed > boat.maxSpeed * 0.8) {
      boat.velocity.x = (boat.velocity.x / speed) * boat.maxSpeed * 0.8;
      boat.velocity.y = (boat.velocity.y / speed) * boat.maxSpeed * 0.8;
    }

    boat.position.x += boat.velocity.x * deltaTime;
    boat.position.y += boat.velocity.y * deltaTime;
  }

  private applyWaterDrag(boat: Boat, deltaTime: number): void {
    const speed = boat.velocity.magnitude();
    if (speed > 0) {
      const dragForce = PHYSICS.WATER_DRAG * speed * speed;
      const dragRatio = Math.max(0, 1 - (dragForce * deltaTime) / speed);
      boat.velocity.x *= dragRatio;
      boat.velocity.y *= dragRatio;
    }
  }

  checkCollision(boat: Boat, entity: { position: Vector2D; radius?: number }): boolean {
    const dx = boat.position.x - entity.position.x;
    const dy = boat.position.y - entity.position.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const collisionRadius = (boat.width / 2) + (entity.radius ?? 15);
    return distance < collisionRadius;
  }
}
