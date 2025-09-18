import { IIdentifier, BaseIdentifier } from './identifier';


export interface IPaymentId extends IIdentifier {

}


export abstract class BasePaymentId extends BaseIdentifier implements IPaymentId {
  protected validate(value: string): void {
    if (!value || value.trim().length === 0) {
      throw new Error('PaymentId cannot be empty');
    }
    if (!this.isValidUuid(value)) {
      throw new Error('PaymentId must be a valid UUID');
    }
  }

  private isValidUuid(value: string): boolean {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    return uuidRegex.test(value);
  }
}


export class PaymentId extends BasePaymentId {
  constructor(value: string) {
    super(value);
  }

  static generate(): PaymentId {
    return new PaymentId(crypto.randomUUID());
  }

  static fromString(value: string): PaymentId {
    return new PaymentId(value);
  }
}
