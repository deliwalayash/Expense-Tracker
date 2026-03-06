import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { deleteExpense } from '../redux/expenseSlice';
import { Trash2, Tag, Calendar } from 'lucide-react';

const ExpenseCard = ({ expense }) => {
    const dispatch = useDispatch();
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = () => {
        setIsDeleting(true);
        dispatch(deleteExpense(expense.id));
    };

    return (
        <div className={`p-4 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 hover:border-slate-200 dark:hover:border-slate-600 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-between group ${isDeleting ? 'opacity-50 scale-95' : 'opacity-100'}`}>
            <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                    <h4 className="text-lg font-semibold text-slate-900 dark:text-white group-hover:text-primary-500 transition-colors">
                        {expense.title}
                    </h4>
                    <span className="text-lg font-bold text-slate-900 dark:text-white">
                        ${parseFloat(expense.amount).toFixed(2)}
                    </span>
                </div>

                <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-400 flex-wrap gap-y-2">
                    <div className="flex items-center bg-slate-100 dark:bg-slate-700/50 px-2 py-1 rounded-md">
                        <Tag className="w-3.5 h-3.5 mr-1 text-primary-500" />
                        <span className="capitalize">{expense.category}</span>
                    </div>
                    <div className="flex items-center">
                        <Calendar className="w-3.5 h-3.5 mr-1" />
                        <span>{new Date(expense.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                    </div>
                </div>
            </div>

            <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="ml-4 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors focus:ring-2 focus:ring-red-500 focus:outline-none"
                aria-label="Delete Expense"
            >
                <Trash2 className="w-5 h-5" />
            </button>
        </div>
    );
};

export default ExpenseCard;
