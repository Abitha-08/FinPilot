import { useState, useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";

function Expense() {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  const {
    expenses,
    addExpense,
    deleteExpense,
    totalExpense,
  } = useContext(FinanceContext);

  function handleAddExpense() {
    if (name.trim() === "" || amount === "") {
      alert("Please enter expense details");
      return;
    }

    addExpense({
      name,
      amount: Number(amount),
      category,
    });

    setName("");
    setAmount("");
    setCategory("Food");
  }

  return (
    <div>
      <h1>Expense Tracker</h1>

      <input
        type="text"
        placeholder="Expense Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <br />
      <br />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Bills</option>
        <option>Medical</option>
        <option>Others</option>
      </select>

      <br />
      <br />

      <button onClick={handleAddExpense}>
        Add Expense
      </button>

      <h2>Expense List</h2>

      {expenses.length === 0 ? (
        <p>No expenses added.</p>
      ) : (
        expenses.map((expense, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              width: "350px",
              marginBottom: "10px",
            }}
          >
            <div>
              <strong>{expense.name}</strong> - ₹{expense.amount}
              <br />
              <small>Category: {expense.category}</small>
            </div>

            <button onClick={() => deleteExpense(index)}>
              Delete
            </button>
          </div>
        ))
      )}

      <h2>Total Expense: ₹{totalExpense}</h2>
    </div>
  );
}

export default Expense;