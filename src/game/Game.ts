import { GameState, BoatType } from '../types';
import { Renderer } from './Renderer';
import { InputHandler } from './InputHandler';
import { Physics } from './Physics';
import { ChundanVallam } from '../entities/ChundanVallam';
import { IruttukuthiVallam } from '../entities/IruttukuthiVallam';
import { Boat } from '../entities/Boat';
import { Obstacle } from '../entities/Obstacle';
import { PowerUp } from '../entities/PowerUp';
import { Water } from '../environment/Water';
import { Backwater } from '../environment/Backwater';
import { Weather } from '../environment/Weather';
import { Menu } from '../ui/Menu';
import { HUD } from '../ui/HUD';
import { Leaderboard } from '../ui/Leaderboard';
import { SoundManager } from '../audio/SoundManager';
import { GAME, RACE } from '../utils/Constants';

export class Game {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private renderer: Renderer;
  private input: InputHandler;
  private physics: Physics;
  private soundManager: SoundManager;

  private state: GameState = GameState.MENU;
  private playerBoat: Boat | null = null;
  private opponents: Boat[] = [];
  private obstacles: Obstacle[] = [];
  private powerUps: PowerUp[] = [];

  private water: Water;
  private backwater: Backwater;
  private weather: Weather;
  private menu: Menu;
  private hud: HUD;
  private leaderboard: Leaderboard;

  private lastTime: number = 0;
  private score: number = 0;
  private raceDistance: number = 0;
  private raceProgress: number = 0;
  private animationFrameId: number = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.renderer = new Renderer(this.ctx, canvas.width, canvas.height);
    this.input = new InputHandler(canvas);
    this.physics = new Physics();
    this.soundManager = new SoundManager();

    this.water = new Water(canvas.width, canvas.height);
    this.backwater = new Backwater(canvas.width, canvas.height);
    this.weather = new Weather(canvas.width, canvas.height);
    this.menu = new Menu(canvas.width, canvas.height);
    this.hud = new HUD(canvas.width, canvas.height);
    this.leaderboard = new Leaderboard();

    this.raceDistance = RACE.DISTANCE;

    this.menu.onBoatSelected = (type: BoatType) => {
      this.startRace(type);
    };
  }

  start(): void {
    this.lastTime = performance.now();
    this.gameLoop(this.lastTime);
  }

  resize(width: number, height: number): void {
    this.renderer.resize(width, height);
    this.water.resize(width, height);
    this.backwater.resize(width, height);
    this.weather.resize(width, height);
    this.menu.resize(width, height);
    this.hud.resize(width, height);
  }

  private startRace(boatType: BoatType): void {
    const startX = this.canvas.width / 2;
    const startY = this.canvas.height * 0.7;

    if (boatType === BoatType.CHUNDAN) {
      this.playerBoat = new ChundanVallam(startX, startY);
    } else {
      this.playerBoat = new IruttukuthiVallam(startX, startY);
    }

    this.opponents = this.createOpponents(startX, startY);
    this.obstacles = [];
    this.powerUps = [];
    this.score = 0;
    this.raceProgress = 0;
    this.state = GameState.PLAYING;
    this.soundManager.playBackground();
  }

  private createOpponents(playerX: number, playerY: number): Boat[] {
    const opponents: Boat[] = [];
    const laneWidth = 80;

    for (let i = 0; i < RACE.OPPONENT_COUNT; i++) {
      const offsetX = (i - 1) * laneWidth + (Math.random() > 0.5 ? -laneWidth * 2 : laneWidth * 2);
      const boat = Math.random() > 0.5
        ? new ChundanVallam(playerX + offsetX, playerY + Math.random() * 40 - 20)
        : new IruttukuthiVallam(playerX + offsetX, playerY + Math.random() * 40 - 20);
      boat.isAI = true;
      opponents.push(boat);
    }

    return opponents;
  }

  private spawnObstacles(deltaTime: number): void {
    if (Math.random() < GAME.OBSTACLE_SPAWN_RATE * deltaTime) {
      const x = Math.random() * this.canvas.width;
      this.obstacles.push(new Obstacle(x, -50));
    }
  }

  private spawnPowerUps(deltaTime: number): void {
    if (Math.random() < GAME.POWERUP_SPAWN_RATE * deltaTime) {
      const x = Math.random() * (this.canvas.width - 100) + 50;
      this.powerUps.push(new PowerUp(x, -50));
    }
  }

  private gameLoop = (timestamp: number): void => {
    const deltaTime = Math.min((timestamp - this.lastTime) / 1000, 0.05);
    this.lastTime = timestamp;

    this.update(deltaTime);
    this.render();

    this.animationFrameId = requestAnimationFrame(this.gameLoop);
  };

  private update(deltaTime: number): void {
    if (this.state === GameState.MENU) {
      this.menu.update(deltaTime, this.input);
      this.water.update(deltaTime);
      return;
    }

    if (this.state === GameState.PAUSED) {
      if (this.input.isKeyPressed('Escape') || this.input.isKeyPressed('KeyP')) {
        this.state = GameState.PLAYING;
        this.input.clearKey('Escape');
        this.input.clearKey('KeyP');
      }
      return;
    }

    if (this.state === GameState.GAME_OVER) {
      if (this.input.isKeyPressed('Enter') || this.input.isKeyPressed('Space')) {
        this.state = GameState.MENU;
        this.input.clearKey('Enter');
        this.input.clearKey('Space');
      }
      return;
    }

    if (this.state === GameState.PLAYING) {
      if (this.input.isKeyPressed('Escape') || this.input.isKeyPressed('KeyP')) {
        this.state = GameState.PAUSED;
        this.input.clearKey('Escape');
        this.input.clearKey('KeyP');
        return;
      }

      this.water.update(deltaTime);
      this.weather.update(deltaTime);
      this.backwater.update(deltaTime);

      if (this.playerBoat) {
        this.physics.updateBoat(this.playerBoat, this.input, this.water, deltaTime);
        this.raceProgress += this.playerBoat.velocity.y * deltaTime * -1;

        for (const opponent of this.opponents) {
          this.physics.updateAIBoat(opponent, this.water, deltaTime);
        }

        this.spawnObstacles(deltaTime);
        this.spawnPowerUps(deltaTime);

        for (const obstacle of this.obstacles) {
          obstacle.update(deltaTime);
          if (this.physics.checkCollision(this.playerBoat, obstacle)) {
            obstacle.applyEffect(this.playerBoat);
            obstacle.active = false;
            this.soundManager.playHit();
          }
        }

        for (const powerUp of this.powerUps) {
          powerUp.update(deltaTime);
          if (this.physics.checkCollision(this.playerBoat, powerUp)) {
            powerUp.applyEffect(this.playerBoat);
            powerUp.active = false;
            this.soundManager.playPowerUp();
          }
        }

        this.obstacles = this.obstacles.filter(o => o.active && o.position.y < this.canvas.height + 100);
        this.powerUps = this.powerUps.filter(p => p.active && p.position.y < this.canvas.height + 100);

        this.score = Math.floor(this.raceProgress * 10);

        if (this.raceProgress >= this.raceDistance) {
          this.state = GameState.GAME_OVER;
          this.leaderboard.addScore(this.score);
          this.soundManager.stopBackground();
          this.soundManager.playFinish();
        }

        if (this.playerBoat.health <= 0) {
          this.state = GameState.GAME_OVER;
          this.soundManager.stopBackground();
        }
      }
    }
  }

  private render(): void {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.backwater.render(this.ctx);
    this.water.render(this.ctx);

    if (this.state === GameState.MENU) {
      this.menu.render(this.ctx);
      return;
    }

    for (const obstacle of this.obstacles) {
      this.renderer.renderObstacle(obstacle);
    }

    for (const powerUp of this.powerUps) {
      this.renderer.renderPowerUp(powerUp);
    }

    for (const opponent of this.opponents) {
      this.renderer.renderBoat(opponent);
    }

    if (this.playerBoat) {
      this.renderer.renderBoat(this.playerBoat);
    }

    this.weather.render(this.ctx);

    if (this.state === GameState.PLAYING && this.playerBoat) {
      this.hud.render(this.ctx, {
        score: this.score,
        speed: this.playerBoat.velocity.magnitude(),
        health: this.playerBoat.health,
        stamina: this.playerBoat.stamina,
        raceProgress: this.raceProgress / this.raceDistance,
        position: this.calculatePosition(),
        totalRacers: this.opponents.length + 1,
      });
    }

    if (this.state === GameState.PAUSED) {
      this.renderPauseOverlay();
    }

    if (this.state === GameState.GAME_OVER) {
      this.renderGameOver();
    }
  }

  private calculatePosition(): number {
    if (!this.playerBoat) return this.opponents.length + 1;
    let position = 1;
    for (const opponent of this.opponents) {
      if (opponent.position.y < this.playerBoat.position.y) {
        position++;
      }
    }
    return position;
  }

  private renderPauseOverlay(): void {
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.fillStyle = '#ffd700';
    this.ctx.font = 'bold 48px Arial';
    this.ctx.textAlign = 'center';
    this.ctx.fillText('PAUSED', this.canvas.width / 2, this.canvas.height / 2 - 20);
    this.ctx.font = '24px Arial';
    this.ctx.fillStyle = '#ffffff';
    this.ctx.fillText('Press ESC or P to resume', this.canvas.width / 2, this.canvas.height / 2 + 30);
  }

  private renderGameOver(): void {
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.fillStyle = '#ffd700';
    this.ctx.font = 'bold 56px Arial';
    this.ctx.textAlign = 'center';
    this.ctx.fillText('Race Complete!', this.canvas.width / 2, this.canvas.height / 2 - 60);
    this.ctx.font = '32px Arial';
    this.ctx.fillStyle = '#ffffff';
    this.ctx.fillText(`Score: ${this.score}`, this.canvas.width / 2, this.canvas.height / 2);
    this.ctx.fillText(`Position: ${this.calculatePosition()} / ${this.opponents.length + 1}`, this.canvas.width / 2, this.canvas.height / 2 + 45);
    this.ctx.font = '22px Arial';
    this.ctx.fillStyle = '#aaaaaa';
    this.ctx.fillText('Press ENTER to return to menu', this.canvas.width / 2, this.canvas.height / 2 + 100);
  }
}
