
import "./HousingChoice.css";

const OPTIONS = [
  { id: "parent", label: "Stay with Parent/Guardian", cost: 150000, note: "Inflation @2% per dice roll", icon: "🏠" },
  { id: "shared", label: "Shared Apartment", cost: 300000, note: "20% appreciation fixed", icon: "🏢" },
  { id: "single", label: "Single Apartment", cost: 900000, note: "15% appreciation fixed", icon: "🏙️" },
  { id: "luxury", label: "Luxury Apartment", cost: 1500000, note: "5% appreciation fixed", icon: "✨" },
];

export default function HousingChoice({ onChoose, currentRound, playerName }) {
  return (
    <div className="housing-screen">
      <div className="housing-card">
        <div className="housing-round-tag">Round {currentRound} · Housing Decision</div>
        <h2 className="housing-title">Choose Your Living Situation</h2>
        {playerName && <p className="housing-player">Player: {playerName}</p>}
        <div className="housing-warning">⚠️ Rent is compulsory every round</div>

        <div className="housing-grid">
          {OPTIONS.map((opt) => (
            <button key={opt.id} className="housing-option" onClick={() => onChoose(opt)}>
              <span className="housing-option-icon">{opt.icon}</span>
              <span className="housing-option-name">{opt.label}</span>
              <span className="housing-option-cost">₦{opt.cost.toLocaleString()}</span>
              <span className="housing-option-note">{opt.note}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
