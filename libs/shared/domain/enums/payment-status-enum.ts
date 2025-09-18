export enum PaymentStatusEnum {
  PENDING = 'PENDING',
  PROCESSED = 'PROCESSED',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED'
}


export enum PaymentGatewayEnum {
  STRIPE = 'STRIPE',
  PAYPAL = 'PAYPAL',
  PAGSEGURO = 'PAGSEGURO',
  MERCADOPAGO = 'MERCADOPAGO'
}


export enum CurrencyEnum {
  USD = 'USD',
  EUR = 'EUR',
  BRL = 'BRL',
  GBP = 'GBP',
  CAD = 'CAD'
}
