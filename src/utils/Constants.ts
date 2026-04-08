export const GAME = {
  TARGET_FPS: 60,
  OBSTACLE_SPAWN_RATE: 0.8,
  POWERUP_SPAWN_RATE: 0.2,
};

export const RACE = {
  DISTANCE: 5000,
  OPPONENT_COUNT: 3,
  LANE_WIDTH: 80,
};

export const PHYSICS = {
  WATER_DRAG: 0.001,
  BRAKE_FACTOR: 3.0,
  STAMINA_DRAIN: 5,
  STAMINA_RECOVERY: 3,
  CURRENT_STRENGTH: 5,
};

export const BOAT_SPECS = {
  CHUNDAN: {
    LENGTH: 70,
    WIDTH: 14,
    MAX_SPEED: 280,
    ACCELERATION: 180,
    AGILITY: 1.8,
    ROWER_COUNT: 100,
  },
  IRUTTUKUTHI: {
    LENGTH: 45,
    WIDTH: 10,
    MAX_SPEED: 220,
    ACCELERATION: 150,
    AGILITY: 3.2,
    ROWER_COUNT: 40,
  },
};

export const COLORS = {
  // Kerala theme
  KERALA_GREEN: '#006400',
  GOLD: '#ffd700',

  // Water
  WATER_DEEP: '#0a3d6b',
  WATER_SHALLOW: '#1a6b8a',

  // Boats
  CHUNDAN_HULL: '#8B4513',
  IRUTTUKUTHI_HULL: '#2E7D32',
  BOAT_OUTLINE: '#3E2723',

  // Environment
  BANK: '#4a7c3f',
  GRASS: '#2d5a1e',
  PALM_GREEN: '#1B5E20',

  // Obstacles
  LOG: '#795548',
  ROCK: '#757575',
  LILYPAD: '#4CAF50',

  // UI
  HUD_BG: 'rgba(0, 0, 0, 0.5)',
  TEXT_PRIMARY: '#ffffff',
  TEXT_SECONDARY: '#cccccc',
};

export const POWERUP_DURATION = {
  SPEED_BOOST: 5,
  SHIELD: Infinity,
  ROWER_STAMINA: 0,
};
