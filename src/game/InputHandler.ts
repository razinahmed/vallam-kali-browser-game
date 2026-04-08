export class InputHandler {
  private keys: Map<string, boolean> = new Map();
  private touchStartX: number = 0;
  private touchStartY: number = 0;
  private touchDeltaX: number = 0;
  private touchDeltaY: number = 0;
  private isTouching: boolean = false;
  private touchZone: 'upper' | 'lower' | 'none' = 'none';

  constructor(canvas: HTMLCanvasElement) {
    window.addEventListener('keydown', (e) => {
      this.keys.set(e.code, true);
    });

    window.addEventListener('keyup', (e) => {
      this.keys.set(e.code, false);
    });

    canvas.addEventListener('touchstart', (e) => {
      e.preventDefault();
      const touch = e.touches[0];
      this.touchStartX = touch.clientX;
      this.touchStartY = touch.clientY;
      this.isTouching = true;
      this.touchZone = touch.clientY < canvas.height / 2 ? 'upper' : 'lower';
    }, { passive: false });

    canvas.addEventListener('touchmove', (e) => {
      e.preventDefault();
      const touch = e.touches[0];
      this.touchDeltaX = touch.clientX - this.touchStartX;
      this.touchDeltaY = touch.clientY - this.touchStartY;
    }, { passive: false });

    canvas.addEventListener('touchend', (e) => {
      e.preventDefault();
      this.isTouching = false;
      this.touchDeltaX = 0;
      this.touchDeltaY = 0;
      this.touchZone = 'none';
    }, { passive: false });

    // Mouse support for menu
    canvas.addEventListener('click', (e) => {
      this.lastClickX = e.offsetX;
      this.lastClickY = e.offsetY;
      this.clicked = true;
    });
  }

  public lastClickX: number = 0;
  public lastClickY: number = 0;
  public clicked: boolean = false;

  isKeyPressed(code: string): boolean {
    return this.keys.get(code) === true;
  }

  clearKey(code: string): void {
    this.keys.set(code, false);
  }

  consumeClick(): { x: number; y: number } | null {
    if (this.clicked) {
      this.clicked = false;
      return { x: this.lastClickX, y: this.lastClickY };
    }
    return null;
  }

  get accelerating(): boolean {
    return this.isKeyPressed('KeyW') || this.isKeyPressed('ArrowUp') || this.touchZone === 'upper';
  }

  get braking(): boolean {
    return this.isKeyPressed('KeyS') || this.isKeyPressed('ArrowDown') || this.touchZone === 'lower';
  }

  get steeringLeft(): boolean {
    return this.isKeyPressed('KeyA') || this.isKeyPressed('ArrowLeft') || (this.isTouching && this.touchDeltaX < -30);
  }

  get steeringRight(): boolean {
    return this.isKeyPressed('KeyD') || this.isKeyPressed('ArrowRight') || (this.isTouching && this.touchDeltaX > 30);
  }
}
