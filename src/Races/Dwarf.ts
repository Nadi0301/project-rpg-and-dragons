import Race from './Race';

class Dwarf extends Race {
  private static _instancesGenerated = 0;
  private _maxLifePoints = 80;

  constructor(name: string, dexterity: number) {
    super(name, dexterity);
    Dwarf._instancesGenerated += 1;
  }

  static createdRacesInstances(): number {
    return this._instancesGenerated;
  }

  get maxLifePoints(): number {
    return this._maxLifePoints;
  }
}

export default Dwarf;
