
import "./GameSetup.css";

export default function GameSetup({ onStart }) {
  return (
    <div className="setup-screen">
      <div className="setup-card">
        <div className="setup-badge">Finance Simulation Game</div>
        <h1 className="setup-title">
          Who Wants to Be
          <span className="gold">Financially Free?</span>
        </h1>
        <p className="setup-subtitle">3 Representatives · ₦400,000/month salary</p>

        <div className="setup-stats">
          <div className="setup-stat">
            <span className="setup-stat-label">Starting Cash</span>
            <span className="setup-stat-value">₦2,400,000</span>
          </div>
          <div className="setup-stat">
            <span className="setup-stat-label">Student Loan</span>
            <span className="setup-stat-value">₦1,500,000</span>
          </div>
          <div className="setup-stat">
            <span className="setup-stat-label">Credit Score</span>
            <span className="setup-stat-value">500</span>
          </div>
          <div className="setup-stat">
            <span className="setup-stat-label">Total Rounds</span>
            <span className="setup-stat-value">4 × 6 months</span>
          </div>
        </div>

        <button className="setup-btn" onClick={onStart}>
          Start Game →
        </button>
      </div>
    </div>
  );
}
