import { GoalCard } from "@/components/GoalCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useBudget } from "@/hook/useBadget";
import { useState } from "react";

export default function Goals() {
  const { goals, addGoal, transactions } = useBudget();
  const [title, setTitle] = useState("");
  const [target, setTarget] = useState("");

  const handleAdd = () => {
    if (!title || !target) return;
    addGoal({ title, target: parseFloat(target) });
    setTitle("");
    setTarget("");
  };

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Goals</h2>

      {/* Add Goal Form */}
      <div className="w-full max-w-md flex flex-col sm:flex-row gap-3 mb-8">
        <Input
          placeholder="Goal Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1"
        />
        <Input
          type="number"
          placeholder="Target"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          className="flex-1"
        />
        <Button onClick={handleAdd} className="w-full sm:w-auto">
          Add
        </Button>
      </div>

      {/* Goals Grid */}
      <div className="w-full max-w-5xl grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {goals.length > 0 ? (
          goals.map((goal) => (
            <GoalCard
              key={goal.id}
              goal={goal}
              totalIncome={totalIncome}
              totalExpense={totalExpense}
            />
          ))
        ) : (
          <p className="text-gray-500 text-center col-span-full">
            No goals yet. Add one above!
          </p>
        )}
      </div>
    </div>
  );
}
