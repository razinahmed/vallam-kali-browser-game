import { COLORS } from '../utils/Constants';

interface SceneryItem {
  x: number;
  y: number;
  type: 'palm' | 'coconut' | 'houseboat';
  scale: number;
  side: 'left' | 'right';
}

export class Backwater {
  private width: number;
  private height: number;
  private scenery: SceneryItem[] = [];
  private scrollOffset: number = 0;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.generateScenery();
  }

  resize(width: number, height: number): void {
    this.width = width;
    this.height = height;
    this.generateScenery();
  }

  private generateScenery(): void {
    this.scenery = [];
    const types: SceneryItem['type'][] = ['palm', 'coconut', 'houseboat'];

    for (let i = 0; i < 30; i++) {
      const side = i % 2 === 0 ? 'left' : 'right';
      this.scenery.push({
        x: side === 'left' ? Math.random() * 60 : this.width - Math.random() * 60,
        y: Math.random() * this.height * 2,
        type: types[Math.floor(Math.random() * types.length)],
        scale: 0.5 + Math.random() * 0.5,
        side,
      });
    }
  }

  update(deltaTime: number): void {
    this.scrollOffset += deltaTime * 20;
  }

  render(ctx: CanvasRenderingContext2D): void {
    // River banks
    const bankWidth = 70;

    // Left bank
    ctx.fillStyle = COLORS.BANK;
    ctx.fillRect(0, 0, bankWidth, this.height);

    // Right bank
    ctx.fillStyle = COLORS.BANK;
    ctx.fillRect(this.width - bankWidth, 0, bankWidth, this.height);

    // Bank edges (grass)
    ctx.fillStyle = COLORS.GRASS;
    ctx.fillRect(bankWidth - 5, 0, 5, this.height);
    ctx.fillRect(this.width - bankWidth, 0, 5, this.height);

    // Scenery items
    for (const item of this.scenery) {
      const y = ((item.y + this.scrollOffset) % (this.height * 2)) - this.height * 0.5;

      ctx.save();
      ctx.translate(item.x, y);
      ctx.scale(item.scale, item.scale);

      switch (item.type) {
        case 'palm':
          this.drawPalmTree(ctx);
          break;
        case 'coconut':
          this.drawCoconutPalm(ctx);
          break;
        case 'houseboat':
          this.drawHouseboat(ctx);
          break;
      }

      ctx.restore();
    }
  }

  private drawPalmTree(ctx: CanvasRenderingContext2D): void {
    // Trunk
    ctx.fillStyle = '#8B6914';
    ctx.fillRect(-3, -40, 6, 40);

    // Leaves
    ctx.fillStyle = COLORS.PALM_GREEN;
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / 5 - Math.PI / 2);
      ctx.beginPath();
      ctx.ellipse(12, 0, 18, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  private drawCoconutPalm(ctx: CanvasRenderingContext2D): void {
    // Curved trunk
    ctx.strokeStyle = '#8B6914';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(8, -20, 3, -45);
    ctx.stroke();

    // Leaves
    ctx.fillStyle = '#1B5E20';
    ctx.translate(3, -45);
    for (let i = 0; i < 6; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / 6);
      ctx.beginPath();
      ctx.ellipse(14, 0, 20, 3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Coconuts
    ctx.fillStyle = '#5D4037';
    ctx.beginPath();
    ctx.arc(-2, 3, 3, 0, Math.PI * 2);
    ctx.arc(3, 2, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  private drawHouseboat(ctx: CanvasRenderingContext2D): void {
    // Hull
    ctx.fillStyle = '#5D4037';
    ctx.beginPath();
    ctx.moveTo(-20, 0);
    ctx.lineTo(20, 0);
    ctx.lineTo(15, 8);
    ctx.lineTo(-15, 8);
    ctx.closePath();
    ctx.fill();

    // Cabin
    ctx.fillStyle = '#D7CCC8';
    ctx.fillRect(-12, -12, 24, 12);

    // Roof
    ctx.fillStyle = '#4E342E';
    ctx.beginPath();
    ctx.moveTo(-15, -12);
    ctx.lineTo(0, -20);
    ctx.lineTo(15, -12);
    ctx.closePath();
    ctx.fill();
  }
}
