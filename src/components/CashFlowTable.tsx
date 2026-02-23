import type { CashFlow } from '../types';

interface CashFlowTableProps {
  cashFlows: CashFlow[];
}

export function CashFlowTable({ cashFlows }: CashFlowTableProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };
if (!cashFlows) return <div>No cash flows available</div>;
  return (
    <div className="cash-flow-table">
      <h3>Cash Flow Schedule</h3>
      
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Period</th>
              <th>Payment Date</th>
              <th>Coupon Payment</th>
              <th>Cumulative Interest</th>
              <th>Remaining Principal</th>
            </tr>
          </thead>
          <tbody>
            {cashFlows.map((flow) => (
              <tr key={flow.period}>
                <td>{flow.period}</td>
                <td>{formatDate(flow.paymentDate)}</td>
                <td>{formatCurrency(flow.couponPayment)}</td>
                <td>{formatCurrency(flow.cumulativeInterest)}</td>
                <td>{formatCurrency(flow.remainingPrincipal)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
