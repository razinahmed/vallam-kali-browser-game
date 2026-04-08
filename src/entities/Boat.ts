import { Vector2D } from '../utils/Vector2D';
import { PowerUpType } from '../types';

export abstract class Boat {
  position: Vector2D;
  velocity: Vector2D;
  angle: number = 0;
  health: number = 100;
  stamina: number = 100;
  shielded: boolean = false;
  isAI: boolean = false;

  abstract readonly name: string;
  abstract readonly length: number;
  abstract readonly width: number;
  abstract readonly maxSpeed: number;
  abstract readonly acceleration: number;
  abstract readonly agility: number;
  abstract readonly rowerCount: number;
  abstract readonly color: string;

  private speedBoostTimer: number = 0;
  private originalMaxSpeed: number = 0;

  constructor(x: number, y: number) {
    this.position = new Vector2D(x, y);
    this.velocity = new Vector2D(0, 0);
  }

  updatePowerUps(deltaTime: number): void {
    if (this.speedBoostTimer > 0) {
      this.speedBoostTimer -= deltaTime;
      if (this.speedBoostTimer <= 0) {
        this.speedBoostTimer = 0;
        (this as any)._boostedMaxSpeed = undefined;
      }
    }
  }

  applyPowerUp(type: PowerUpType): void {
    switch (type) {
      case PowerUpType.SPEED_BOOST:
        this.speedBoostTimer = 5;
        this.originalMaxSpeed = this.maxSpeed;
        break;
      case PowerUpType.SHIELD:
        this.shielded = true;
        break;
      case PowerUpType.ROWER_STAMINA:
        this.stamina = Math.min(100, this.stamina + 30);
        break;
    }
  }

  takeDamage(amount: number): void {
    if (this.shielded) {
      this.shielded = false;
      return;
    }
    this.health = Math.max(0, this.health - amount);
  }

  get effectiveMaxSpeed(): number {
    if (this.speedBoostTimer > 0) {
      return this.maxSpeed * 1.5;
    }
    return this.maxSpeed;
  }

  get radius(): number {
    return this.width / 2;
  }
}
