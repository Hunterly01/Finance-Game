// LoanPayment.jsx
import { useState } from "react";
import "./LoanPayment.css";

export default function LoanPayment({ loanBalance, availableCash, onPay, round }) {
  const [amount, setAmount] = useState("");
  const minPayment = Math.round(loanBalance * 0.1);

  const handlePay = () => {
    const payment = Number(amount);
    if (!payment || payment <= 0) return alert("Enter a valid amount");
    if (payment > availableCash) return alert("Not enough cash!");
    onPay(payment);
  };

  return (
    <div className="loan-screen">
      <div className="loan-card">
        <div className="loan-round-tag">Round {round} · Loan Payment</div>
        <h2 className="loan-title">Pay Your Student Loan</h2>

        <div className="loan-content">
          {/* Left: summary */}
          <div className="loan-summary-box">
            <div className="loan-row">
              <span className="loan-row-label">Loan Balance</span>
              <span className="loan-row-value danger">₦{loanBalance.toLocaleString()}</span>
            </div>
            <div className="loan-divider" />
            <div className="loan-row">
              <span className="loan-row-label">Available Cash</span>
              <span className="loan-row-value safe">₦{availableCash.toLocaleString()}</span>
            </div>
            <div className="loan-divider" />
            <div className="loan-row">
              <span className="loan-row-label">Min. Interest (10%)</span>
              <span className="loan-row-value">₦{minPayment.toLocaleString()}</span>
            </div>
          </div>

          {/* Right: input + buttons */}
          <div className="loan-right">
            <p className="loan-hint">⚠️ Any unpaid balance grows by 10% interest at the end of each round. Pay as much as you can!</p>

            <div className="loan-input-group">
              <label className="loan-input-label">Amount to Pay (₦)</label>
              <input
                type="number"
                className="loan-input"
                placeholder="Enter amount..."
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>

            <div className="loan-btn-row">
              <button className="loan-btn-min" onClick={() => setAmount(String(minPayment))}>
                Pay Minimum<br />₦{minPayment.toLocaleString()}
              </button>
              <button className="loan-btn-confirm" onClick={handlePay}>
                Confirm Payment →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
