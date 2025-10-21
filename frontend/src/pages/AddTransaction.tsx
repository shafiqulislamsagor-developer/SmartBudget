import { ExpenseForm } from "@/components/ExpenseForm";

export default function AddTransaction() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-start py-10 px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Add Transaction</h2>
      <div className="w-full max-w-lg">
        <ExpenseForm />
      </div>
    </div>
  );
}
