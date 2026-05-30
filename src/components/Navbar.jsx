import React from "react";
import ThemeToggle from "./ThemeToggle";
import { WalletCards } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-white dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700/50 sticky top-0 z-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-indigo-600 text-white rounded-xl">
            <WalletCards size={20} />
          </div>
          <span className="font-bold text-lg text-slate-800 dark:text-white tracking-tight">
            Expense Tracker
          </span>
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
