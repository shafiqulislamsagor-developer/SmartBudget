import { IncomeExpenseChart } from "@/components/SummaryChart";
import { useBudget } from "@/hook/useBadget";

export default function Summary() {
  const { transactions } = useBudget();

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);
  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <h2 className="text-3xl font-bold text-gray-800">Summary</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-6 bg-green-50 rounded-xl shadow">
            <p className="text-green-700 font-semibold">Total Income</p>
            <p className="text-3xl font-bold mt-2">${totalIncome}</p>
          </div>
          <div className="p-6 bg-red-50 rounded-xl shadow">
            <p className="text-red-700 font-semibold">Total Expense</p>
            <p className="text-3xl font-bold mt-2">${totalExpense}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-4 sm:p-6">
          <IncomeExpenseChart />
        </div>
      </div>
    </div>
  );
}
