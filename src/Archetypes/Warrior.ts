import { EnergyType } from '../Energy';
import Archetype from './Archetype';

class Warrior extends Archetype {
  private static _instancesGenerated = 0;
  private _powerSource: EnergyType = 'stamina';

  constructor(name: string) {
    super(name);
    Warrior._instancesGenerated += 1;
  }

  get energyType(): EnergyType {
    return this._powerSource;
  }

  public static createdArchetypeInstances(): number {
    return this._instancesGenerated;
  }
}

export default Warrior;
