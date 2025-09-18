import { PaymentStatusEnum } from './payment-status-enum';


export interface IStatus {
  getValue(): PaymentStatusEnum;
  isActive(): boolean;
  canTransitionTo(newStatus: IStatus): boolean;
}


export abstract class BaseStatus implements IStatus {
  protected readonly value: PaymentStatusEnum;

  constructor(value: PaymentStatusEnum) {
    this.value = value;
  }

  getValue(): PaymentStatusEnum {
    return this.value;
  }

  abstract isActive(): boolean;
  abstract canTransitionTo(newStatus: IStatus): boolean;
}


export class PendingStatus extends BaseStatus {
  constructor() {
    super(PaymentStatusEnum.PENDING);
  }

  isActive(): boolean {
    return true;
  }

  canTransitionTo(newStatus: IStatus): boolean {
    return newStatus instanceof ProcessedStatus ||
           newStatus instanceof FailedStatus ||
           newStatus instanceof CancelledStatus;
  }
}

export class ProcessedStatus extends BaseStatus {
  constructor() {
    super(PaymentStatusEnum.PROCESSED);
  }

  isActive(): boolean {
    return false;
  }

  canTransitionTo(newStatus: IStatus): boolean {
    return newStatus instanceof RefundedStatus;
  }
}

export class FailedStatus extends BaseStatus {
  constructor() {
    super(PaymentStatusEnum.FAILED);
  }

  isActive(): boolean {
    return false;
  }

  canTransitionTo(newStatus: IStatus): boolean {
    return false;
  }
}

export class CancelledStatus extends BaseStatus {
  constructor() {
    super(PaymentStatusEnum.CANCELLED);
  }

  isActive(): boolean {
    return false;
  }

  canTransitionTo(newStatus: IStatus): boolean {
    return false;
  }
}

export class RefundedStatus extends BaseStatus {
  constructor() {
    super(PaymentStatusEnum.REFUNDED);
  }

  isActive(): boolean {
    return false;
  }

  canTransitionTo(newStatus: IStatus): boolean {
    return false;
  }
}

// Factory para criar status
export class PaymentStatusFactory {
  static create(status: PaymentStatusEnum): IStatus {
    switch (status) {
      case PaymentStatusEnum.PENDING:
        return new PendingStatus();
      case PaymentStatusEnum.PROCESSED:
        return new ProcessedStatus();
      case PaymentStatusEnum.FAILED:
        return new FailedStatus();
      case PaymentStatusEnum.CANCELLED:
        return new CancelledStatus();
      case PaymentStatusEnum.REFUNDED:
        return new RefundedStatus();
      default:
        throw new Error(`Invalid payment status: ${status}`);
    }
  }
}
