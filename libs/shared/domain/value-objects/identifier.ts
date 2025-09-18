
export interface IIdentifier {
  toString(): string;
  equals(other: IIdentifier): boolean;
  getValue(): string;
}


export abstract class BaseIdentifier implements IIdentifier {
  protected readonly value: string;

  constructor(value: string) {
    this.validate(value);
    this.value = value;
  }

  protected abstract validate(value: string): void;

  getValue(): string {
    return this.value;
  }

  toString(): string {
    return this.value;
  }

  equals(other: IIdentifier): boolean {
    return this.value === other.getValue();
  }
}
