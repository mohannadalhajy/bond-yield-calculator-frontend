import { useState } from 'react';
import type { BondCalculationRequest, CouponFrequency, FormErrors } from '../types';

interface BondFormProps {
  onSubmit: (data: BondCalculationRequest) => void;
  isLoading: boolean;
}

export function BondForm({ onSubmit, isLoading }: BondFormProps) {
  const [formData, setFormData] = useState<BondCalculationRequest>({
    faceValue: 1000,
    annualCouponRatePercent: 5,
    marketPrice: 950,
    yearsToMaturity: 10,
    couponFrequency: 'ANNUAL',
    startDate: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.faceValue || formData.faceValue <= 0) {
      newErrors.faceValue = 'Face value must be greater than 0';
    }

    if (formData.annualCouponRatePercent < 0) {
      newErrors.annualCouponRatePercent = 'Coupon rate must be non-negative';
    }

    if (!formData.marketPrice || formData.marketPrice <= 0) {
      newErrors.marketPrice = 'Market price must be greater than 0';
    }

    if (!formData.yearsToMaturity || formData.yearsToMaturity <= 0) {
      newErrors.yearsToMaturity = 'Years to maturity must be greater than 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: name === 'couponFrequency' || name === 'startDate' 
        ? value 
        : parseFloat(value) || 0,
    }));

    // Clear error for this field when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bond-form">
      <div className="form-group">
        <label htmlFor="faceValue">Face Value ($)</label>
        <input
          type="number"
          id="faceValue"
          name="faceValue"
          value={formData.faceValue}
          onChange={handleInputChange}
          step="0.01"
          min="0.01"
          disabled={isLoading}
        />
        {errors.faceValue && <span className="error">{errors.faceValue}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="annualCouponRatePercent">Annual Coupon Rate (%)</label>
        <input
          type="number"
          id="annualCouponRatePercent"
          name="annualCouponRatePercent"
          value={formData.annualCouponRatePercent}
          onChange={handleInputChange}
          step="0.01"
          min="0"
          disabled={isLoading}
        />
        {errors.annualCouponRatePercent && (
          <span className="error">{errors.annualCouponRatePercent}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="marketPrice">Market Price ($)</label>
        <input
          type="number"
          id="marketPrice"
          name="marketPrice"
          value={formData.marketPrice}
          onChange={handleInputChange}
          step="0.01"
          min="0.01"
          disabled={isLoading}
        />
        {errors.marketPrice && <span className="error">{errors.marketPrice}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="yearsToMaturity">Years to Maturity</label>
        <input
          type="number"
          id="yearsToMaturity"
          name="yearsToMaturity"
          value={formData.yearsToMaturity}
          onChange={handleInputChange}
          step="0.1"
          min="0.1"
          disabled={isLoading}
        />
        {errors.yearsToMaturity && (
          <span className="error">{errors.yearsToMaturity}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="couponFrequency">Coupon Frequency</label>
        <select
          id="couponFrequency"
          name="couponFrequency"
          value={formData.couponFrequency}
          onChange={handleInputChange}
          disabled={isLoading}
        >
          <option value="ANNUAL">Annual</option>
          <option value="SEMI_ANNUAL">Semi-Annual</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="startDate">Start Date (Optional)</label>
        <input
          type="date"
          id="startDate"
          name="startDate"
          value={formData.startDate}
          onChange={handleInputChange}
          disabled={isLoading}
        />
      </div>

      <button type="submit" disabled={isLoading} className="submit-button">
        {isLoading ? 'Calculating...' : 'Calculate Bond Yield'}
      </button>
    </form>
  );
}
