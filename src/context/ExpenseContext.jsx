import React, { createContext, useContext, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const ExpenseContext = createContext();

export function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useLocalStorage("tracker_expenses", []);
  const [budgets, setBudgets] = useLocalStorage("tracker_budgets", {
    Food: 300,
    Rent: 1000,
    Entertainment: 150,
    Shopping: 200,
    Miscellaneous: 100,
  });

  // Centralized UI states for filtering across pages
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedType, setSelectedType] = useState("All"); 

  // Core Actions
  const addTransaction = (transaction) => {
    setExpenses((prev) => [
      {
        ...transaction,
        id: crypto.randomUUID(),
        date: transaction.date || new Date().toISOString().split("T")[0],
      },
      ...prev,
    ]);
  };

  const deleteTransaction = (id) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  };

  const updateBudget = (category, amount) => {
    setBudgets((prev) => ({ ...prev, [category]: Number(amount) }));
  };

  // Helper Calculations
  const totalIncome = expenses
    .filter((e) => e.type === "income")
    .reduce((sum, e) => sum + Number(e.amount), 0);

  const totalExpense = expenses
    .filter((e) => e.type === "expense")
    .reduce((sum, e) => sum + Number(e.amount), 0);

  const netBalance = totalIncome - totalExpense;

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        budgets,
        searchQuery,
        selectedCategory,
        selectedType,
        setSearchQuery,
        setSelectedCategory,
        setSelectedType,
        addTransaction,
        deleteTransaction,
        updateBudget,
        totalIncome,
        totalExpense,
        netBalance,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}

// Custom hook for easier consumer components import
export function useExpense() {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error("useExpense must be used within an ExpenseProvider");
  }
  return context;
}
