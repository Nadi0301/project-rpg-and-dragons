import Race from './Race';

class Halfling extends Race {
  private static _instancesGenerated = 0;
  private _maxLifePoints = 60;

  constructor(name: string, dexterity: number) {
    super(name, dexterity);
    Halfling._instancesGenerated += 1;
  }

  static createdRacesInstances(): number {
    return this._instancesGenerated;
  }

  get maxLifePoints(): number {
    return this._maxLifePoints;
  }
}

export default Halfling;