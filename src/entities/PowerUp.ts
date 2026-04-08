import { Vector2D } from '../utils/Vector2D';
import { Boat } from './Boat';
import { PowerUpType } from '../types';

const POWERUP_CONFIGS: { type: PowerUpType; color: string; icon: string }[] = [
  { type: PowerUpType.SPEED_BOOST, color: '#ff4444', icon: '>' },
  { type: PowerUpType.SHIELD, color: '#4488ff', icon: 'O' },
  { type: PowerUpType.ROWER_STAMINA, color: '#44ff44', icon: '+' },
];

export class PowerUp {
  position: Vector2D;
  type: PowerUpType;
  color: string;
  icon: string;
  active: boolean = true;
  radius: number = 14;
  private speed: number = 40;

  constructor(x: number, y: number) {
    const config = POWERUP_CONFIGS[Math.floor(Math.random() * POWERUP_CONFIGS.length)];
    this.position = new Vector2D(x, y);
    this.type = config.type;
    this.color = config.color;
    this.icon = config.icon;
  }

  update(deltaTime: number): void {
    this.position.y += this.speed * deltaTime;
  }

  applyEffect(boat: Boat): void {
    boat.applyPowerUp(this.type);
  }
}
