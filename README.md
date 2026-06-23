# Hard Money Loan Servicing Calculator

This is a simple browser-based calculator for private lending / hard money loan servicing.

It estimates:

- Monthly interest-only payment
- Daily interest accrual
- Payoff amount as of a selected payoff date
- Extension fee
- Late fees
- Total estimated payoff
- Basic servicing risk status

## Why This Exists

Hard money and private lending loans often require fast servicing decisions around maturity dates, payoff requests, late payments, extensions, and borrower follow-up. This calculator is designed as a practical example of how loan terms can be turned into a simple operating tool.

## How to Use

Open `index.html` in a web browser.

Enter the loan amount, annual interest rate, origination date, maturity date, payoff date, unpaid fees, late fees, and extension fee assumptions. Click **Calculate Payoff**.

## Calculator Logic

The calculator uses simple interest:

```text
Daily interest = Loan amount × Annual rate ÷ 365
Accrued interest = Daily interest × Days outstanding
Interest-only monthly payment = Loan amount × Annual rate ÷ 12
Estimated payoff = Principal + accrued interest + late fees + unpaid fees + extension fee
```

## Servicing Risk Logic

The calculator also gives a basic status:

- **Current**: payoff date is before maturity and there are no late fees
- **Watch**: loan is within 30 days of maturity or has minor fees
- **Escalate**: loan is past maturity or has meaningful late fees

## Files

- `index.html` — the calculator interface
- `calculator.js` — the calculation logic
- `style.css` — simple styling
- `sample-loans.csv` — sample data for testing
