
import { useState } from "react";
import GameSetup from "./GameSetup";
import HousingChoice from "./HousingChoice";
import LoanPayment from "./LoanPayment";
import DiceRoll from "./DiceRoll";
import NetWorthSummary from "./NetWorthSummary";

const INITIAL_PLAYERS = [
  { id: 1, name: "Player 1", cash: 2400000, loan: 1500000, netWorth: 900000, skipNextSalary: false },
  { id: 2, name: "Player 2", cash: 2400000, loan: 1500000, netWorth: 900000, skipNextSalary: false },
  { id: 3, name: "Player 3", cash: 2400000, loan: 1500000, netWorth: 900000, skipNextSalary: false },
];

const SALARY = 2400000;
const SURVIVAL = 700000;
const TOTAL_ROUNDS = 4;

export default function App() {
  const [screen, setScreen] = useState("setup");
  const [round, setRound] = useState(1);
  const [playerIndex, setPlayerIndex] = useState(0);
  const [players, setPlayers] = useState(INITIAL_PLAYERS);

  const current = players[playerIndex];

  const update = (id, data) =>
    setPlayers((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));

  const nextPlayer = () => {
    if (playerIndex < players.length - 1) {
      setPlayerIndex((i) => i + 1);
      setScreen("housing");
    } else {
      setPlayerIndex(0);
      setScreen("summary");
    }
  };

  const handleHousing = (option) => {
    const salary = current.skipNextSalary ? 0 : SALARY;
    const newCash = current.cash + salary - option.cost - SURVIVAL;
    update(current.id, { cash: newCash, skipNextSalary: false });
    setScreen("loan");
  };

  const handleLoan = (amount) => {
    const newCash = current.cash - amount;
    const newLoan = Math.max(0, current.loan - amount);
    const loanWithInterest = Math.round(newLoan * 1.1);
    update(current.id, { cash: newCash, loan: loanWithInterest });
    setScreen("dice");
  };

  const handleDice = (val, event) => {
    let cashDelta = 0;
    let skip = false;
    if (event.type === "cost" || event.type === "gain") cashDelta = event.effect;
    else if (event.type === "invest") cashDelta = event.effect + event.returnAmt;
    else if (event.type === "loss") skip = true;

    const newCash = current.cash + cashDelta;
    const netWorth = newCash - current.loan;
    update(current.id, { cash: newCash, netWorth, skipNextSalary: skip });
    nextPlayer();
  };

  return (
    <>
      {screen === "setup" && <GameSetup onStart={() => setScreen("housing")} />}
      {screen === "housing" && (
        <HousingChoice onChoose={handleHousing} currentRound={round} playerName={current.name} />
      )}
      {screen === "loan" && (
        <LoanPayment loanBalance={current.loan} availableCash={current.cash} onPay={handleLoan} round={round} />
      )}
      {screen === "dice" && (
        <DiceRoll onComplete={handleDice} availableCash={current.cash} round={round} />
      )}
      {screen === "summary" && (
        <NetWorthSummary
          players={players}
          round={round}
          totalRounds={TOTAL_ROUNDS}
          onNext={() => { setRound((r) => r + 1); setScreen("housing"); }}
        />
      )}
    </>
  );
}
