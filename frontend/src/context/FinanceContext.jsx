import { createContext, useEffect, useState } from "react";

export const FinanceContext = createContext();

export function FinanceProvider({ children }) {
  const initialBalance = 5000;

  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("expenses");
    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses((prev) => [...prev, expense]);
  };

  const deleteExpense = (index) => {
    setExpenses((prev) => prev.filter((_, i) => i !== index));
  };

  const totalExpense = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
  );

  const balance = initialBalance - totalExpense;

  return (
    <FinanceContext.Provider
      value={{
        initialBalance,
        balance,
        expenses,
        addExpense,
        deleteExpense,
        totalExpense,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
}