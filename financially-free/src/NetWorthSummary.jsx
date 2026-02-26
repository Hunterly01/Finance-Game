
import "./NetWorthSummary.css";

export default function NetWorthSummary({ players, round, totalRounds, onNext }) {
  const isLastRound = round >= totalRounds;
  const sorted = [...players].sort((a, b) => b.netWorth - a.netWorth);

  return (
    <div className="summary-screen">
      <div className="summary-card">
        <div className="summary-round-tag">
          Round {round} of {totalRounds} · Summary
        </div>
        <h2 className="summary-title">
          {isLastRound ? "Final Results 🏆" : "End of Round"}
        </h2>

        {/* Round progress dots */}
        <div className="summary-progress">
          {Array.from({ length: totalRounds }).map((_, i) => (
            <div
              key={i}
              className={`summary-progress-dot ${
                i < round ? "done" : i === round ? "current" : ""
              }`}
            />
          ))}
        </div>

        <div className="summary-players">
          {sorted.map((player, i) => (
            <div
              key={player.id}
              className={`summary-player ${i === 0 ? "is-leader" : ""}`}
            >
              <span className="summary-rank">{i === 0 ? "👑" : `#${i + 1}`}</span>
              <span className="summary-player-name">{player.name}</span>
              <div className="summary-player-figures">
                <span className="summary-figure-small">Cash: ₦{player.cash.toLocaleString()}</span>
                <span className="summary-figure-small">Loan: ₦{player.loan.toLocaleString()}</span>
                <span className={`summary-net-worth ${player.netWorth >= 0 ? "positive" : "negative"}`}>
                  ₦{player.netWorth.toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>

        {isLastRound ? (
          <div className="summary-winner">
            🎉 {sorted[0]?.name} Wins with ₦{sorted[0]?.netWorth.toLocaleString()} Net Worth!
          </div>
        ) : (
          <button className="summary-next-btn" onClick={onNext}>
            Start Round {round + 1} →
          </button>
        )}
      </div>
    </div>
  );
}
