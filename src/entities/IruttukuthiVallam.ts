import { Boat } from './Boat';
import { BOAT_SPECS, COLORS } from '../utils/Constants';

export class IruttukuthiVallam extends Boat {
  readonly name = 'Iruttukuthi Vallam';
  readonly length = BOAT_SPECS.IRUTTUKUTHI.LENGTH;
  readonly width = BOAT_SPECS.IRUTTUKUTHI.WIDTH;
  readonly maxSpeed = BOAT_SPECS.IRUTTUKUTHI.MAX_SPEED;
  readonly acceleration = BOAT_SPECS.IRUTTUKUTHI.ACCELERATION;
  readonly agility = BOAT_SPECS.IRUTTUKUTHI.AGILITY;
  readonly rowerCount = BOAT_SPECS.IRUTTUKUTHI.ROWER_COUNT;
  readonly color = COLORS.IRUTTUKUTHI_HULL;

  constructor(x: number, y: number) {
    super(x, y);
  }
}
