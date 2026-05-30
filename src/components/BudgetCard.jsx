import React from "react";
import { useExpense } from "../context/ExpenseContext";
import { AlertCircle } from "lucide-react";

export default function BudgetCard() {
  const { expenses, budgets, updateBudget } = useExpense();

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700/50 shadow-sm">
      <h2 className="text-lg font-bold text-slate-800 dark:text-white mb-4">
        Category Budgets
      </h2>
      <div className="space-y-4">
        {Object.entries(budgets).map(([category, limit]) => {
          // Calculate actual spent per category
          const spent = expenses
            .filter((e) => e.type === "expense" && e.category === category)
            .reduce((sum, e) => sum + e.amount, 0);

          const percentage = Math.min((spent / limit) * 100, 100);
          const isOverBudget = spent > limit;
          const isWarning = spent >= limit * 0.85 && spent <= limit;

          return (
            <div key={category} className="space-y-1.5">
              <div className="flex justify-between items-center text-sm">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  {category}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-medium text-slate-700 dark:text-slate-200">
                    ${spent}
                  </span>{" "}
                  / ${limit}
                </span>
              </div>

              {/* Progress Bar Track */}
              <div className="w-full bg-slate-100 dark:bg-slate-700/50 h-2.5 rounded-full overflow-hidden">
                <div
                  style={{ width: `${percentage}%` }}
                  className={`h-full rounded-full transition-all duration-500 ${
                    isOverBudget
                      ? "bg-rose-500"
                      : isWarning
                        ? "bg-amber-500"
                        : "bg-indigo-600"
                  }`}
                />
              </div>

              {isOverBudget && (
                <p className="text-xs text-rose-500 flex items-center gap-1 mt-0.5 font-medium">
                  <AlertCircle size={12} /> Exceeded budget limits!
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
