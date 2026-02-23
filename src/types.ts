export type CouponFrequency = 'ANNUAL' | 'SEMI_ANNUAL';

export interface BondCalculationRequest {
  faceValue: number;
  annualCouponRatePercent: number;
  marketPrice: number;
  yearsToMaturity: number;
  couponFrequency: CouponFrequency;
  startDate?: string;
}

export interface CashFlow {
  period: number;
  paymentDate: string;
  couponPayment: number;
  cumulativeInterest: number;
  remainingPrincipal: number;
}

export interface BondCalculationResponse {
  currentYieldPercent: number;
  ytmPercent: number;
  totalInterest: number;
  premiumOrDiscount: 'PREMIUM' | 'DISCOUNT' | 'AT_PAR';
  cashFlows: CashFlow[];
}

export interface FormErrors {
  faceValue?: string;
  annualCouponRatePercent?: string;
  marketPrice?: string;
  yearsToMaturity?: string;
  general?: string;
}
