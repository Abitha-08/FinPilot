
import { createContext, useEffect, useState } from "react";

export const FinanceContext = createContext();

export function FinanceProvider({ children }) {
  const initialBalance = 5000;

  // Load existing expenses without losing saved records
  const [expenses, setExpenses] = useState(() => {
    try {
      const saved = localStorage.getItem("expenses");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Load income records
  const [incomes, setIncomes] = useState(() => {
    try {
      const saved = localStorage.getItem("incomes");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save expenses
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // Save incomes
  useEffect(() => {
    localStorage.setItem("incomes", JSON.stringify(incomes));
  }, [incomes]);

  // Add expense
  const addExpense = (expense) => {
    setExpenses((prev) => [...prev, expense]);
  };

  // Delete expense
  const deleteExpense = (index) => {
    setExpenses((prev) => prev.filter((_, i) => i !== index));
  };

  // Add income
  const addIncome = (income) => {
    setIncomes((prev) => [
      ...prev,
      {
        ...income,
        id: income.id || Date.now(),
      },
    ]);
  };

  // Delete income
  const deleteIncome = (id) => {
    setIncomes((prev) =>
      prev.filter((income) => income.id !== id)
    );
  };

  // Calculate total expenses
  const totalExpense = expenses.reduce(
    (total, expense) =>
      total + Number(expense.amount),
    0
  );

  // Calculate total income
  const totalIncome = incomes.reduce(
    (total, income) =>
      total + Number(income.amount),
    0
  );

  // Calculate available balance
  const balance =
    initialBalance + totalIncome - totalExpense;

  // Calculate savings from recorded income
  const savings = totalIncome - totalExpense;

  return (
    <FinanceContext.Provider
      value={{
        initialBalance,
        expenses,
        incomes,
        addExpense,
        deleteExpense,
        addIncome,
        deleteIncome,
        totalExpense,
        totalIncome,
        balance,
        savings,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
}
