interface Raindrop {
  x: number;
  y: number;
  speed: number;
  length: number;
}

export class Weather {
  private width: number;
  private height: number;
  private isRaining: boolean = false;
  private raindrops: Raindrop[] = [];
  private weatherTimer: number = 0;
  private weatherDuration: number = 15;
  private sunIntensity: number = 1;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.weatherDuration = 10 + Math.random() * 20;
  }

  resize(width: number, height: number): void {
    this.width = width;
    this.height = height;
  }

  update(deltaTime: number): void {
    this.weatherTimer += deltaTime;

    if (this.weatherTimer >= this.weatherDuration) {
      this.weatherTimer = 0;
      this.isRaining = !this.isRaining;
      this.weatherDuration = 10 + Math.random() * 20;

      if (this.isRaining) {
        this.initRaindrops();
      } else {
        this.raindrops = [];
      }
    }

    if (this.isRaining) {
      this.sunIntensity = Math.max(0.3, this.sunIntensity - deltaTime * 0.2);
      this.updateRain(deltaTime);
    } else {
      this.sunIntensity = Math.min(1, this.sunIntensity + deltaTime * 0.3);
    }
  }

  private initRaindrops(): void {
    this.raindrops = [];
    const count = 150;
    for (let i = 0; i < count; i++) {
      this.raindrops.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        speed: 400 + Math.random() * 200,
        length: 10 + Math.random() * 10,
      });
    }
  }

  private updateRain(deltaTime: number): void {
    for (const drop of this.raindrops) {
      drop.y += drop.speed * deltaTime;
      drop.x -= drop.speed * 0.1 * deltaTime;

      if (drop.y > this.height) {
        drop.y = -drop.length;
        drop.x = Math.random() * this.width;
      }
      if (drop.x < 0) {
        drop.x = this.width;
      }
    }
  }

  render(ctx: CanvasRenderingContext2D): void {
    // Rain overlay
    if (this.isRaining) {
      // Dark overlay
      ctx.fillStyle = `rgba(0, 0, 30, ${0.15 * (1 - this.sunIntensity)})`;
      ctx.fillRect(0, 0, this.width, this.height);

      // Raindrops
      ctx.strokeStyle = 'rgba(180, 200, 255, 0.4)';
      ctx.lineWidth = 1;
      for (const drop of this.raindrops) {
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x - drop.length * 0.1, drop.y + drop.length);
        ctx.stroke();
      }
    }

    // Sun glow when sunny
    if (!this.isRaining && this.sunIntensity > 0.8) {
      const gradient = ctx.createRadialGradient(
        this.width * 0.8, 30, 10,
        this.width * 0.8, 30, 120
      );
      gradient.addColorStop(0, 'rgba(255, 230, 100, 0.15)');
      gradient.addColorStop(1, 'rgba(255, 230, 100, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, this.width, this.height);
    }
  }
}
