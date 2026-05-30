import React from "react";
import MetricsRow from "../components/MetricsRow";
import SearchFilter from "../components/SearchFilter";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import BudgetCard from "../components/BudgetCard";
import { exportToCSV } from "../utils/exportCSV";
import { exportToPDF } from "../utils/exportPDF";
import { useExpense } from "../context/ExpenseContext";
import { Download, FileText } from "lucide-react";

export default function Dashboard() {
  const { expenses } = useExpense();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Financial Analysis
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Track and manage our income, budgets, and expenses.
          </p>
        </div>

        {/* Action Buttons Container */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => exportToCSV(expenses)}
            disabled={expenses.length === 0}
            className="flex items-center justify-center gap-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 transition-all shadow-sm"
          >
            <Download size={16} /> Export CSV
          </button>

          <button
            onClick={() => exportToPDF(expenses)} // 3. Wire up the PDF export click
            disabled={expenses.length === 0}
            className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-50 transition-all shadow-sm"
          >
            <FileText size={16} /> Export PDF
          </button>
        </div>
      </div>

      <MetricsRow />
      <SearchFilter />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="space-y-6 lg:col-span-1">
          <ExpenseForm />
          <BudgetCard />
        </div>
        <div className="lg:col-span-2">
          <ExpenseList />
        </div>
      </div>
    </div>
  );
}
