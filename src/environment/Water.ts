import { Vector2D } from '../utils/Vector2D';
import { COLORS } from '../utils/Constants';

export class Water {
  private width: number;
  private height: number;
  private time: number = 0;
  private waveAmplitude: number = 4;
  private waveFrequency: number = 0.02;
  private waveSpeed: number = 2;
  private waves: { offset: number; amplitude: number; frequency: number; speed: number }[];

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.waves = [
      { offset: 0, amplitude: 4, frequency: 0.02, speed: 2 },
      { offset: 100, amplitude: 2.5, frequency: 0.035, speed: 1.5 },
      { offset: 200, amplitude: 1.5, frequency: 0.05, speed: 3 },
    ];
  }

  resize(width: number, height: number): void {
    this.width = width;
    this.height = height;
  }

  update(deltaTime: number): void {
    this.time += deltaTime;
  }

  getHeightAt(x: number, y: number): number {
    let height = 0;
    for (const wave of this.waves) {
      height += wave.amplitude * Math.sin(
        (x + wave.offset) * wave.frequency + this.time * wave.speed
      );
      height += wave.amplitude * 0.5 * Math.sin(
        (y + wave.offset) * wave.frequency * 0.7 + this.time * wave.speed * 0.8
      );
    }
    return height;
  }

  getCurrentAt(x: number, _y: number): Vector2D {
    const currentStrength = 5;
    const currentX = Math.sin(x * 0.005 + this.time * 0.3) * currentStrength * 0.3;
    const currentY = Math.cos(this.time * 0.2) * currentStrength * 0.1;
    return new Vector2D(currentX, currentY);
  }

  render(ctx: CanvasRenderingContext2D): void {
    // Base water color
    const gradient = ctx.createLinearGradient(0, 0, 0, this.height);
    gradient.addColorStop(0, COLORS.WATER_DEEP);
    gradient.addColorStop(1, COLORS.WATER_SHALLOW);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, this.width, this.height);

    // Animated wave lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 1;

    const rowSpacing = 30;
    for (let y = 0; y < this.height; y += rowSpacing) {
      ctx.beginPath();
      for (let x = 0; x < this.width; x += 3) {
        const waveY = y + this.getHeightAt(x, y);
        if (x === 0) {
          ctx.moveTo(x, waveY);
        } else {
          ctx.lineTo(x, waveY);
        }
      }
      ctx.stroke();
    }

    // Shimmer / light reflections
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    for (let i = 0; i < 20; i++) {
      const shimmerX = ((Math.sin(this.time * 0.5 + i * 1.7) + 1) / 2) * this.width;
      const shimmerY = ((Math.cos(this.time * 0.3 + i * 2.3) + 1) / 2) * this.height;
      const shimmerW = 20 + Math.sin(this.time + i) * 10;
      ctx.fillRect(shimmerX, shimmerY, shimmerW, 2);
    }
  }
}
