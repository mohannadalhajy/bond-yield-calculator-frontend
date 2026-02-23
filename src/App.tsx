import { useState } from 'react';
import { BondForm } from './components/BondForm';
import { ResultsSummary } from './components/ResultsSummary';
import { CashFlowTable } from './components/CashFlowTable';
import { bondApi, ApiError } from './api';
import type { BondCalculationRequest, BondCalculationResponse } from './types';
import './App.css';

function App() {
  const [results, setResults] = useState<BondCalculationResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (formData: BondCalculationRequest) => {
    setIsLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await bondApi.calculate(formData);
      setResults(response);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Bond Yield Calculator</h1>
        <p>Calculate bond yields and cash flow schedules</p>
      </header>

      <main className="app-main">
        <div className="form-section">
          <BondForm onSubmit={handleSubmit} isLoading={isLoading} />
        </div>

        {error && (
          <div className="error-message">
            <strong>Error:</strong> {error}
          </div>
        )}

        {results && (
          <div className="results-section">
            <ResultsSummary results={results} />
            <CashFlowTable cashFlows={results.cashFlows} />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
