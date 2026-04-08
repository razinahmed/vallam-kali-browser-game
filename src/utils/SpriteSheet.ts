interface SpriteFrame {
  x: number;
  y: number;
  width: number;
  height: number;
}

export class SpriteSheet {
  private image: HTMLImageElement;
  private frames: Map<string, SpriteFrame> = new Map();
  private loaded: boolean = false;

  constructor(src: string) {
    this.image = new Image();
    this.image.onload = () => {
      this.loaded = true;
    };
    this.image.onerror = () => {
      console.warn(`Failed to load sprite sheet: ${src}`);
    };
    this.image.src = src;
  }

  defineFrame(name: string, x: number, y: number, width: number, height: number): void {
    this.frames.set(name, { x, y, width, height });
  }

  defineGrid(
    prefix: string,
    cols: number,
    rows: number,
    frameWidth: number,
    frameHeight: number,
    startX: number = 0,
    startY: number = 0
  ): void {
    let index = 0;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        this.frames.set(`${prefix}_${index}`, {
          x: startX + col * frameWidth,
          y: startY + row * frameHeight,
          width: frameWidth,
          height: frameHeight,
        });
        index++;
      }
    }
  }

  draw(
    ctx: CanvasRenderingContext2D,
    frameName: string,
    dx: number,
    dy: number,
    dw?: number,
    dh?: number
  ): void {
    if (!this.loaded) return;

    const frame = this.frames.get(frameName);
    if (!frame) {
      console.warn(`Sprite frame not found: ${frameName}`);
      return;
    }

    ctx.drawImage(
      this.image,
      frame.x,
      frame.y,
      frame.width,
      frame.height,
      dx,
      dy,
      dw ?? frame.width,
      dh ?? frame.height
    );
  }

  drawRaw(
    ctx: CanvasRenderingContext2D,
    sx: number,
    sy: number,
    sw: number,
    sh: number,
    dx: number,
    dy: number,
    dw: number,
    dh: number
  ): void {
    if (!this.loaded) return;
    ctx.drawImage(this.image, sx, sy, sw, sh, dx, dy, dw, dh);
  }

  isLoaded(): boolean {
    return this.loaded;
  }
}
