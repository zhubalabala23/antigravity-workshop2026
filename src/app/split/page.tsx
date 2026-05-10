"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Receipt, Plus, Users, ArrowRight } from "lucide-react";

type Expense = {
  id: number;
  description: string;
  amount: number;
  paidBy: string;
};

// Simplified mock data
const INITIAL_EXPENSES: Expense[] = [
  { id: 1, description: "Dinner at Sushi Ro", amount: 120, paidBy: "Alice" },
  { id: 2, description: "Taxi to Shrine", amount: 30, paidBy: "Bob" },
  { id: 3, description: "Matcha Snacks", amount: 45, paidBy: "Charlie" },
];

const PEOPLE = ["Alice", "Bob", "Charlie"];

export default function SplitPage() {
  const [expenses, setExpenses] = useState<Expense[]>(INITIAL_EXPENSES);
  const [showAdd, setShowAdd] = useState(false);
  const [newExpense, setNewExpense] = useState({ description: "", amount: "", paidBy: "Alice" });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExpense.description || !newExpense.amount) return;
    
    setExpenses([
      ...expenses,
      {
        id: Date.now(),
        description: newExpense.description,
        amount: parseFloat(newExpense.amount),
        paidBy: newExpense.paidBy,
      },
    ]);
    setShowAdd(false);
    setNewExpense({ description: "", amount: "", paidBy: "Alice" });
  };

  // Simplified split calculation: everyone owes equal share
  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const perPerson = totalSpent / PEOPLE.length;

  const balances = PEOPLE.map(person => {
    const paid = expenses.filter(e => e.paidBy === person).reduce((sum, e) => sum + e.amount, 0);
    return { person, balance: paid - perPerson };
  });

  return (
    <div className="flex flex-col min-h-screen bg-[var(--background)] p-6 pt-10">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Split Costs</h1>
          <p className="text-gray-500 font-medium">Who owes what</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="w-12 h-12 bg-[var(--color-pastel-blue)] rounded-full flex items-center justify-center text-blue-700 shadow-sm hover:shadow-md transition-all"
        >
          <Plus size={24} />
        </button>
      </div>

      <AnimatePresence>
        {showAdd && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginBottom: 0 }}
            animate={{ opacity: 1, height: "auto", marginBottom: 24 }}
            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
            className="overflow-hidden"
          >
            <form onSubmit={handleAdd} className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-800 mb-4">Add new expense</h3>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="What was it for?"
                  className="w-full px-4 py-3 rounded-2xl bg-gray-50 outline-none focus:ring-2 focus:ring-[var(--color-pastel-blue)]"
                  value={newExpense.description}
                  onChange={e => setNewExpense({...newExpense, description: e.target.value})}
                />
                <div className="flex gap-3">
                  <input
                    type="number"
                    placeholder="Amount ($)"
                    className="w-1/2 px-4 py-3 rounded-2xl bg-gray-50 outline-none focus:ring-2 focus:ring-[var(--color-pastel-blue)]"
                    value={newExpense.amount}
                    onChange={e => setNewExpense({...newExpense, amount: e.target.value})}
                  />
                  <select
                    className="w-1/2 px-4 py-3 rounded-2xl bg-gray-50 outline-none focus:ring-2 focus:ring-[var(--color-pastel-blue)] appearance-none"
                    value={newExpense.paidBy}
                    onChange={e => setNewExpense({...newExpense, paidBy: e.target.value})}
                  >
                    {PEOPLE.map(p => <option key={p} value={p}>{p} paid</option>)}
                  </select>
                </div>
                <div className="flex gap-2 pt-2">
                  <button type="button" onClick={() => setShowAdd(false)} className="flex-1 py-3 rounded-xl bg-gray-100 font-medium text-gray-600">Cancel</button>
                  <button type="submit" className="flex-1 py-3 rounded-xl bg-blue-500 text-white font-medium shadow-sm">Save</button>
                </div>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 mb-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Users size={20} className="text-purple-500" />
          Balances
        </h3>
        <div className="space-y-4">
          {balances.map(b => (
            <div key={b.person} className="flex items-center justify-between">
              <span className="font-medium text-gray-700">{b.person}</span>
              <span className={`font-bold ${b.balance >= 0 ? "text-green-500" : "text-red-500"}`}>
                {b.balance >= 0 ? `Gets $${b.balance.toFixed(2)}` : `Owes $${Math.abs(b.balance).toFixed(2)}`}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1">
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Receipt size={20} className="text-gray-400" />
          Recent Expenses
        </h3>
        <div className="space-y-3">
          {expenses.slice().reverse().map(expense => (
            <div key={expense.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-50 flex justify-between items-center">
              <div>
                <p className="font-medium text-gray-800">{expense.description}</p>
                <p className="text-xs text-gray-500 mt-1">{expense.paidBy} paid</p>
              </div>
              <span className="font-bold text-gray-800">${expense.amount.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
