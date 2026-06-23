function currency(value) {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD"
  });
}

function daysBetween(startDate, endDate) {
  const msPerDay = 24 * 60 * 60 * 1000;
  const start = new Date(startDate + "T00:00:00");
  const end = new Date(endDate + "T00:00:00");
  return Math.max(0, Math.round((end - start) / msPerDay));
}

function calculateRiskStatus(daysToMaturity, isPastMaturity, lateFees, unpaidFees) {
  if (isPastMaturity || lateFees >= 500) {
    return {
      status: "Escalate",
      explanation: "Loan is past maturity or has meaningful late fees."
    };
  }

  if (daysToMaturity <= 30 || lateFees > 0 || unpaidFees > 0) {
    return {
      status: "Watch",
      explanation: "Loan is approaching maturity or has fees/documentation items to monitor."
    };
  }

  return {
    status: "Current",
    explanation: "Loan appears current based on the entered payoff date and fees."
  };
}

function calculatePayoff() {
  const loanAmount = Number(document.getElementById("loanAmount").value);
  const annualRate = Number(document.getElementById("annualRate").value) / 100;
  const originationDate = document.getElementById("originationDate").value;
  const maturityDate = document.getElementById("maturityDate").value;
  const payoffDate = document.getElementById("payoffDate").value;
  const lateFees = Number(document.getElementById("lateFees").value);
  const unpaidFees = Number(document.getElementById("unpaidFees").value);
  const extensionFeePercent = Number(document.getElementById("extensionFeePercent").value) / 100;
  const includeExtensionFee = document.getElementById("includeExtensionFee").checked;

  if (!loanAmount || !annualRate || !originationDate || !maturityDate || !payoffDate) {
    document.getElementById("results").innerHTML = "<p>Please complete all required fields.</p>";
    return;
  }

  const daysOutstanding = daysBetween(originationDate, payoffDate);
  const daysToMaturity = daysBetween(payoffDate, maturityDate);
  const isPastMaturity = new Date(payoffDate) > new Date(maturityDate);

  const monthlyInterestPayment = loanAmount * annualRate / 12;
  const dailyInterest = loanAmount * annualRate / 365;
  const accruedInterest = dailyInterest * daysOutstanding;
  const extensionFee = includeExtensionFee ? loanAmount * extensionFeePercent : 0;
  const estimatedPayoff = loanAmount + accruedInterest + lateFees + unpaidFees + extensionFee;

  const risk = calculateRiskStatus(daysToMaturity, isPastMaturity, lateFees, unpaidFees);

  document.getElementById("results").innerHTML = `
    <div class="result-grid">
      <div><span>Interest-Only Monthly Payment</span><strong>${currency(monthlyInterestPayment)}</strong></div>
      <div><span>Daily Interest Accrual</span><strong>${currency(dailyInterest)}</strong></div>
      <div><span>Days Outstanding</span><strong>${daysOutstanding}</strong></div>
      <div><span>Accrued Interest</span><strong>${currency(accruedInterest)}</strong></div>
      <div><span>Extension Fee</span><strong>${currency(extensionFee)}</strong></div>
      <div><span>Late Fees</span><strong>${currency(lateFees)}</strong></div>
      <div><span>Other Unpaid Fees</span><strong>${currency(unpaidFees)}</strong></div>
      <div><span>Estimated Payoff</span><strong>${currency(estimatedPayoff)}</strong></div>
    </div>

    <div class="risk ${risk.status.toLowerCase()}">
      <h3>Servicing Status: ${risk.status}</h3>
      <p>${risk.explanation}</p>
    </div>
  `;
}
