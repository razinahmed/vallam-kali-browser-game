import { Game } from './game/Game';

const canvas = document.getElementById('gameCanvas') as HTMLCanvasElement;

if (!canvas) {
  throw new Error('Canvas element not found');
}

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const game = new Game(canvas);

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  game.resize(canvas.width, canvas.height);
});

game.start();

// Hide loading screen
const loading = document.getElementById('loading');
if (loading) {
  setTimeout(() => {
    loading.classList.add('hidden');
  }, 1000);
}
