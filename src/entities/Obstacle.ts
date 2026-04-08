import { Vector2D } from '../utils/Vector2D';
import { Boat } from './Boat';
import { ObstacleType } from '../types';

const OBSTACLE_TYPES: ObstacleType[] = ['log', 'rock', 'lilypad'];

const OBSTACLE_CONFIG: Record<ObstacleType, { damage: number; speedReduction: number; radius: number }> = {
  log: { damage: 10, speedReduction: 0.4, radius: 20 },
  rock: { damage: 30, speedReduction: 1.0, radius: 15 },
  lilypad: { damage: 0, speedReduction: 0.1, radius: 12 },
};

export class Obstacle {
  position: Vector2D;
  type: ObstacleType;
  active: boolean = true;
  radius: number;
  private speed: number;

  constructor(x: number, y: number) {
    this.position = new Vector2D(x, y);
    this.type = OBSTACLE_TYPES[Math.floor(Math.random() * OBSTACLE_TYPES.length)];
    this.radius = OBSTACLE_CONFIG[this.type].radius;
    this.speed = 30 + Math.random() * 40;
  }

  update(deltaTime: number): void {
    this.position.y += this.speed * deltaTime;
  }

  applyEffect(boat: Boat): void {
    const config = OBSTACLE_CONFIG[this.type];
    boat.takeDamage(config.damage);
    boat.velocity.x *= (1 - config.speedReduction);
    boat.velocity.y *= (1 - config.speedReduction);
  }
}
