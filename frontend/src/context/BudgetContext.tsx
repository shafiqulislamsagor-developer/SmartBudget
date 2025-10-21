import { nanoid } from "nanoid";
import { createContext, useEffect, useState, type ReactNode } from "react";

// ------------------- Types -------------------
export interface Transaction {
  id: string;
  type: "income" | "expense";
  category: string;
  amount: number;
  date: string;
}

export interface Goal {
  id: string;
  title: string;
  target: number;
}

interface BudgetContextType {
  transactions: Transaction[];
  addTransaction: (data: Omit<Transaction, "id">) => void;
  removeTransaction: (id: string) => void;
  goals: Goal[];
  addGoal: (data: Omit<Goal, "id">) => void;
  removeGoal: (id: string) => void;
  resetBudget: () => void;
}

// ------------------- Context -------------------
const BudgetContext = createContext<BudgetContextType | undefined>(undefined);

export const BudgetProvider = ({ children }: { children: ReactNode }) => {
  const [transactions, setTransactions] = useState<Transaction[]>(() =>
    JSON.parse(localStorage.getItem("transactions") || "[]")
  );
  const [goals, setGoals] = useState<Goal[]>(() =>
    JSON.parse(localStorage.getItem("goals") || "[]")
  );

  // Persist transactions
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  // Persist goals
  useEffect(() => {
    localStorage.setItem("goals", JSON.stringify(goals));
  }, [goals]);

  // ------------------- Actions -------------------
  const addTransaction = (data: Omit<Transaction, "id">) => {
    setTransactions((prev) => [...prev, { id: nanoid(), ...data }]);
  };

  const removeTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const addGoal = (data: Omit<Goal, "id">) => {
    setGoals((prev) => [...prev, { id: nanoid(), ...data }]);
  };

  const removeGoal = (id: string) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
  };

  const resetBudget = () => {
    setTransactions([]);
    setGoals([]);
    localStorage.removeItem("transactions");
    localStorage.removeItem("goals");
  };

  return (
    <BudgetContext.Provider
      value={{
        transactions,
        addTransaction,
        removeTransaction,
        goals,
        addGoal,
        removeGoal,
        resetBudget,
      }}
    >
      {children}
    </BudgetContext.Provider>
  );
};

export { BudgetContext };
