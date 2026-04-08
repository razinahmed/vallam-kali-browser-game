import { HUDData } from '../types';
import { COLORS } from '../utils/Constants';

export class HUD {
  private width: number;
  private height: number;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }

  resize(width: number, height: number): void {
    this.width = width;
    this.height = height;
  }

  render(ctx: CanvasRenderingContext2D, data: HUDData): void {
    const padding = 15;
    const barWidth = 150;
    const barHeight = 12;

    // HUD background panel (top)
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(0, 0, this.width, 70);

    // Score
    ctx.fillStyle = COLORS.GOLD;
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(`Score: ${data.score}`, padding, 30);

    // Position
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px Arial';
    ctx.fillText(`Position: ${data.position}/${data.totalRacers}`, padding, 55);

    // Speed meter
    const speedX = this.width / 2 - barWidth / 2;
    ctx.fillStyle = '#ffffff';
    ctx.font = '14px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Speed', this.width / 2, 18);

    ctx.fillStyle = '#333333';
    ctx.fillRect(speedX, 24, barWidth, barHeight);
    const speedRatio = Math.min(data.speed / 300, 1);
    const speedGradient = ctx.createLinearGradient(speedX, 0, speedX + barWidth, 0);
    speedGradient.addColorStop(0, '#00ff00');
    speedGradient.addColorStop(0.5, '#ffff00');
    speedGradient.addColorStop(1, '#ff0000');
    ctx.fillStyle = speedGradient;
    ctx.fillRect(speedX, 24, barWidth * speedRatio, barHeight);

    // Stamina bar
    ctx.fillStyle = '#ffffff';
    ctx.font = '14px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Stamina', this.width / 2, 50);

    ctx.fillStyle = '#333333';
    ctx.fillRect(speedX, 55, barWidth, barHeight);
    ctx.fillStyle = data.stamina > 50 ? '#4488ff' : data.stamina > 25 ? '#ffaa00' : '#ff4444';
    ctx.fillRect(speedX, 55, barWidth * (data.stamina / 100), barHeight);

    // Health (top right)
    const healthX = this.width - padding - barWidth;
    ctx.fillStyle = '#ffffff';
    ctx.font = '14px Arial';
    ctx.textAlign = 'right';
    ctx.fillText('Health', this.width - padding, 18);

    ctx.fillStyle = '#333333';
    ctx.fillRect(healthX, 24, barWidth, barHeight);
    ctx.fillStyle = data.health > 50 ? '#00ff00' : data.health > 25 ? '#ffaa00' : '#ff0000';
    ctx.fillRect(healthX, 24, barWidth * (data.health / 100), barHeight);

    // Race progress bar (bottom of HUD)
    const progressY = this.height - 30;
    const progressWidth = this.width - padding * 2;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(padding - 5, progressY - 8, progressWidth + 10, 25);

    ctx.fillStyle = '#333333';
    ctx.fillRect(padding, progressY, progressWidth, 8);

    ctx.fillStyle = COLORS.GOLD;
    ctx.fillRect(padding, progressY, progressWidth * data.raceProgress, 8);

    // Progress markers
    ctx.fillStyle = '#ffffff';
    ctx.font = '10px Arial';
    ctx.textAlign = 'left';
    ctx.fillText('START', padding, progressY - 2);
    ctx.textAlign = 'right';
    ctx.fillText('FINISH', this.width - padding, progressY - 2);

    // Boat position indicator on progress bar
    const boatMarkerX = padding + progressWidth * data.raceProgress;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(boatMarkerX, progressY - 3);
    ctx.lineTo(boatMarkerX - 4, progressY - 8);
    ctx.lineTo(boatMarkerX + 4, progressY - 8);
    ctx.closePath();
    ctx.fill();
  }
}
