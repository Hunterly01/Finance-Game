// DiceRoll.jsx
import { useState } from "react";
import "./DiceRoll.css";

const DICE_FACES = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

const EVENTS = {
  1: { label: "Job Loss 😰", description: "You missed your next salary round.", effect: 0, color: "danger", type: "loss" },
  2: { label: "Medical Emergency 🏥", description: "Pay ₦400,000 in medical bills.", effect: -400000, color: "danger", type: "cost" },
  3: { label: "Family Emergency 👨‍👩‍👧", description: "Pay ₦300,000 to support family.", effect: -300000, color: "warning", type: "cost" },
  4: { label: "Family Support 🎉", description: "Receive ₦200,000 from family.", effect: 200000, color: "safe", type: "gain" },
  5: { label: "Smart Investment 📈", description: "Invest ₦500k now → receive ₦900k next round.", effect: -500000, color: "invest", type: "invest", returnAmt: 900000 },
  6: { label: "Risky Investment ⚠️", description: "Invest ₦600k now → receive ₦340k spread across remaining rounds.", effect: -600000, color: "warning", type: "invest", returnAmt: 340000 },
};

export default function DiceRoll({ onComplete, availableCash, round }) {
  const [rolled, setRolled] = useState(null);
  const [rolling, setRolling] = useState(false);

  const rollDice = () => {
    setRolling(true);
    setRolled(null);
    setTimeout(() => {
      const result = Math.floor(Math.random() * 6) + 1;
      setRolled(result);
      setRolling(false);
    }, 1200);
  };

  const event = rolled ? EVENTS[rolled] : null;

  return (
    <div className="dice-screen">
      <div className="dice-card">
        <div className="dice-round-tag">Round {round} · Random Event</div>
        <h2 className="dice-title">Roll the Dice</h2>
        <p className="dice-hint">Life is unpredictable — see what happens next</p>

        <div className="dice-wrap">
          <span
            className={`dice-face ${rolling ? "is-rolling" : ""} ${rolled && !rolling ? "is-done" : ""}`}
          >
            {rolling ? "🎲" : rolled ? DICE_FACES[rolled - 1] : "🎲"}
          </span>
        </div>

        {event && !rolling && (
          <div className={`dice-event event-${event.color}`}>
            <p className="dice-event-title">{event.label}</p>
            <p className="dice-event-desc">{event.description}</p>
            {event.effect < 0 && availableCash < Math.abs(event.effect) && (
              <p className="dice-event-warning">⚠️ Insufficient funds — you'll go into debt!</p>
            )}
          </div>
        )}

        {!rolled && (
          <button className="dice-roll-btn" onClick={rollDice} disabled={rolling}>
            {rolling ? "Rolling..." : "🎲 Roll Dice"}
          </button>
        )}

        {rolled && !rolling && (
          <button className="dice-continue-btn" onClick={() => onComplete(rolled, event)}>
            Accept & Continue →
          </button>
        )}
      </div>
    </div>
  );
}
