const STORAGE_KEY = 'vallamkali_highscores';
const MAX_SCORES = 10;

export class Leaderboard {
  private scores: number[] = [];

  constructor() {
    this.load();
  }

  addScore(score: number): void {
    this.scores.push(score);
    this.scores.sort((a, b) => b - a);
    this.scores = this.scores.slice(0, MAX_SCORES);
    this.save();
  }

  getScores(): number[] {
    return [...this.scores];
  }

  getHighScore(): number {
    return this.scores[0] ?? 0;
  }

  isHighScore(score: number): boolean {
    if (this.scores.length < MAX_SCORES) return true;
    return score > (this.scores[this.scores.length - 1] ?? 0);
  }

  clear(): void {
    this.scores = [];
    this.save();
  }

  private load(): void {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        this.scores = JSON.parse(stored);
      }
    } catch {
      this.scores = [];
    }
  }

  private save(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.scores));
    } catch {
      // localStorage not available
    }
  }

  render(ctx: CanvasRenderingContext2D, x: number, y: number): void {
    ctx.fillStyle = '#ffd700';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('High Scores', x, y);

    ctx.font = '18px Arial';
    ctx.fillStyle = '#ffffff';

    const scores = this.getScores();
    if (scores.length === 0) {
      ctx.fillText('No scores yet', x, y + 35);
      return;
    }

    for (let i = 0; i < scores.length; i++) {
      const rankY = y + 35 + i * 28;
      ctx.fillStyle = i === 0 ? '#ffd700' : i === 1 ? '#c0c0c0' : i === 2 ? '#cd7f32' : '#ffffff';
      ctx.fillText(`${i + 1}. ${scores[i]}`, x, rankY);
    }
  }
}
