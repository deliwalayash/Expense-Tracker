import React from 'react';
import ExpenseCard from './ExpenseCard';

const ExpenseList = ({ expenses }) => {
    if (!expenses || expenses.length === 0) {
        return (
            <div className="text-center py-12 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-dashed border-slate-200 dark:border-slate-700">
                <p className="text-slate-500 dark:text-slate-400 mb-1">No expenses found</p>
                <p className="text-sm text-slate-400 dark:text-slate-500">Add an expense to start tracking</p>
            </div>
        );
    }

    // Sort by date descending
    const sortedExpenses = [...expenses].sort((a, b) => new Date(b.date) - new Date(a.date));

    return (
        <div className="space-y-4">
            {sortedExpenses.map((expense) => (
                <ExpenseCard key={expense.id} expense={expense} />
            ))}
        </div>
    );
};

export default ExpenseList;
