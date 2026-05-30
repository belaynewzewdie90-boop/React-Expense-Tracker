import React from "react";
import { useExpense } from "../context/ExpenseContext";
import { ArrowUpRight, ArrowDownLeft, TrendingUp } from "lucide-react";

export default function MetricsRow() {
  const { totalIncome, totalExpense, netBalance } = useExpense();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
      <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700/50 shadow-sm flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            Net Balance
          </p>
          <h3
            className={`text-2xl font-bold mt-1 ${netBalance >= 0 ? "text-slate-800 dark:text-white" : "text-rose-500"}`}
          >
            ${netBalance.toFixed(2)}
          </h3>
        </div>
        <div className="p-3 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl">
          <TrendingUp size={20} />
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700/50 shadow-sm flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            Total Income
          </p>
          <h3 className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
            +${totalIncome.toFixed(2)}
          </h3>
        </div>
        <div className="p-3 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-xl">
          <ArrowUpRight size={20} />
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700/50 shadow-sm flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            Total Expense
          </p>
          <h3 className="text-2xl font-bold text-rose-600 dark:text-rose-400 mt-1">
            -${totalExpense.toFixed(2)}
          </h3>
        </div>
        <div className="p-3 bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded-xl">
          <ArrowDownLeft size={20} />
        </div>
      </div>
    </div>
  );
}
