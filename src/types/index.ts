export enum GameState {
  MENU = 'MENU',
  PLAYING = 'PLAYING',
  PAUSED = 'PAUSED',
  GAME_OVER = 'GAME_OVER',
}

export enum BoatType {
  CHUNDAN = 'chundan',
  IRUTTUKUTHI = 'iruttukuthi',
}

export enum PowerUpType {
  SPEED_BOOST = 'speed_boost',
  SHIELD = 'shield',
  ROWER_STAMINA = 'rower_stamina',
}

export type ObstacleType = 'log' | 'rock' | 'lilypad';

export interface Position {
  x: number;
  y: number;
}

export interface Velocity {
  x: number;
  y: number;
}

export interface BoatConfig {
  name: string;
  length: number;
  width: number;
  maxSpeed: number;
  acceleration: number;
  agility: number;
  rowerCount: number;
  color: string;
}

export interface HUDData {
  score: number;
  speed: number;
  health: number;
  stamina: number;
  raceProgress: number;
  position: number;
  totalRacers: number;
}

export interface ObstacleConfig {
  type: ObstacleType;
  damage: number;
  speedReduction: number;
  radius: number;
}

export interface PowerUpConfig {
  type: PowerUpType;
  color: string;
  icon: string;
  duration: number;
}

export interface WaveConfig {
  amplitude: number;
  frequency: number;
  speed: number;
  offset: number;
}

export interface WeatherState {
  isRaining: boolean;
  sunIntensity: number;
}

export interface LeaderboardEntry {
  score: number;
  date: string;
  boatType: BoatType;
}
