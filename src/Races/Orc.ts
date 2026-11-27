import Race from './Race';

class Orc extends Race {
  private static _instancesGenerated = 0;
  private _maxLifePoints = 74;

  constructor(name: string, dexterity: number) {
    super(name, dexterity);
    Orc._instancesGenerated += 1;
  }

  static createdRacesInstances(): number {
    return this._instancesGenerated;
  }

  get maxLifePoints(): number {
    return this._maxLifePoints;
  }
}

export default Orc;