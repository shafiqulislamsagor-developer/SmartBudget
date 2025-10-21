import type { Transaction } from "@/context/BudgetContext";

interface Props {
  data: Transaction[];
}

export function TransactionTable({ data }: Props) {
  if (!data.length)
    return <p className="text-sm text-gray-500">No transactions yet.</p>;

  return (
    <div className="overflow-x-auto border rounded-lg shadow-sm">
      <table className="min-w-full divide-y divide-gray-200 text-sm">
        <thead className="bg-gray-100 sticky top-0 z-10">
          <tr>
            <th className="px-4 py-2 text-left font-medium">Date</th>
            <th className="px-4 py-2 text-left font-medium">Category</th>
            <th className="px-4 py-2 text-left font-medium">Type</th>
            <th className="px-4 py-2 text-right font-medium">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white">
          {data.map((t) => (
            <tr
              key={t.id}
              className="hover:bg-gray-50 transition-colors duration-150"
            >
              <td className="px-4 py-2">
                {new Date(t.date).toLocaleDateString()}
              </td>
              <td className="px-4 py-2">{t.category}</td>
              <td
                className={`px-4 py-2 font-medium ${
                  t.type === "income" ? "text-green-600" : "text-red-600"
                }`}
              >
                {t.type.charAt(0).toUpperCase() + t.type.slice(1)}
              </td>
              <td className="px-4 py-2 text-right">
                ${t.amount.toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
