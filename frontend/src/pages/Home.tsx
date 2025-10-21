"use client";

import { ExpenseForm } from "@/components/ExpenseForm";
import { TransactionTable } from "@/components/TransactionTable";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useBudget } from "@/hook/useBadget";

export default function Home() {
  const { transactions } = useBudget();

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header + Add Transaction Button */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <h2 className="text-3xl font-bold text-gray-800">
            Recent Transactions
          </h2>
          {/* Trigger Modal */}
          <Dialog>
            <DialogTrigger asChild>
              <Button>Add Transaction</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg w-full">
              <DialogHeader>
                <DialogTitle>Add Transaction</DialogTitle>
              </DialogHeader>
              <ExpenseForm />
            </DialogContent>
          </Dialog>
        </div>

        {/* Transaction Table */}
        <div className="bg-white shadow-md rounded-xl p-4 sm:p-6">
          <TransactionTable data={transactions.slice(-5).reverse()} />
        </div>
      </div>
    </div>
  );
}
