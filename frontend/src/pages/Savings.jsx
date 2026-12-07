
import { useContext, useState, useEffect } from "react";
import { FinanceContext } from "../context/FinanceContext";
import "./Savings.css";

function Savings() {
  const { savings } = useContext(FinanceContext);

  const [goalName, setGoalName] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [goal, setGoal] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("savingsGoal")) || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (goal) {
      localStorage.setItem("savingsGoal", JSON.stringify(goal));
    }
  }, [goal]);

  const currentSavings = Math.max(0, savings);
  const target = Number(goal?.targetAmount || 0);

  const progress = target > 0
    ? Math.min((currentSavings / target) * 100, 100)
    : 0;

  const remaining = Math.max(target - currentSavings, 0);

  function handleGoalSubmit(e) {
    e.preventDefault();

    if (!goalName.trim() || Number(targetAmount) <= 0) {
      alert("Please enter a goal name and a valid target amount.");
      return;
    }

    setGoal({
      name: goalName.trim(),
      targetAmount: Number(targetAmount),
    });

    setGoalName("");
    setTargetAmount("");
  }

  return (
    <div className="savings-page">
      <div className="savings-heading">
        <h1>Savings Overview</h1>
        <p>Set your financial goals and track your progress.</p>
      </div>

      <div className="savings-main-card">
        <div className="savings-card-top">
          <div>
            <p>Current Net Savings</p>
            <h2>₹{Number(savings).toLocaleString("en-IN")}</h2>
          </div>
          <span className="savings-icon">◎</span>
        </div>

        <p className="savings-note">
          Calculated from your recorded income minus expenses.
        </p>
      </div>

      <div className="savings-goal-section">
        <h3>Create Your Savings Goal</h3>
        <p>What are you planning to save money for?</p>

        <form onSubmit={handleGoalSubmit} className="savings-form">
          <div>
            <label>Goal Name</label>
            <input
              type="text"
              placeholder="Example: New Laptop"
              value={goalName}
              onChange={(e) => setGoalName(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Target Amount (₹)</label>
            <input
              type="number"
              min="1"
              placeholder="Example: 50000"
              value={targetAmount}
              onChange={(e) => setTargetAmount(e.target.value)}
              required
            />
          </div>

          <button type="submit">Create Goal</button>
        </form>
      </div>

      <div className="savings-goal-section">
        <h3>Your Savings Goal</h3>

        {!goal ? (
          <div className="savings-empty">
            <span>◎</span>
            <p>No savings goal created yet.</p>
            <small>Create your first goal above!</small>
          </div>
        ) : (
          <div className="goal-card">
            <div className="goal-card-heading">
              <div>
                <span>YOUR GOAL</span>
                <h2>{goal.name}</h2>
              </div>
              <strong>{progress.toFixed(1)}%</strong>
            </div>

            <div className="goal-progress-track">
              <div
                className="goal-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="goal-amounts">
              <div>
                <span>Current Savings</span>
                <strong>₹{currentSavings.toLocaleString("en-IN")}</strong>
              </div>

              <div>
                <span>Target Amount</span>
                <strong>₹{target.toLocaleString("en-IN")}</strong>
              </div>

              <div>
                <span>Remaining</span>
                <strong>₹{remaining.toLocaleString("en-IN")}</strong>
              </div>
            </div>

            <button
              className="delete-goal"
              onClick={() => {
                localStorage.removeItem("savingsGoal");
                setGoal(null);
              }}
            >
              Delete Goal
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Savings;
