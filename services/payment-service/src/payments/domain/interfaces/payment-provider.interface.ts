export interface IPaymentProvider {
  process(amount: number, paymentData: any): Promise<{ transactionId: string }>;
  refund(transactionId: string, amount: number): Promise<void>;
}

