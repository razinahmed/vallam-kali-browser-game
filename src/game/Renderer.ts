import { Boat } from '../entities/Boat';
import { Obstacle } from '../entities/Obstacle';
import { PowerUp } from '../entities/PowerUp';
import { COLORS } from '../utils/Constants';

export class Renderer {
  private ctx: CanvasRenderingContext2D;
  private width: number;
  private height: number;

  constructor(ctx: CanvasRenderingContext2D, width: number, height: number) {
    this.ctx = ctx;
    this.width = width;
    this.height = height;
  }

  resize(width: number, height: number): void {
    this.width = width;
    this.height = height;
  }

  renderBoat(boat: Boat): void {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(boat.position.x, boat.position.y);
    ctx.rotate(boat.angle);

    const halfLength = boat.length / 2;
    const halfWidth = boat.width / 2;

    // Hull
    ctx.beginPath();
    ctx.moveTo(0, -halfLength);
    ctx.bezierCurveTo(halfWidth, -halfLength * 0.6, halfWidth, halfLength * 0.6, halfWidth * 0.3, halfLength);
    ctx.lineTo(-halfWidth * 0.3, halfLength);
    ctx.bezierCurveTo(-halfWidth, halfLength * 0.6, -halfWidth, -halfLength * 0.6, 0, -halfLength);
    ctx.closePath();

    ctx.fillStyle = boat.color;
    ctx.fill();
    ctx.strokeStyle = COLORS.BOAT_OUTLINE;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Decorative bow
    ctx.beginPath();
    ctx.moveTo(0, -halfLength);
    ctx.lineTo(0, -halfLength - 8);
    ctx.strokeStyle = COLORS.GOLD;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Rower indicators
    const rowerCount = Math.min(boat.rowerCount, 10);
    const spacing = (boat.length * 0.6) / rowerCount;
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < rowerCount; i++) {
      const y = -halfLength * 0.5 + i * spacing;
      ctx.fillRect(-halfWidth * 0.5, y, 2, 3);
      ctx.fillRect(halfWidth * 0.5 - 2, y, 2, 3);
    }

    // Shield indicator
    if (boat.shielded) {
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(halfLength, halfWidth) + 5, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0, 200, 255, 0.6)';
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    ctx.restore();

    // Health bar
    if (!boat.isAI) {
      const barWidth = 40;
      const barHeight = 4;
      const barX = boat.position.x - barWidth / 2;
      const barY = boat.position.y + halfLength + 10;

      ctx.fillStyle = '#333333';
      ctx.fillRect(barX, barY, barWidth, barHeight);
      ctx.fillStyle = boat.health > 50 ? '#00ff00' : boat.health > 25 ? '#ffaa00' : '#ff0000';
      ctx.fillRect(barX, barY, barWidth * (boat.health / 100), barHeight);
    }
  }

  renderObstacle(obstacle: Obstacle): void {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(obstacle.position.x, obstacle.position.y);

    switch (obstacle.type) {
      case 'log':
        ctx.fillStyle = COLORS.LOG;
        ctx.fillRect(-20, -5, 40, 10);
        ctx.strokeStyle = '#5D4037';
        ctx.lineWidth = 1;
        ctx.strokeRect(-20, -5, 40, 10);
        break;

      case 'rock':
        ctx.beginPath();
        ctx.arc(0, 0, 15, 0, Math.PI * 2);
        ctx.fillStyle = COLORS.ROCK;
        ctx.fill();
        ctx.strokeStyle = '#555555';
        ctx.lineWidth = 2;
        ctx.stroke();
        break;

      case 'lilypad':
        ctx.beginPath();
        ctx.arc(0, 0, 12, 0, Math.PI * 2);
        ctx.fillStyle = COLORS.LILYPAD;
        ctx.fill();
        // Leaf vein
        ctx.beginPath();
        ctx.moveTo(0, -12);
        ctx.lineTo(0, 12);
        ctx.strokeStyle = '#2E7D32';
        ctx.lineWidth = 1;
        ctx.stroke();
        break;
    }

    ctx.restore();
  }

  renderPowerUp(powerUp: PowerUp): void {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(powerUp.position.x, powerUp.position.y);

    const pulse = Math.sin(Date.now() / 200) * 3;
    const radius = 14 + pulse;

    // Glow
    ctx.beginPath();
    ctx.arc(0, 0, radius + 5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 215, 0, 0.2)';
    ctx.fill();

    // Main circle
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fillStyle = powerUp.color;
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Icon
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(powerUp.icon, 0, 0);

    ctx.restore();
  }
}
