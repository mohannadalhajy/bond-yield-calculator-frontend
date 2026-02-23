import type { BondCalculationResponse } from '../types';

interface ResultsSummaryProps {
  results: BondCalculationResponse;
}

export function ResultsSummary({ results }: ResultsSummaryProps) {
  const getBadgeClass = (status: string) => {
    switch (status) {
      case 'PREMIUM':
        return 'badge premium';
      case 'DISCOUNT':
        return 'badge discount';
      case 'AT_PAR':
        return 'badge at-par';
      default:
        return 'badge';
    }
  };

  return (
    <div className="results-summary">
      <h2>Calculation Results</h2>
      
      <div className="results-grid">
        <div className="result-item">
          <label>Current Yield</label>
          <span className="value">{results.currentYieldPercent.toFixed(2)}%</span>
        </div>
        
        <div className="result-item">
          <label>Yield to Maturity (YTM)</label>
          <span className="value">{results.ytmPercent.toFixed(2)}%</span>
        </div>
        
        <div className="result-item">
          <label>Total Interest</label>
          <span className="value">${results.totalInterest.toFixed(2)}</span>
        </div>
        
        <div className="result-item">
          <label>Bond Status</label>
          <span className={getBadgeClass(results.premiumOrDiscount)}>
            {results.premiumOrDiscount.replace('_', ' ')}
          </span>
        </div>
      </div>
    </div>
  );
}
