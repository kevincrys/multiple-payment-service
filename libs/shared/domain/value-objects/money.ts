
export interface IMoney {
  getAmount(): number;
  getCurrency(): string;
  add(other: IMoney): IMoney;
  subtract(other: IMoney): IMoney;
  equals(other: IMoney): boolean;
  toString(): string;
}


export abstract class BaseMoney implements IMoney {
  protected readonly amount: number;
  protected readonly currency: string;

  constructor(amount: number, currency: string) {
    this.validate(amount, currency);
    this.amount = Math.round(amount * 100) / 100; // Round to 2 decimal places
    this.currency = currency.toUpperCase();
  }

  protected abstract validate(amount: number, currency: string): void;

  getAmount(): number {
    return this.amount;
  }

  getCurrency(): string {
    return this.currency;
  }

  add(other: IMoney): IMoney {
    if (this.currency !== other.getCurrency()) {
      throw new Error('Cannot add money with different currencies');
    }
    return new Money(this.amount + other.getAmount(), this.currency);
  }

  subtract(other: IMoney): IMoney {
    if (this.currency !== other.getCurrency()) {
      throw new Error('Cannot subtract money with different currencies');
    }
    return new Money(this.amount - other.getAmount(), this.currency);
  }

  equals(other: IMoney): boolean {
    return this.amount === other.getAmount() && this.currency === other.getCurrency();
  }

  toString(): string {
    return `${this.currency} ${this.amount.toFixed(2)}`;
  }
}


export class Money extends BaseMoney {
  protected validate(amount: number, currency: string): void {
    if (amount < 0) {
      throw new Error('Amount cannot be negative');
    }
    if (!currency || currency.trim().length === 0) {
      throw new Error('Currency cannot be empty');
    }
    if (currency.length !== 3) {
      throw new Error('Currency must be a 3-letter code (e.g., USD, EUR)');
    }
  }

  static fromAmount(amount: number, currency: string): Money {
    return new Money(amount, currency);
  }

  static zero(currency: string): Money {
    return new Money(0, currency);
  }
}
