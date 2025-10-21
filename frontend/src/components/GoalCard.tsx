import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { Goal } from "@/context/BudgetContext";

interface Props {
  goal: Goal;
  totalIncome: number;
  totalExpense: number;
}

export function GoalCard({ goal, totalIncome, totalExpense }: Props) {
  const netSaved = totalIncome - totalExpense;
  const percent = Math.max(0, (netSaved / goal.target) * 100);
  const isComplete = netSaved >= goal.target;
  const remaining = Math.max(goal.target - netSaved, 0);

  const progressColor =
    netSaved > goal.target
      ? "bg-yellow-500"
      : isComplete
      ? "bg-green-500"
      : "bg-blue-500";

  return (
    <Card className="w-full shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-xl">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold text-gray-800">
          {goal.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Badges / Stats */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex flex-col items-center bg-green-50 rounded-lg p-2">
            <span className="font-semibold text-green-700">
              ${totalIncome.toLocaleString()}
            </span>
            <span className="text-green-500 text-xs">Income</span>
          </div>
          <div className="flex flex-col items-center bg-red-50 rounded-lg p-2">
            <span className="font-semibold text-red-700">
              ${totalExpense.toLocaleString()}
            </span>
            <span className="text-red-500 text-xs">Expense</span>
          </div>
          <div className="flex flex-col items-center bg-blue-50 rounded-lg p-2">
            <span className="font-semibold text-blue-700">
              ${netSaved.toLocaleString()}
            </span>
            <span className="text-blue-500 text-xs">Saved</span>
          </div>
          <div className="flex flex-col items-center bg-gray-50 rounded-lg p-2">
            <span className="font-semibold text-gray-700">
              ${goal.target.toLocaleString()}
            </span>
            <span className="text-gray-500 text-xs">Target</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full">
          <Progress
            value={Math.min(percent, 100)}
            className={`h-4 rounded-full ${progressColor} transition-all duration-500`}
          />
        </div>

        {/* Percent / Remaining / Extra Info */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-gray-600 font-medium gap-1">
          <span>{percent.toFixed(1)}%</span>
          {!isComplete && <span>${remaining.toLocaleString()} left</span>}
          {isComplete && netSaved > goal.target && (
            <span>
              ${(netSaved - goal.target).toLocaleString()} extra saved
            </span>
          )}
          {isComplete && netSaved <= goal.target && <span>Goal achieved!</span>}
        </div>
      </CardContent>
    </Card>
  );
}
