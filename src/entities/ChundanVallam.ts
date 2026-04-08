import { Boat } from './Boat';
import { BOAT_SPECS, COLORS } from '../utils/Constants';

export class ChundanVallam extends Boat {
  readonly name = 'Chundan Vallam';
  readonly length = BOAT_SPECS.CHUNDAN.LENGTH;
  readonly width = BOAT_SPECS.CHUNDAN.WIDTH;
  readonly maxSpeed = BOAT_SPECS.CHUNDAN.MAX_SPEED;
  readonly acceleration = BOAT_SPECS.CHUNDAN.ACCELERATION;
  readonly agility = BOAT_SPECS.CHUNDAN.AGILITY;
  readonly rowerCount = BOAT_SPECS.CHUNDAN.ROWER_COUNT;
  readonly color = COLORS.CHUNDAN_HULL;

  constructor(x: number, y: number) {
    super(x, y);
  }
}
