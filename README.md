# Bond Yield Calculator

A React + TypeScript frontend application for calculating bond yields and cash flow schedules. This application provides a clean, responsive interface for financial bond calculations.

## Features

- **Bond Input Form**: Clean form with validation for all bond parameters
- **Real-time Calculations**: Calls backend API at `http://localhost:3000/bond/calculate`
- **Results Display**: Shows current yield, YTM, total interest, and bond status
- **Cash Flow Table**: Detailed payment schedule with dates and amounts
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Error Handling**: Comprehensive error states and user feedback
- **Loading States**: Visual feedback during API calls

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and development server
- **CSS** - Styling (no external CSS framework)

## Project Structure

```
src/
├── components/
│   ├── BondForm.tsx          # Form component with validation
│   ├── ResultsSummary.tsx    # Results display component
│   └── CashFlowTable.tsx     # Cash flow table component
├── api.ts                    # API client with error handling
├── types.ts                  # TypeScript type definitions
├── App.tsx                   # Main application component
├── App.css                   # Application styles
└── main.tsx                  # Application entry point
```

## API Integration

The application expects a backend API running at `http://localhost:3000` with the following endpoint:

### POST `/bond/calculate`

**Request Body:**
```typescript
{
  faceValue: number;
  annualCouponRatePercent: number;
  marketPrice: number;
  yearsToMaturity: number;
  couponFrequency: 'ANNUAL' | 'SEMI_ANNUAL';
  startDate?: string; // Optional ISO date string
}
```

**Response:**
```typescript
{
  currentYieldPercent: number;
  ytmPercent: number;
  totalInterest: number;
  premiumOrDiscount: 'PREMIUM' | 'DISCOUNT' | 'AT_PAR';
  cashFlows: Array<{
    period: number;
    paymentDate: string;
    couponPayment: number;
    cumulativeInterest: number;
    remainingPrincipal: number;
  }>;
}
```

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn
- Backend API running at `http://localhost:3000`

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd front
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Form Validation

The application includes comprehensive client-side validation:

- **Face Value**: Must be greater than 0
- **Annual Coupon Rate**: Must be non-negative
- **Market Price**: Must be greater than 0
- **Years to Maturity**: Must be greater than 0
- **Coupon Frequency**: Required selection (Annual/Semi-Annual)
- **Start Date**: Optional field

## Components

### BondForm
Handles user input with real-time validation and error display. Features:
- Form state management
- Input validation
- Loading state handling
- Error clearing on user input

### ResultsSummary
Displays calculation results in a clean grid layout:
- Current Yield percentage
- Yield to Maturity (YTM) percentage
- Total Interest amount
- Bond status badge (PREMIUM/DISCOUNT/AT_PAR)

### CashFlowTable
Responsive table showing detailed payment schedule:
- Period number
- Payment dates (formatted)
- Coupon payments
- Cumulative interest
- Remaining principal

## Styling

The application uses plain CSS with a focus on:
- Clean, modern design
- Responsive layout
- Accessibility considerations
- Consistent spacing and typography
- Hover states and transitions
- Mobile-first approach

## Error Handling

The application includes robust error handling:
- Network error detection
- API error response parsing
- User-friendly error messages
- Graceful fallbacks

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

### Type Safety

The project uses TypeScript with strict type checking:
- API request/response types
- Component prop types
- Form validation types
- Error handling types

### Code Quality

- ESLint configuration for code consistency
- TypeScript strict mode enabled
- Component-based architecture
- Separation of concerns

## Contributing

1. Follow the existing code style
2. Add TypeScript types for new features
3. Include error handling for API calls
4. Test responsive design
5. Update documentation as needed

## License

This project is licensed under the MIT License.
