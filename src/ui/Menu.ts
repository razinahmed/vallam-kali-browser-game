import { InputHandler } from '../game/InputHandler';
import { BoatType } from '../types';
import { COLORS } from '../utils/Constants';

export class Menu {
  private width: number;
  private height: number;
  private selectedBoat: number = 0;
  private titlePulse: number = 0;
  onBoatSelected: ((type: BoatType) => void) | null = null;

  private boats = [
    { type: BoatType.CHUNDAN, name: 'Chundan Vallam', desc: '100ft | 100 Rowers | Fast | Low Agility', color: '#8B4513' },
    { type: BoatType.IRUTTUKUTHI, name: 'Iruttukuthi Vallam', desc: '60ft | 40 Rowers | Medium | High Agility', color: '#2E7D32' },
  ];

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }

  resize(width: number, height: number): void {
    this.width = width;
    this.height = height;
  }

  update(deltaTime: number, input: InputHandler): void {
    this.titlePulse += deltaTime * 2;

    if (input.isKeyPressed('ArrowLeft') || input.isKeyPressed('KeyA')) {
      this.selectedBoat = 0;
      input.clearKey('ArrowLeft');
      input.clearKey('KeyA');
    }
    if (input.isKeyPressed('ArrowRight') || input.isKeyPressed('KeyD')) {
      this.selectedBoat = 1;
      input.clearKey('ArrowRight');
      input.clearKey('KeyD');
    }

    if (input.isKeyPressed('Enter') || input.isKeyPressed('Space')) {
      input.clearKey('Enter');
      input.clearKey('Space');
      this.onBoatSelected?.(this.boats[this.selectedBoat].type);
    }

    // Mouse click
    const click = input.consumeClick();
    if (click) {
      const cardWidth = 220;
      const gap = 40;
      const totalWidth = cardWidth * 2 + gap;
      const startX = (this.width - totalWidth) / 2;
      const cardY = this.height * 0.5;
      const cardHeight = 120;

      for (let i = 0; i < this.boats.length; i++) {
        const cardX = startX + i * (cardWidth + gap);
        if (
          click.x >= cardX && click.x <= cardX + cardWidth &&
          click.y >= cardY && click.y <= cardY + cardHeight
        ) {
          this.selectedBoat = i;
          this.onBoatSelected?.(this.boats[i].type);
        }
      }
    }
  }

  render(ctx: CanvasRenderingContext2D): void {
    // Background overlay
    ctx.fillStyle = 'rgba(0, 40, 0, 0.85)';
    ctx.fillRect(0, 0, this.width, this.height);

    // Malayalam title
    const titleScale = 1 + Math.sin(this.titlePulse) * 0.03;
    ctx.save();
    ctx.translate(this.width / 2, this.height * 0.15);
    ctx.scale(titleScale, titleScale);
    ctx.fillStyle = COLORS.GOLD;
    ctx.font = 'bold 64px "Noto Sans Malayalam", Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('വള്ളംകളി', 0, 0);
    ctx.restore();

    // English subtitle
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 32px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Vallam Kali', this.width / 2, this.height * 0.25);

    ctx.font = '18px Arial';
    ctx.fillStyle = '#cccccc';
    ctx.fillText('Snake Boat Race of Kerala', this.width / 2, this.height * 0.30);

    // Subtitle
    ctx.font = '16px Arial';
    ctx.fillStyle = '#aaaaaa';
    ctx.fillText('Select your boat and press ENTER to start', this.width / 2, this.height * 0.42);

    // Boat selection cards
    const cardWidth = 220;
    const cardHeight = 120;
    const gap = 40;
    const totalWidth = cardWidth * 2 + gap;
    const startX = (this.width - totalWidth) / 2;
    const cardY = this.height * 0.5;

    for (let i = 0; i < this.boats.length; i++) {
      const boat = this.boats[i];
      const cardX = startX + i * (cardWidth + gap);
      const isSelected = i === this.selectedBoat;

      // Card background
      ctx.fillStyle = isSelected ? 'rgba(255, 215, 0, 0.2)' : 'rgba(255, 255, 255, 0.08)';
      ctx.strokeStyle = isSelected ? COLORS.GOLD : 'rgba(255, 255, 255, 0.3)';
      ctx.lineWidth = isSelected ? 3 : 1;
      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardWidth, cardHeight, 10);
      ctx.fill();
      ctx.stroke();

      // Boat color indicator
      ctx.fillStyle = boat.color;
      ctx.beginPath();
      ctx.arc(cardX + 30, cardY + cardHeight / 2, 15, 0, Math.PI * 2);
      ctx.fill();

      // Boat name
      ctx.fillStyle = isSelected ? COLORS.GOLD : '#ffffff';
      ctx.font = 'bold 18px Arial';
      ctx.textAlign = 'left';
      ctx.fillText(boat.name, cardX + 55, cardY + 40);

      // Boat description
      ctx.fillStyle = '#aaaaaa';
      ctx.font = '12px Arial';
      ctx.fillText(boat.desc, cardX + 55, cardY + 65);

      if (isSelected) {
        ctx.fillStyle = COLORS.GOLD;
        ctx.font = '12px Arial';
        ctx.fillText('SELECTED', cardX + 55, cardY + 90);
      }
    }

    // Controls hint
    ctx.fillStyle = '#666666';
    ctx.font = '14px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Arrow Keys / WASD to navigate | ENTER to start', this.width / 2, this.height * 0.85);
    ctx.fillText('Inspired by the Nehru Trophy Boat Race, Alleppey', this.width / 2, this.height * 0.92);
  }
}
