import React from "react";
import { useExpense } from "../context/ExpenseContext";
import { Trash2, Calendar, Tag } from "lucide-react";

export default function ExpenseList() {
  const {
    expenses,
    deleteTransaction,
    searchQuery,
    selectedCategory,
    selectedType,
  } = useExpense();

  // Multi-tier structural processing filter pipeline
  const filteredExpenses = expenses.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesType = selectedType === "All" || item.type === selectedType;
    return matchesSearch && matchesCategory && matchesType;
  });

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700/50 shadow-sm">
      <h2 className="text-lg font-bold text-slate-800 dark:text-white mb-4">
        Transaction Logs
      </h2>

      {filteredExpenses.length === 0 ? (
        <div className="text-center py-12 text-slate-400 dark:text-slate-500 text-sm">
          No records matched your current query criteria.
        </div>
      ) : (
        <div className="divide-y divide-slate-100 dark:divide-slate-700/50 max-h-[500px] overflow-y-auto pr-1">
          {filteredExpenses.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between py-3.5 group first:pt-0 last:pb-0"
            >
              <div className="space-y-1">
                <p className="font-semibold text-slate-800 dark:text-slate-200 text-sm group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {item.title}
                </p>
                <div className="flex items-center gap-3 text-xs text-slate-400 dark:text-slate-500">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} /> {item.date}
                  </span>
                  <span className="flex items-center gap-1 bg-slate-50 dark:bg-slate-700/30 px-2 py-0.5 rounded border border-slate-100 dark:border-slate-700/50 text-slate-500 dark:text-slate-400">
                    <Tag size={10} /> {item.category}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span
                  className={`font-bold text-sm ${item.type === "income" ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}
                >
                  {item.type === "income"
                    ? `+$${item.amount.toFixed(2)}`
                    : `-$${item.amount.toFixed(2)}`}
                </span>
                <button
                  onClick={() => deleteTransaction(item.id)}
                  className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                  title="Delete record"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
